import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:file_picker/file_picker.dart';
import 'package:image_picker/image_picker.dart';
import 'package:network_info_plus/network_info_plus.dart';
import 'package:path_provider/path_provider.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:uuid/uuid.dart';

class DiscoveredPeer {
  final String name;
  final String username;
  final String ip;
  final DateTime lastSeen;

  DiscoveredPeer({
    required this.name,
    required this.username,
    required this.ip,
    DateTime? lastSeen,
  }) : lastSeen = lastSeen ?? DateTime.now();

  Map<String, dynamic> toJson() => {
        'name': name,
        'username': username,
        'ip': ip,
        'lastSeen': lastSeen.toIso8601String(),
      };
}

/// يقسّم تيار TCP إلى أسطر على مستوى البايتات (سريع ولا يكسر الحروف العربية).
class _LineFramer {
  final BytesBuilder _buf = BytesBuilder(copy: false);

  List<String> add(Uint8List data) {
    final out = <String>[];
    var start = 0;
    for (var i = 0; i < data.length; i++) {
      if (data[i] != 10) continue;
      _buf.add(Uint8List.sublistView(data, start, i));
      final line = utf8.decode(_buf.takeBytes(), allowMalformed: true).trim();
      if (line.isNotEmpty) out.add(line);
      start = i + 1;
    }
    if (start < data.length) _buf.add(Uint8List.sublistView(data, start));
    return out;
  }
}

class _Pending {
  _Pending(this.id, this.toIp, this.chatIp, this.deviceId, this.packet);
  final String id;
  String toIp;
  final String chatIp; // مفتاح المحادثة الأصلي في الواجهة
  final String deviceId;
  final Map<String, dynamic> packet;
  DateTime lastSent = DateTime.fromMillisecondsSinceEpoch(0);
  bool sending = false;
}

class P2PBridge {
  static const MethodChannel _notifyChannel = MethodChannel('whamo/notify');
  static const MethodChannel _screenChannel = MethodChannel('whamo/screen');
  Timer? _keepaliveTimer;
  final Map<String, DateTime> _socketLastSeen = {};
  final Map<String, Future<Map<String, dynamic>?>> _connectingFutures = {};
  String _screenTargetIp = '';
  String _screenCallId = '';
  bool _isScreenSharing = false;
  bool isForeground = false;

  void setForeground(bool fg) {
    isForeground = fg;
  }

  void _initNotifyCallback() {
    _notifyChannel.setMethodCallHandler((call) async {
      if (call.method == 'callAction' && call.arguments is Map) {
        await _onCallAction(Map<String, dynamic>.from(call.arguments as Map));
        return _uiReady;
      }
      return null;
    });
    _screenChannel.setMethodCallHandler((call) async {
      if (call.method == 'onFrame' && _isScreenSharing && _screenTargetIp.isNotEmpty) {
        final frame = (call.arguments ?? '').toString();
        if (frame.isNotEmpty) {
          _sendNow(_screenTargetIp, {
            'type': 'screen_frame',
            'callId': _screenCallId,
            'frame': frame,
          });
        }
      } else if (call.method == 'onStopped') {
        final oldIp = _screenTargetIp;
        final oldCid = _screenCallId;
        _isScreenSharing = false;
        _screenTargetIp = '';
        _screenCallId = '';
        if (oldIp.isNotEmpty) {
          unawaited(_sendReliable(oldIp, {'type': 'screen_stop', 'callId': oldCid}));
        }
        emitEvent('screen_stopped', {'callId': oldCid});
      }
    });
  }

  final Map<String, String> _peerAvatars = {};

  String _getPeerAvatar(String ip) {
    final mem = _peerAvatars[ip];
    if (mem != null && mem.isNotEmpty) return mem;
    final saved = _prefs?.getString('peer_avatar_$ip') ?? '';
    if (saved.isNotEmpty) _peerAvatars[ip] = saved;
    return saved;
  }

  void _savePeerAvatar(String ip, String dataUrl) {
    if (ip.isEmpty || dataUrl.isEmpty) return;
    _peerAvatars[ip] = dataUrl;
    _prefs?.setString('peer_avatar_$ip', dataUrl);
  }

  Future<void> _onCallAction(Map<String, dynamic> args) async {
    final action = (args['action'] ?? '').toString();
    if (action == 'decline') {
      _pendingOffer = null;
      await _sendReliable((args['fromIp'] ?? '').toString(),
          {'type': 'call_signal', 'signal': 'end', 'callId': args['callId']});
    }
    emitEvent('call_action', args);
  }

  Future<void> _native(String method, [Map<String, dynamic>? args]) async {
    try {
      await _notifyChannel.invokeMethod(method, args);
    } catch (_) {}
  }

  Future<void> _showBgNotification(String kind, String title, String body, String fromIp, [String callId = '']) async {
    try {
      await _notifyChannel.invokeMethod('showNotification', {
        'kind': kind,
        'title': title,
        'body': body,
        'fromIp': fromIp,
        'callId': callId,
        'avatarBase64': _getPeerAvatar(fromIp),
      });
    } catch (_) {}
  }

  String _previewIncomingText(String raw) {
    if (raw.startsWith('__WHAMO_GRP__::')) {
      try {
        final o = jsonDecode(raw.substring('__WHAMO_GRP__::'.length)) as Map;
        return '${o['g']['name']}: ${_previewIncomingText('${o['body']}')}';
      } catch (_) {}
    }
    if (raw.startsWith('__WHAMO_REPLY__::')) {
      try {
        final obj = jsonDecode(raw.substring('__WHAMO_REPLY__::'.length));
        if (obj is Map && obj['body'] != null) return _previewIncomingText(obj['body'].toString());
      } catch (_) {}
    }
    if (raw.startsWith('__WHAMO_AUDIO__::')) return 'رسالة صوتية';
    if (raw.startsWith('__WHAMO_IMG__::')) return 'صورة';
    if (raw.startsWith('__WHAMO_VIDEO__::')) return 'فيديو';
    if (raw.startsWith('__WHAMO_FILE__::')) return 'ملف مرفق';
    if (raw.startsWith('__WHAMO_ALBUM__::')) return 'ألبوم صور';
    if (raw.startsWith('__WHAMO_CALLMSG__::')) return 'مكالمة';
    return raw.length > 80 ? '${raw.substring(0, 80)}...' : raw;
  }

  static const int tcpPort = 45678;
  static const int udpPort = 45679;

  final void Function(String event, Map<String, dynamic> payload) emitEvent;
  final NetworkInfo _networkInfo = NetworkInfo();
  final ImagePicker _picker = ImagePicker();

  SharedPreferences? _prefs;
  ServerSocket? _server;
  RawDatagramSocket? _udpSocket;
  final Map<String, Socket> _sockets = {};
  final Map<String, _Pending> _outbox = {};
  final Map<String, String> _deviceByIp = {};
  final List<String> _seenIds = [];
  Directory? _dir;
  Future<void> _diskQueue = Future.value();
  Timer? _outboxTimer;
  int _inboxSeq = 0;
  final Map<String, Map<String, dynamic>> _inbox = {};
  Map<String, dynamic>? _pendingOffer;
  DateTime _pendingOfferAt = DateTime.now();
  final Map<String, DiscoveredPeer> _peers = {};

  String? _localIp;
  bool _hasRealIp = false;
  String? _deviceId;
  String? _name;
  String? _username;
  bool _customUsername = false;
  String? _avatar;
  bool _isLoggedIn = false;

  P2PBridge({required this.emitEvent});

  bool _isPrivateLanIp(String ip) {
    final parts = ip.split('.');
    if (parts.length != 4) return false;
    final a = int.tryParse(parts[0]);
    final b = int.tryParse(parts[1]);
    if (a == null || b == null) return false;
    if (a == 192 && b == 168) return true;
    if (a == 10) return true;
    if (a == 172 && b >= 16 && b <= 31) return true;
    return false;
  }

  Future<void> init() async {
    _initNotifyCallback();
    _prefs = await SharedPreferences.getInstance();
    _deviceId = _prefs!.getString('device_id');
    if (_deviceId == null) {
      _deviceId = const Uuid().v4().substring(0, 8).toUpperCase();
      await _prefs!.setString('device_id', _deviceId!);
    }

    _name = _prefs!.getString('user_name');
    _username = _prefs!.getString('user_username');
    _customUsername = _prefs!.getBool('custom_username') ?? false;
    _avatar = _prefs!.getString('user_avatar');
    _isLoggedIn = _prefs!.getBool('is_logged_in') ?? false;

    await _loadDisk();
    await refreshIp();

    if (_isLoggedIn && _name != null && _name!.isNotEmpty) {
      await _startServers();
    }
  }

  Future<String?> refreshIp() async {
    String? detected;
    try {
      final wifiIp = await _networkInfo.getWifiIP();
      if (wifiIp != null &&
          wifiIp.isNotEmpty &&
          wifiIp != '0.0.0.0' &&
          !wifiIp.startsWith('127.')) {
        detected = wifiIp;
      }

      if (detected == null || !_isPrivateLanIp(detected)) {
        final interfaces = await NetworkInterface.list(
          type: InternetAddressType.IPv4,
          includeLinkLocal: false,
        );
        String? preferred;
        String? fallback;
        for (final iface in interfaces) {
          final lower = iface.name.toLowerCase();
          final isWifiLike = lower.contains('wlan') ||
              lower.contains('wifi') ||
              lower.contains('ap') ||
              lower.contains('swlan') ||
              lower.contains('eth') ||
              lower.contains('en');
          for (final addr in iface.addresses) {
            final ip = addr.address;
            if (ip.startsWith('127.') ||
                ip.startsWith('169.254.') ||
                ip == '0.0.0.0') {
              continue;
            }
            if (_isPrivateLanIp(ip)) {
              if (isWifiLike) {
                preferred = ip;
                break;
              }
              fallback ??= ip;
            }
          }
          if (preferred != null) break;
        }
        detected = preferred ?? fallback ?? detected;
      }
    } catch (e) {
      debugPrint('refreshIp error: $e');
    }

    _localIp = detected;
    _hasRealIp = detected != null && _isPrivateLanIp(detected);

    // Keep user's custom username if they chose one!
    if (!_customUsername || _username == null || _username!.trim().isEmpty) {
      _username = _buildDefaultUsername(_localIp);
      await _prefs?.setString('user_username', _username!);
    }

    emitEvent('ip_updated', {
      'localIp': _localIp,
      'hasRealIp': _hasRealIp,
      'username': _username,
    });
    return _localIp;
  }

  // ===== التخزين على ملفات (أخف بكثير من SharedPreferences) =====
  Future<void> _loadDisk() async {
    final base = await getApplicationDocumentsDirectory();
    _dir = Directory('${base.path}/whamo');
    await Directory('${_dir!.path}/outbox').create(recursive: true);
    await Directory('${_dir!.path}/inbox').create(recursive: true);
    for (final key in ['chats', 'messages', 'calls']) {
      final old = _prefs!.getString('hybrid_${key}_json');
      if (old != null) {
        await _writeFile('$key.json', old);
        await _prefs!.remove('hybrid_${key}_json');
      }
    }
    _seenIds.addAll(_prefs!.getStringList('seen_ids') ?? const []);
    try {
      final m = jsonDecode(_prefs!.getString('device_by_ip') ?? '{}') as Map;
      m.forEach((k, v) => _deviceByIp['$k'] = '$v');
    } catch (_) {}
    await for (final f in Directory('${_dir!.path}/outbox').list()) {
      if (f is! File) continue;
      try {
        final o = jsonDecode(await f.readAsString()) as Map<String, dynamic>;
        final p = _Pending(o['id'], o['toIp'], o['chatIp'], o['deviceId'] ?? '',
            Map<String, dynamic>.from(o['packet'] as Map));
        _outbox[p.id] = p;
      } catch (_) {}
    }
    await for (final f in Directory('${_dir!.path}/inbox').list()) {
      if (f is! File) continue;
      try {
        final key = f.uri.pathSegments.last;
        _inbox[key] = jsonDecode(await f.readAsString()) as Map<String, dynamic>;
      } catch (_) {}
    }
  }

  Future<void> _writeFile(String name, String content) {
    return _diskQueue = _diskQueue.then((_) async {
      try {
        final tmp = File('${_dir!.path}/$name.tmp');
        await tmp.writeAsString(content, flush: true);
        await tmp.rename('${_dir!.path}/$name');
      } catch (e) {
        debugPrint('write $name error: $e');
      }
    });
  }

  Future<void> _deleteFile(String name) {
    return _diskQueue = _diskQueue.then((_) async {
      try {
        await File('${_dir!.path}/$name').delete();
      } catch (_) {}
    });
  }

  Future<String> _readFile(String name, String fallback) async {
    await _diskQueue;
    try {
      return await File('${_dir!.path}/$name').readAsString();
    } catch (_) {
      return fallback;
    }
  }

  String _safeName(String id) => '${base64Url.encode(utf8.encode(id))}.json';

  // ===== صندوق الوارد: يبقى محفوظاً حتى تؤكد الواجهة أنها حفظته =====
  Future<void> _deliver(String event, Map<String, dynamic> data) async {
    final key = '${DateTime.now().microsecondsSinceEpoch}_${_inboxSeq++}.json';
    final item = {'event': event, 'data': data};
    _inbox[key] = item;
    await _writeFile('inbox/$key', jsonEncode(item));
    emitEvent(event, {...data, 'inboxKey': key});
  }

  bool _uiReady = false;

  Future<void> onUiReady() async {
    _uiReady = true;
    final keys = _inbox.keys.toList()..sort();
    for (final key in keys) {
      final item = _inbox[key]!;
      emitEvent('${item['event']}',
          {...Map<String, dynamic>.from(item['data'] as Map), 'inboxKey': key});
    }
    final offer = _pendingOffer;
    if (offer != null && DateTime.now().difference(_pendingOfferAt).inSeconds < 35) {
      emitEvent('call_signal', offer);
    }
    try {
      final act = await _notifyChannel.invokeMethod('takeCallAction');
      if (act is Map) await _onCallAction(Map<String, dynamic>.from(act));
    } catch (_) {}
  }

  // ===== طابور الإرسال: يعيد المحاولة حتى يصل تأكيد الاستلام =====
  bool _isDurable(String text) {
    if (text.startsWith('__WHAMO_EDIT__') || text.startsWith('__WHAMO_REACT__')) return true;
    if (text.startsWith('__WHAMO_REPLY__')) return true;
    const transient = [
      '__WHAMO_PING__', '__WHAMO_PONG__', '__WHAMO_ACTIVITY__', '__WHAMO_ACT__',
      '__WHAMO_AVATAR__', '__WHAMO_PROFILE__', '__WHAMO_STORY',
    ];
    return !transient.any(text.startsWith);
  }

  Future<void> _enqueue(String toIp, Map<String, dynamic> packet) async {
    final id = '${packet['id']}';
    final p = _Pending(id, toIp, toIp, _deviceByIp[toIp] ?? '', packet);
    _outbox[id] = p;
    await _writeFile(
        'outbox/${_safeName(id)}',
        jsonEncode({
          'id': id,
          'toIp': toIp,
          'chatIp': toIp,
          'deviceId': p.deviceId,
          'packet': packet,
        }));
    await _trySend(p);
  }

  Future<void> _trySend(_Pending p) async {
    // مهلة أطول للملفات الكبيرة حتى لا تُعاد وهي ما زالت في الطريق
    final size = '${p.packet['text']}'.length;
    final wait = Duration(seconds: 20 + size ~/ 200000);
    if (p.sending || DateTime.now().difference(p.lastSent) < wait) return;
    p.sending = true;
    final known = _deviceByIp[p.toIp];
    var ok = false;
    if (p.deviceId.isEmpty || known == null || known == p.deviceId) {
      ok = await _sendReliable(p.toIp, p.packet);
    }
    p.sending = false;
    p.lastSent = ok ? DateTime.now() : DateTime.fromMillisecondsSinceEpoch(0);
    emitEvent('send_result', {'toIp': p.toIp, 'id': p.id, 'success': ok});
  }

  bool _flushing = false;

  Future<void> _flushOutbox([String? onlyIp]) async {
    if (_flushing || !_isLoggedIn) return;
    _flushing = true;
    try {
      final dead = <String>{};
      for (final p in _outbox.values.toList()) {
        if (onlyIp != null && p.toIp != onlyIp) continue;
        if (dead.contains(p.toIp) || !_outbox.containsKey(p.id)) continue;
        await _trySend(p);
        if (!_sockets.containsKey(p.toIp)) dead.add(p.toIp);
      }
    } finally {
      _flushing = false;
    }
  }

  /// عند ظهور جهاز معروف (حتى لو تغيّر الـ IP) أرسل له المعلّق فوراً.
  void _onPeerSeen(String ip, String deviceId) {
    if (deviceId.isNotEmpty) {
      if (_deviceByIp[ip] != deviceId) {
        _deviceByIp[ip] = deviceId;
        _prefs?.setString('device_by_ip', jsonEncode(_deviceByIp));
      }
      for (final p in _outbox.values) {
        if (p.deviceId == deviceId) p.toIp = ip;
      }
    }
  }

  void _kick(String ip) {
    for (final p in _outbox.values) {
      if (p.toIp == ip) p.lastSent = DateTime.fromMillisecondsSinceEpoch(0);
    }
    unawaited(_flushOutbox(ip));
  }

  String _buildDefaultUsername(String? ip) {
    if (ip != null && _isPrivateLanIp(ip)) {
      final parts = ip.split('.');
      if (parts.length == 4) {
        if (parts[2] == '0' || parts[2] == '1') {
          return 'wh-${parts[3]}';
        }
        return 'wh-${parts[2]}-${parts[3]}';
      }
    }
    final id = (_deviceId ?? '0000').toLowerCase();
    return 'wh-${id.substring(id.length - 4)}';
  }

  Future<void> _startServers() async {
    await stopServers();
    try {
      _server = await ServerSocket.bind(
        InternetAddress.anyIPv4,
        tcpPort,
        shared: true,
      );
      _server!.listen((Socket client) {
        _listen(client.remoteAddress.address, client);
        _sendJson(client, _hello());
      }, onError: (e) {
        debugPrint('TCP server error: $e');
      });
    } catch (e) {
      debugPrint('TCP bind error: $e');
    }

    try {
      _udpSocket = await RawDatagramSocket.bind(
        InternetAddress.anyIPv4,
        udpPort,
        reuseAddress: true,
      );
      _udpSocket!.broadcastEnabled = true;
      _udpSocket!.listen((event) {
        if (event != RawSocketEvent.read) return;
        final d = _udpSocket?.receive();
        if (d == null) return;
        final senderIp = d.address.address;
        if (senderIp == _localIp) return;
        try {
          final data = jsonDecode(utf8.decode(d.data).trim()) as Map<String, dynamic>;
          final type = data['type'];
          _onPeerSeen(senderIp, (data['deviceId'] ?? '').toString());
          if (_outbox.values.any((p) => p.toIp == senderIp)) unawaited(_flushOutbox(senderIp));
          if (type == 'discover') {
            _recordPeer(
              name: (data['name'] ?? 'مستخدم').toString(),
              username: (data['username'] ?? '').toString(),
              ip: senderIp,
            );
            final reply = {
              'type': 'announce',
              'deviceId': _deviceId,
              'name': _name ?? 'مستخدم',
              'username': _username ?? '',
              'ip': _localIp ?? '',
              'port': tcpPort,
            };
            _udpSocket?.send(
              utf8.encode(jsonEncode(reply)),
              d.address,
              udpPort,
            );
          } else if (type == 'announce') {
            _recordPeer(
              name: (data['name'] ?? 'مستخدم').toString(),
              username: (data['username'] ?? '').toString(),
              ip: senderIp,
            );
          }
        } catch (_) {}
      });
      broadcastDiscovery();
      _startKeepaliveTimer();
    } catch (e) {
      debugPrint('UDP bind error: $e');
    }
  }

  void _startKeepaliveTimer() {
    _outboxTimer?.cancel();
    _outboxTimer = Timer.periodic(const Duration(seconds: 6), (_) {
      if (_outbox.isEmpty) return;
      broadcastDiscovery();
      unawaited(_flushOutbox());
    });
    _keepaliveTimer?.cancel();
    _keepaliveTimer = Timer.periodic(const Duration(seconds: 12), (_) {
      if (!_isLoggedIn) return;
      final now = DateTime.now();
      for (final ip in _sockets.keys.toList()) {
        final last = _socketLastSeen[ip];
        if (last != null && now.difference(last).inSeconds > 40) {
          _dropSocket(ip);
        } else {
          _sendNow(ip, {'type': 'keepalive'});
        }
      }
    });
  }

  Future<void> onAppResumed() async {
    if (!_isLoggedIn || _name == null || _name!.isEmpty) return;
    final prevIp = _localIp;
    await refreshIp();
    final ipChanged = prevIp != null && _localIp != null && prevIp != _localIp;
    if (_server == null || _udpSocket == null || ipChanged) {
      await _startServers();
    } else {
      broadcastDiscovery();
      _startKeepaliveTimer();
    }
    // Proactively verify/reconnect known peers right after reopening app
    final knownIps = <String>{..._peers.keys, ..._sockets.keys}.toList();
    for (final ip in knownIps.take(6)) {
      if (ip.isEmpty || ip == _localIp) continue;
      if (!_sockets.containsKey(ip)) {
        unawaited(_connectAndHello(ip));
      } else {
        _sendNow(ip, {'type': 'keepalive'});
      }
    }
    unawaited(_flushOutbox());
  }

  void _dropSocket(String ip) {
    final s = _sockets.remove(ip);
    _socketLastSeen.remove(ip);
    try { s?.destroy(); } catch (_) {}
  }

  Future<void> stopServers() async {
    _keepaliveTimer?.cancel();
    _keepaliveTimer = null;
    _outboxTimer?.cancel();
    _outboxTimer = null;
    await _server?.close();
    _server = null;
    _udpSocket?.close();
    _udpSocket = null;
    for (final s in _sockets.values) {
      s.destroy();
    }
    _sockets.clear();
  }

  void _recordPeer({
    required String name,
    required String username,
    required String ip,
  }) {
    if (ip.isEmpty || ip == _localIp) return;
    _peers[ip] = DiscoveredPeer(name: name, username: username, ip: ip);
    emitEvent('peers_updated', {
      'peers': _peers.values.map((e) => e.toJson()).toList(),
    });
  }

  void broadcastDiscovery() {
    if (_udpSocket == null) return;
    final payload = utf8.encode(jsonEncode({
      'type': 'discover',
      'deviceId': _deviceId,
      'name': _name ?? 'مستخدم',
      'username': _username ?? '',
      'ip': _localIp ?? '',
      'port': tcpPort,
    }));

    try {
      _udpSocket?.send(payload, InternetAddress('255.255.255.255'), udpPort);
    } catch (_) {}

    if (_localIp != null && _isPrivateLanIp(_localIp!)) {
      final parts = _localIp!.split('.');
      if (parts.length == 4) {
        try {
          _udpSocket?.send(
            payload,
            InternetAddress('${parts[0]}.${parts[1]}.${parts[2]}.255'),
            udpPort,
          );
        } catch (_) {}
      }
    }
  }

  Map<String, dynamic> _hello() => {
        'type': 'hello',
        'deviceId': _deviceId,
        'name': _name ?? 'مستخدم',
        'username': _username ?? '',
        'ip': _localIp ?? '',
      };

  void _register(String ip, Socket socket) {
    final old = _sockets[ip];
    _sockets[ip] = socket;
    _socketLastSeen[ip] = DateTime.now();
    // لا نقطع الاتصال القديم فوراً: ربما ما زالت بيانات في الطريق عليه
    if (old != null && old != socket) {
      Timer(const Duration(seconds: 20), old.destroy);
    }
  }

  void _listen(String ip, Socket socket, [Completer<Map<String, dynamic>?>? helloDone]) {
    try {
      socket.setOption(SocketOption.tcpNoDelay, true);
    } catch (_) {}
    final framer = _LineFramer();
    var registered = helloDone != null;
    if (registered) _register(ip, socket);

    void closed() {
      if (_sockets[ip] == socket) _sockets.remove(ip);
      if (helloDone != null && !helloDone.isCompleted) helloDone.complete(null);
    }

    socket.done.then((_) {}, onError: (_) {
      closed();
    });
    socket.listen(
      (data) {
        if (registered) _socketLastSeen[ip] = DateTime.now();
        for (final line in framer.add(data)) {
          Map<String, dynamic> msg;
          try {
            msg = jsonDecode(line) as Map<String, dynamic>;
          } catch (_) {
            continue;
          }
          // فحص الشبكة لا يجب أن يقطع الاتصال الحقيقي القائم
          if (msg['probe'] == true) continue;
          if (!registered) {
            registered = true;
            _register(ip, socket);
          }
          if (msg['type'] == 'hello' && helloDone != null && !helloDone.isCompleted) {
            helloDone.complete({...msg, 'fromIp': ip});
          }
          _handlePacket(ip, msg);
        }
      },
      onDone: closed,
      onError: (_) => closed(),
    );
  }

  void _handlePacket(String fromIp, Map<String, dynamic> msg) {
    msg['fromIp'] = fromIp;
    final type = msg['type'];
    if (type == 'hello') _onPeerSeen(fromIp, (msg['deviceId'] ?? '').toString());
    final blocked = _prefs?.getStringList('blocked') ?? const <String>[];
    if (blocked.contains(_deviceByIp[fromIp] ?? fromIp) && type != 'hello') return;
    switch (type) {
      case 'screen_frame':
      case 'screen_stop':
      case 'rtc':
        emitEvent('$type', msg);
        break;
      case 'hello':
        _recordPeer(
          name: (msg['name'] ?? 'مستخدم').toString(),
          username: (msg['username'] ?? '').toString(),
          ip: fromIp,
        );
        _onPeerSeen(fromIp, (msg['deviceId'] ?? '').toString());
        _kick(fromIp);
        emitEvent('peer_hello', msg);
        break;
      case 'message':
        unawaited(_onMessage(fromIp, msg));
        break;
      case 'ack':
        final p = _outbox.remove('${msg['messageId']}');
        if (p != null) {
          unawaited(_deleteFile('outbox/${_safeName(p.id)}'));
          unawaited(_deliver('message_status', msg));
        } else {
          emitEvent('message_status', msg);
        }
        break;
      case 'seen':
        unawaited(_deliver('message_status', msg));
        break;
      case 'typing':
        emitEvent('peer_typing', msg);
        break;
      case 'call_signal':
        final sig = (msg['signal'] ?? '').toString();
        if (sig == 'offer') {
          _pendingOffer = msg;
          _pendingOfferAt = DateTime.now();
          final cName = (msg['callerName'] ?? fromIp).toString();
          _showBgNotification('call', cName,
              msg['video'] == true ? 'مكالمة فيديو واردة' : 'مكالمة صوتية واردة',
              fromIp, (msg['callId'] ?? '').toString());
        } else if (sig == 'end') {
          _pendingOffer = null;
          _native('endCall');
        }
        emitEvent('call_signal', msg);
        break;
    }
  }

  Future<void> _onMessage(String fromIp, Map<String, dynamic> msg) async {
    final text = (msg['text'] ?? '').toString();
    final id = (msg['id'] ?? '').toString();
    final name = (msg['senderName'] ?? fromIp).toString();

    if (text.startsWith('__WHAMO_PING__::')) {
      if (text == '__WHAMO_PING__::') {
        _sendNow(fromIp, {
          'type': 'message',
          'id': 'po_${DateTime.now().microsecondsSinceEpoch}',
          'text': '__WHAMO_PING__::PONG',
        });
      } else {
        emitEvent('incoming_message', msg);
      }
      return;
    }
    if (text.startsWith('__WHAMO_AVATAR__::')) {
      try {
        final o = jsonDecode(text.substring('__WHAMO_AVATAR__::'.length));
        if (o is Map && o['dataUrl'] != null) _savePeerAvatar(fromIp, o['dataUrl'].toString());
      } catch (_) {}
    }
    if (!_isDurable(text)) {
      if (text.startsWith('__WHAMO_STORY__::') && !isForeground && !_seenIds.contains(id)) {
        _remember(id);
        _showBgNotification('story', name, 'أضاف حالة جديدة', fromIp);
      }
      emitEvent('incoming_message', msg);
      return;
    }
    if (!_seenIds.contains(id)) {
      _remember(id);
      // نحفظ أولاً ثم نؤكد الاستلام، فلا تضيع رسالة لو أُغلق التطبيق
      await _deliver('incoming_message', msg);
      if (!isForeground &&
          !text.startsWith('__WHAMO_EDIT__') &&
          !text.startsWith('__WHAMO_REACT__') &&
          !text.startsWith('__WHAMO_DEL__') &&
          !text.startsWith('__WHAMO_PIN__')) {
        final locked = (_prefs?.getStringList('locked') ?? const <String>[])
            .contains(_deviceByIp[fromIp] ?? fromIp);
        _showBgNotification('message', name, locked ? 'رسالة جديدة' : _previewIncomingText(text), fromIp);
      }
    }
    await _sendReliable(fromIp, {'type': 'ack', 'messageId': id});
  }

  void _remember(String id) {
    _seenIds.add(id);
    if (_seenIds.length > 1500) _seenIds.removeRange(0, _seenIds.length - 1500);
    _prefs?.setStringList('seen_ids', _seenIds);
  }

  bool _sendNow(String ip, Map<String, dynamic> map) {
    final s = _sockets[ip];
    if (s == null) return false;
    try {
      _sendJson(s, map);
      return true;
    } catch (_) {
      _dropSocket(ip);
      return false;
    }
  }

  // add بدون flush: الكتابة أثناء flush كانت ترمي خطأ وتقطع الاتصال
  void _sendJson(Socket socket, Map<String, dynamic> map) {
    socket.add(utf8.encode('${jsonEncode(map)}\n'));
  }

  Future<bool> _sendReliable(String toIp, Map<String, dynamic> map) async {
    if (toIp.isEmpty || toIp == 'self') return false;
    for (var attempt = 0; attempt < 2; attempt++) {
      if (_sockets[toIp] == null) await _connectAndHello(toIp);
      if (_sendNow(toIp, map)) return true;
    }
    return false;
  }

  Future<Map<String, dynamic>?> _connectAndHello(String ip) async {
    if (ip.isEmpty || ip == 'self') return null;
    final inflight = _connectingFutures[ip];
    if (inflight != null) return inflight;
    final fut = _connectAndHelloImpl(ip);
    _connectingFutures[ip] = fut;
    try {
      return await fut;
    } finally {
      _connectingFutures.remove(ip);
    }
  }

  Future<Map<String, dynamic>?> _connectAndHelloImpl(String ip) async {
    try {
      final socket = await Socket.connect(
        ip,
        tcpPort,
        timeout: const Duration(seconds: 3),
      );
      final completer = Completer<Map<String, dynamic>?>();
      _listen(ip, socket, completer);
      _sendJson(socket, _hello());
      return await completer.future.timeout(
        const Duration(seconds: 4),
        onTimeout: () => null,
      );
    } catch (_) {
      return null;
    }
  }

  Future<void> _scanSubnet(String reqId) async {
    await refreshIp();
    broadcastDiscovery();

    if (_localIp == null || !_isPrivateLanIp(_localIp!)) {
      emitEvent('scan_done', {
        'reqId': reqId,
        'peers': _peers.values.map((e) => e.toJson()).toList(),
      });
      return;
    }

    final parts = _localIp!.split('.');
    final prefix = '${parts[0]}.${parts[1]}.${parts[2]}';
    final myLast = int.tryParse(parts[3]) ?? -1;
    final targets = <String>[];
    for (int i = 1; i <= 254; i++) {
      if (i == myLast) continue;
      targets.add('$prefix.$i');
    }

    const batchSize = 25;
    for (int start = 0; start < targets.length; start += batchSize) {
      final end = (start + batchSize > targets.length)
          ? targets.length
          : start + batchSize;
      final batch = targets.sublist(start, end);

      await Future.wait(batch.map((ip) async {
        try {
          final s = await Socket.connect(
            ip,
            tcpPort,
            timeout: const Duration(milliseconds: 420),
          );
          final completer = Completer<Map<String, dynamic>?>();
          final framer = _LineFramer();
          final sub = s.listen((data) {
            for (final line in framer.add(data)) {
              try {
                final m = jsonDecode(line) as Map<String, dynamic>;
                if (m['type'] == 'hello' && !completer.isCompleted) {
                  completer.complete(m);
                }
              } catch (_) {}
            }
          }, onDone: () {
            if (!completer.isCompleted) completer.complete(null);
          }, onError: (_) {
            if (!completer.isCompleted) completer.complete(null);
          });

          _sendJson(s, {..._hello(), 'probe': true});

          final hello = await completer.future.timeout(
            const Duration(milliseconds: 800),
            onTimeout: () => null,
          );
          await sub.cancel();
          s.destroy();

          if (hello != null) {
            _recordPeer(
              name: (hello['name'] ?? 'مستخدم').toString(),
              username: (hello['username'] ?? '').toString(),
              ip: ip,
            );
          }
        } catch (_) {}
      }));
    }

    emitEvent('scan_done', {
      'reqId': reqId,
      'peers': _peers.values.map((e) => e.toJson()).toList(),
    });
  }

  Future<Map<String, String>> _getPermissionStatuses() async {
    final map = <String, Permission>{
      'mic': Permission.microphone,
      'camera': Permission.camera,
      'location': Permission.locationWhenInUse,
      'nearby': Permission.nearbyWifiDevices,
      'photos': Permission.photos,
      'videos': Permission.videos,
      'audio': Permission.audio,
      'storage': Permission.storage,
      'notification': Permission.notification,
      'bluetooth': Permission.bluetoothConnect,
      'battery': Permission.ignoreBatteryOptimizations,
    };
    final out = <String, String>{};
    for (final entry in map.entries) {
      try {
        final s = await entry.value.status;
        if (s.isGranted) {
          out[entry.key] = 'granted';
        } else if (s.isPermanentlyDenied) {
          out[entry.key] = 'permanentlyDenied';
        } else if (s.isLimited) {
          out[entry.key] = 'limited';
        } else {
          out[entry.key] = 'denied';
        }
      } catch (_) {
        out[entry.key] = 'unavailable';
      }
    }
    return out;
  }

  Future<bool> _ensurePermission(String kind) async {
    try {
      if (kind == 'all') {
        final list = <Permission>[
          Permission.microphone,
          Permission.camera,
          Permission.locationWhenInUse,
          Permission.nearbyWifiDevices,
          Permission.photos,
          Permission.videos,
          Permission.audio,
          Permission.storage,
          Permission.notification,
          Permission.bluetoothConnect,
          Permission.ignoreBatteryOptimizations,
        ];
        final statuses = await list.request();
        return statuses.values.any((s) => s.isGranted || s.isLimited);
      }
      Permission p;
      switch (kind) {
        case 'mic':
          p = Permission.microphone;
          break;
        case 'camera':
          p = Permission.camera;
          break;
        case 'location':
          p = Permission.locationWhenInUse;
          break;
        case 'nearby':
          p = Permission.nearbyWifiDevices;
          break;
        case 'photos':
          p = Permission.photos;
          break;
        case 'videos':
          p = Permission.videos;
          break;
        case 'audio':
          p = Permission.audio;
          break;
        case 'storage':
          p = Permission.storage;
          break;
        case 'notification':
          p = Permission.notification;
          break;
        case 'bluetooth':
          p = Permission.bluetoothConnect;
          break;
        case 'battery':
          p = Permission.ignoreBatteryOptimizations;
          break;
        default:
          return true;
      }
      final status = await p.status;
      if (status.isGranted || status.isLimited) return true;
      final res = await p.request();
      return res.isGranted || res.isLimited;
    } catch (_) {
      return false;
    }
  }

  Future<void> handleJsCall(String rawMessage) async {
    Map<String, dynamic> msg;
    try {
      msg = jsonDecode(rawMessage) as Map<String, dynamic>;
    } catch (_) {
      return;
    }

    final action = (msg['action'] ?? '').toString();
    final reqId = (msg['reqId'] ?? '').toString();

    switch (action) {
      case 'init':
        await refreshIp();
        final chatsJson = await _readFile('chats.json', '[]');
        final messagesJson = await _readFile('messages.json', '{}');
        final callsJson = await _readFile('calls.json', '[]');
        emitEvent('init_data', {
          'reqId': reqId,
          'canSave': true,
          'deviceId': _deviceId,
          'isLoggedIn': _isLoggedIn,
          'name': _name,
          'username': _username,
          'avatar': _avatar,
          'localIp': _localIp,
          'hasRealIp': _hasRealIp,
          'chatsJson': chatsJson,
          'messagesJson': messagesJson,
          'callsJson': callsJson,
          'theme': _prefs?.getString('hybrid_theme') ?? 'light',
          'peers': _peers.values.map((e) => e.toJson()).toList(),
        });
        await onUiReady();
        break;

      case 'inboxDone':
        final key = (msg['key'] ?? '').toString();
        if (_inbox.remove(key) != null) unawaited(_deleteFile('inbox/$key'));
        break;

      case 'requestPermissions':
        final kind = (msg['kind'] ?? 'all').toString();
        final granted = await _ensurePermission(kind);
        final details = await _getPermissionStatuses();
        emitEvent('permission_result', {
          'reqId': reqId,
          'kind': kind,
          'granted': granted,
          'details': details,
        });
        break;

      case 'getPermissionStatuses':
        final statuses = await _getPermissionStatuses();
        emitEvent('permission_statuses', {
          'reqId': reqId,
          'details': statuses,
        });
        break;

      case 'openAppSettings':
        await openAppSettings();
        break;

      case 'pickImage':
        final sourceStr = (msg['source'] ?? 'gallery').toString();
        final target = (msg['target'] ?? 'avatar').toString();
        if (sourceStr == 'camera') {
          await _ensurePermission('camera');
        }
        try {
          final XFile? file = await _picker.pickImage(
            source: sourceStr == 'camera' ? ImageSource.camera : ImageSource.gallery,
            maxWidth: target == 'avatar' ? 512 : 1024,
            maxHeight: target == 'avatar' ? 512 : 1024,
            imageQuality: 78,
          );
          if (file != null) {
            final bytes = await file.readAsBytes();
            final dataUrl = 'data:image/jpeg;base64,${base64Encode(bytes)}';
            emitEvent('image_picked', {
              'reqId': reqId,
              'target': target,
              'dataUrl': dataUrl,
            });
          } else {
            emitEvent('image_picked', {'reqId': reqId, 'target': target, 'cancelled': true});
          }
        } catch (e) {
          emitEvent('image_picked', {'reqId': reqId, 'target': target, 'error': e.toString()});
        }
        break;

      case 'pickVideo':
        final sourceStr = (msg['source'] ?? 'gallery').toString();
        final target = (msg['target'] ?? 'chat').toString();
        final maxMb = target == 'story' ? 100 : 200;
        final maxBytes = maxMb * 1024 * 1024;
        if (sourceStr == 'camera') {
          await _ensurePermission('camera');
          await _ensurePermission('mic');
        }
        try {
          final XFile? file = await _picker.pickVideo(
            source: sourceStr == 'camera' ? ImageSource.camera : ImageSource.gallery,
            maxDuration: const Duration(minutes: 10),
          );
          if (file != null) {
            final fileLen = await file.length();
            if (fileLen > maxBytes) {
              emitEvent('video_picked', {
                'reqId': reqId,
                'target': target,
                'error': target == 'story'
                    ? 'حجم فيديو الحالة أكبر من 100 ميجا'
                    : 'حجم الفيديو أكبر من 200 ميجا',
              });
            } else {
              final bytes = await file.readAsBytes();
              final lowerName = file.name.toLowerCase();
              String mime = 'video/mp4';
              if (lowerName.endsWith('.webm')) {
                mime = 'video/webm';
              } else if (lowerName.endsWith('.3gp')) {
                mime = 'video/3gpp';
              }
              final dataUrl = 'data:$mime;base64,${base64Encode(bytes)}';
              emitEvent('video_picked', {
                'reqId': reqId,
                'target': target,
                'name': file.name,
                'size': '${(bytes.length / (1024 * 1024)).toStringAsFixed(1)} MB',
                'dataUrl': dataUrl,
              });
            }
          } else {
            emitEvent('video_picked', {'reqId': reqId, 'target': target, 'cancelled': true});
          }
        } catch (e) {
          emitEvent('video_picked', {'reqId': reqId, 'target': target, 'error': e.toString()});
        }
        break;

      case 'pickFile':
        try {
          const maxFileBytes = 200 * 1024 * 1024;
          final result = await FilePicker.platform.pickFiles(
            type: FileType.any,
            withData: false,
          );
          if (result != null && result.files.isNotEmpty) {
            final pf = result.files.first;
            final filePath = pf.path;
            Uint8List? bytes = pf.bytes;
            if (bytes == null && filePath != null) {
              final f = File(filePath);
              final len = await f.length();
              if (len > maxFileBytes) {
                emitEvent('file_picked', {'reqId': reqId, 'error': 'حجم الملف أكبر من 200 ميجا'});
                break;
              }
              bytes = await f.readAsBytes();
            }
            if (bytes == null) {
              emitEvent('file_picked', {'reqId': reqId, 'error': 'تعذّر قراءة الملف'});
            } else if (bytes.length > maxFileBytes) {
              emitEvent('file_picked', {'reqId': reqId, 'error': 'حجم الملف أكبر من 200 ميجا'});
            } else {
              final sizeStr = bytes.length >= 1024 * 1024
                  ? '${(bytes.length / (1024 * 1024)).toStringAsFixed(1)} MB'
                  : '${(bytes.length / 1024).round()} KB';
              final lowerName = pf.name.toLowerCase();
              String mime = 'application/octet-stream';
              if (lowerName.endsWith('.gif')) {
                mime = 'image/gif';
              } else if (lowerName.endsWith('.mp3')) {
                mime = 'audio/mpeg';
              } else if (lowerName.endsWith('.wav')) {
                mime = 'audio/wav';
              } else if (lowerName.endsWith('.m4a')) {
                mime = 'audio/mp4';
              } else if (lowerName.endsWith('.ogg') || lowerName.endsWith('.opus')) {
                mime = 'audio/ogg';
              } else if (lowerName.endsWith('.aac')) {
                mime = 'audio/aac';
              } else if (lowerName.endsWith('.flac')) {
                mime = 'audio/flac';
              }
              final dataUrl = 'data:$mime;base64,${base64Encode(bytes)}';
              emitEvent('file_picked', {
                'reqId': reqId,
                'name': pf.name,
                'size': sizeStr,
                'dataUrl': dataUrl,
              });
            }
          } else {
            emitEvent('file_picked', {'reqId': reqId, 'cancelled': true});
          }
        } catch (e) {
          emitEvent('file_picked', {'reqId': reqId, 'error': e.toString()});
        }
        break;

      case 'refreshIp':
        await refreshIp();
        if (_isLoggedIn && _name != null) {
          await _startServers();
        }
        emitEvent('refresh_done', {
          'reqId': reqId,
          'localIp': _localIp,
          'hasRealIp': _hasRealIp,
          'username': _username,
        });
        break;

      case 'saveProfile':
        _name = (msg['name'] ?? _name ?? '').toString().trim();
        final incomingUser = (msg['username'] ?? '').toString().trim();
        if (incomingUser.isNotEmpty) {
          _username = incomingUser;
          _customUsername = true;
          await _prefs?.setBool('custom_username', true);
          await _prefs?.setString('user_username', _username!);
        }
        if (msg.containsKey('avatar')) {
          _avatar = msg['avatar']?.toString();
          if (_avatar != null && _avatar!.isNotEmpty) {
            await _prefs?.setString('user_avatar', _avatar!);
          }
        }
        await refreshIp();
        _isLoggedIn = true;
        await _prefs?.setString('user_name', _name!);
        await _prefs?.setBool('is_logged_in', true);
        await _startServers();
        emitEvent('profile_saved', {
          'reqId': reqId,
          'name': _name,
          'username': _username,
          'avatar': _avatar,
          'localIp': _localIp,
          'hasRealIp': _hasRealIp,
        });
        break;

      case 'setLocked':
        await _prefs?.setStringList(
            'locked', (msg['list'] as List? ?? []).map((e) => '$e').toList());
        break;

      case 'setBlocked':
        await _prefs?.setStringList(
            'blocked', (msg['list'] as List? ?? []).map((e) => '$e').toList());
        break;

      case 'updateTheme':
        await _prefs?.setString('hybrid_theme', (msg['theme'] ?? 'light').toString());
        break;

      case 'saveStorage':
        for (final key in ['chats', 'messages', 'calls']) {
          final v = msg['${key}Json'];
          if (v != null) unawaited(_writeFile('$key.json', v.toString()));
        }
        break;

      case 'scanNetwork':
        unawaited(_scanSubnet(reqId));
        break;

      case 'connectToDevice':
        final ip = (msg['ip'] ?? '').toString().trim();
        final res = await _connectAndHello(ip);
        emitEvent('connect_result', {
          'reqId': reqId,
          'ip': ip,
          'success': res != null,
          'peer': res,
        });
        break;

      case 'sendMessage':
        final toIp = (msg['toIp'] ?? '').toString();
        final id = (msg['id'] ?? const Uuid().v4()).toString();
        final text = (msg['text'] ?? '').toString();
        final packet = <String, dynamic>{
          'type': 'message',
          'id': id,
          'text': text,
          'senderName': _name ?? 'مستخدم',
          'deviceId': _deviceId,
          'senderUsername': _username ?? '',
          'time': DateTime.now().toIso8601String(),
        };
        if (_isDurable(text) && !id.startsWith('call_')) {
          await _enqueue(toIp, packet);
        } else {
          final ok = await _sendReliable(toIp, packet);
          emitEvent('send_result', {'toIp': toIp, 'id': id, 'success': ok});
        }
        break;

      case 'sendCallSignal':
        final toIp = (msg['toIp'] ?? '').toString();
        final signal = '${msg['signal']}';
        if (signal != 'offer') {
          _pendingOffer = null;
          await _native('stopRing');
        }
        await _sendReliable(toIp, {
          'type': 'call_signal',
          'video': msg['video'] == true,
          'signal': msg['signal'],
          'callId': msg['callId'],
          'callerName': _name ?? 'مستخدم',
          'callerUsername': _username ?? '',
        });
        break;

      case 'startScreenShare':
        _screenTargetIp = (msg['toIp'] ?? '').toString();
        _screenCallId = (msg['callId'] ?? '').toString();
        bool started = false;
        try {
          started = await _screenChannel.invokeMethod<bool>('startShare') ?? false;
        } catch (_) {
          started = false;
        }
        _isScreenSharing = started;
        if (!started) {
          _screenTargetIp = '';
          _screenCallId = '';
        }
        emitEvent('screen_share_started', {'reqId': reqId, 'ok': started, 'callId': _screenCallId});
        break;

      case 'stopScreenShare':
        final stopIp = (msg['toIp'] ?? _screenTargetIp).toString();
        final stopCid = (msg['callId'] ?? _screenCallId).toString();
        _isScreenSharing = false;
        _screenTargetIp = '';
        _screenCallId = '';
        try { await _screenChannel.invokeMethod('stopShare'); } catch (_) {}
        if (stopIp.isNotEmpty) {
          unawaited(_sendReliable(stopIp, {'type': 'screen_stop', 'callId': stopCid}));
        }
        emitEvent('screen_stopped', {'callId': stopCid});
        break;

      case 'sendRtc':
        await _sendReliable((msg['toIp'] ?? '').toString(),
            {'type': 'rtc', 'callId': msg['callId'], 'sdp': msg['sdp']});
        break;

      case 'callConnected':
        await _native('startCall', {
          'title': (msg['name'] ?? 'W_Hamo').toString(),
          'callId': (msg['callId'] ?? '').toString(),
          'fromIp': (msg['toIp'] ?? '').toString(),
          'speaker': msg['speaker'] == true,
        });
        break;

      case 'callEnded':
        _pendingOffer = null;
        await _native('endCall');
        break;

      case 'setSpeaker':
        await _native('setSpeaker', {'on': msg['on'] == true});
        break;

      case 'sendAck':
        unawaited(_sendReliable((msg['toIp'] ?? '').toString(), {'type': 'ack', 'messageId': msg['messageId']}));
        break;

      case 'sendSeen':
        if (msg['messageIds'] is List) {
          unawaited(_sendReliable((msg['toIp'] ?? '').toString(), {'type': 'seen', 'messageIds': msg['messageIds']}));
        }
        break;

      case 'sendTyping':
        _sendNow((msg['toIp'] ?? '').toString(),
            {'type': 'typing', 'isTyping': msg['isTyping'] == true});
        break;

      case 'saveFile':
        var ok = false;
        try {
          final url = (msg['dataUrl'] ?? '').toString();
          await Permission.storage.request(); // only matters below Android 10
          ok = await const MethodChannel('whamo/save').invokeMethod<bool>('save', {
                'name': (msg['name'] ?? 'whamo_file').toString(),
                'bytes': base64Decode(url.substring(url.indexOf(',') + 1)),
              }) ??
              false;
        } catch (_) {}
        emitEvent('file_saved', {'ok': ok});
        break;

      case 'copyText':
        await Clipboard.setData(ClipboardData(text: (msg['text'] ?? '').toString()));
        break;

      case 'vibrate':
        await HapticFeedback.lightImpact();
        break;
    }
  }

  void dispose() {
    stopServers();
  }
}
