import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
import 'services/p2p_bridge.dart';

/// الشبكة والواجهة تعيشان خارج شاشة التطبيق، فتستمران بعد إغلاقها.
class WHamoRuntime {
  WHamoRuntime._() {
    bridge = P2PBridge(
      emitEvent: (String event, Map<String, dynamic> payload) {
        if (!_ready) return;
        final encoded = jsonEncode({'event': event, 'data': payload});
        final js = 'window.WHamoBridge && window.WHamoBridge.onEvent($encoded);';
        controller.runJavaScript(js).catchError((_) {});
      },
    );

    controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFFFFFFFF))
      ..addJavaScriptChannel(
        'WHamoNative',
        onMessageReceived: (JavaScriptMessage message) {
          bridge.handleJsCall(message.message);
        },
      )
      ..setNavigationDelegate(
        NavigationDelegate(
          onPageFinished: (_) {
            _ready = true;
            bridge.handleJsCall(jsonEncode({'action': 'init', 'reqId': 'boot'}));
          },
        ),
      );

    // Enable native Android WebView mic & camera permission granting
    if (controller.platform is AndroidWebViewController) {
      final androidCtrl = controller.platform as AndroidWebViewController;
      androidCtrl.setMediaPlaybackRequiresUserGesture(false);
      androidCtrl.setOnPlatformPermissionRequest(
        (PlatformWebViewPermissionRequest request) {
          request.grant();
        },
      );
    }
    _start();
  }

  static final WHamoRuntime instance = WHamoRuntime._();

  late final WebViewController controller;
  late final P2PBridge bridge;
  bool _ready = false;

  Future<void> _start() async {
    await bridge.init();
    await controller.loadFlutterAsset('assets/www/index.html');
  }
}

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  WHamoRuntime.instance;

  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.dark,
    ),
  );

  runApp(const WHamoHybridApp());
}

class WHamoHybridApp extends StatelessWidget {
  const WHamoHybridApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      title: 'W_Hamo',
      debugShowCheckedModeBanner: false,
      home: WHamoWebShell(),
    );
  }
}

class WHamoWebShell extends StatefulWidget {
  const WHamoWebShell({super.key});

  @override
  State<WHamoWebShell> createState() => _WHamoWebShellState();
}

class _WHamoWebShellState extends State<WHamoWebShell> with WidgetsBindingObserver {
  final WHamoRuntime _rt = WHamoRuntime.instance;
  bool _detached = false;
  int _viewGeneration = 0;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _rt.bridge.setForeground(
        WidgetsBinding.instance.lifecycleState == AppLifecycleState.resumed);
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    final isResumed = state == AppLifecycleState.resumed;
    _rt.bridge.setForeground(isResumed);
    if (state == AppLifecycleState.detached) _detached = true;
    if (isResumed) {
      // بعد إعادة فتح الشاشة نعيد ربط الـ WebView حتى لا تظهر صفحة بيضاء
      if (_detached) {
        _detached = false;
        setState(() => _viewGeneration++);
      }
      _rt.bridge.onAppResumed();
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return WillPopScope(
      onWillPop: () async {
        try {
          final res = await _rt.controller.runJavaScriptReturningResult(
            'window.WHamoBridge ? window.WHamoBridge.handleBack() : false',
          );
          if (res.toString() == 'true') return false;
        } catch (_) {}
        return true;
      },
      child: Scaffold(
        backgroundColor: Colors.white,
        body: SafeArea(
          child: WebViewWidget(
            key: ValueKey(_viewGeneration),
            controller: _rt.controller,
          ),
        ),
      ),
    );
  }
}
