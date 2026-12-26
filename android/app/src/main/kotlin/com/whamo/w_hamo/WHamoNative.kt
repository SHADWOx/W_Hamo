package com.whamo.w_hamo

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Person
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.Rect
import android.graphics.drawable.Icon
import android.media.AudioAttributes
import android.media.AudioDeviceInfo
import android.media.AudioManager
import android.media.MediaPlayer
import android.media.RingtoneManager
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.VibrationEffect
import android.os.Vibrator
import android.util.Base64
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel

/** الإشعارات ورنة الهاتف والصوت: تعمل حتى والشاشة مغلقة. */
object WHamoNative {
    const val MSG_CHANNEL_ID = "whamo_messages"
    const val STORY_CHANNEL_ID = "whamo_stories"
    // قناة صامتة: الرنين يشغله التطبيق بنغمة الهاتف نفسها
    const val CALL_CHANNEL_ID = "whamo_calls_ring"
    const val ONGOING_CHANNEL_ID = "whamo_calls_ongoing"
    const val CALL_NOTIF_ID = 2001
    const val ONGOING_NOTIF_ID = 2002

    private var channel: MethodChannel? = null
    private var pendingAction: Map<String, String>? = null
    private var ringer: MediaPlayer? = null
    private val main = Handler(Looper.getMainLooper())
    private var ringTimeout: Runnable? = null

    fun register(app: Context, engine: FlutterEngine) {
        createChannels(app)
        val ch = MethodChannel(engine.dartExecutor.binaryMessenger, "whamo/notify")
        channel = ch
        ch.setMethodCallHandler { call, result ->
            try {
                when (call.method) {
                    "showNotification" -> show(
                        app,
                        call.argument<String>("kind") ?: "message",
                        call.argument<String>("title") ?: "W_Hamo",
                        call.argument<String>("body") ?: "",
                        call.argument<String>("fromIp") ?: "",
                        call.argument<String>("callId") ?: "",
                        call.argument<String>("avatarBase64") ?: ""
                    )
                    "stopRing" -> stopRing(app)
                    "startCall" -> startCall(
                        app,
                        call.argument<String>("title") ?: "W_Hamo",
                        call.argument<String>("callId") ?: "",
                        call.argument<String>("fromIp") ?: "",
                        call.argument<Boolean>("speaker") == true
                    )
                    "endCall" -> endCall(app)
                    "setSpeaker" -> setSpeaker(app, call.argument<Boolean>("on") == true)
                    "takeCallAction" -> {
                        result.success(pendingAction)
                        pendingAction = null
                        return@setMethodCallHandler
                    }
                    else -> {
                        result.notImplemented()
                        return@setMethodCallHandler
                    }
                }
                result.success(true)
            } catch (e: Exception) {
                result.success(false)
            }
        }
    }

    fun deliverCallAction(action: String, callId: String, fromIp: String) {
        val payload = mapOf("action" to action, "callId" to callId, "fromIp" to fromIp)
        pendingAction = payload
        channel?.invokeMethod("callAction", payload, object : MethodChannel.Result {
            override fun success(result: Any?) { if (result == true) pendingAction = null }
            override fun error(code: String, message: String?, details: Any?) {}
            override fun notImplemented() {}
        })
    }

    private fun manager(ctx: Context) =
        ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

    fun piFlags(): Int = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    } else {
        PendingIntent.FLAG_UPDATE_CURRENT
    }

    fun createChannels(ctx: Context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val nm = manager(ctx)
        nm.deleteNotificationChannel("whamo_calls")
        nm.createNotificationChannel(
            NotificationChannel(MSG_CHANNEL_ID, "الرسائل", NotificationManager.IMPORTANCE_HIGH).apply {
                enableVibration(true)
            })
        nm.createNotificationChannel(
            NotificationChannel(STORY_CHANNEL_ID, "الحالات", NotificationManager.IMPORTANCE_DEFAULT))
        nm.createNotificationChannel(
            NotificationChannel(CALL_CHANNEL_ID, "المكالمات الواردة", NotificationManager.IMPORTANCE_HIGH).apply {
                setSound(null, null)
                enableVibration(false)
            })
        nm.createNotificationChannel(
            NotificationChannel(ONGOING_CHANNEL_ID, "المكالمة الجارية", NotificationManager.IMPORTANCE_LOW))
    }

    fun builder(ctx: Context, channelId: String): Notification.Builder =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            Notification.Builder(ctx, channelId)
        } else {
            @Suppress("DEPRECATION")
            Notification.Builder(ctx)
        }

    fun openApp(ctx: Context, requestCode: Int, extras: Map<String, String> = emptyMap()): PendingIntent {
        val i = Intent(ctx, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP or
                Intent.FLAG_ACTIVITY_CLEAR_TOP
            extras.forEach { (k, v) -> putExtra(k, v) }
        }
        return PendingIntent.getActivity(ctx, requestCode, i, piFlags())
    }

    fun action(ctx: Context, requestCode: Int, name: String, callId: String, fromIp: String): PendingIntent {
        val i = Intent(ctx, WHamoActionReceiver::class.java).apply {
            this.action = name
            putExtra("callId", callId)
            putExtra("fromIp", fromIp)
        }
        return PendingIntent.getBroadcast(ctx, requestCode, i, piFlags())
    }

    private fun show(
        ctx: Context, kind: String, title: String, body: String,
        fromIp: String, callId: String, avatar: String
    ) {
        val channelId = when (kind) {
            "call" -> CALL_CHANNEL_ID
            "story" -> STORY_CHANNEL_ID
            else -> MSG_CHANNEL_ID
        }
        val bmp = decodeCircularAvatar(avatar)
        val pendingOpen = openApp(ctx, 10)
        val b = builder(ctx, channelId)
            .setContentTitle(title)
            .setContentText(body)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentIntent(pendingOpen)
            .setAutoCancel(kind != "call")
        if (bmp != null) b.setLargeIcon(bmp)

        if (kind != "call") {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
                @Suppress("DEPRECATION")
                b.setDefaults(Notification.DEFAULT_ALL)
            }
            val base = if (kind == "story") 3001 else 4001
            manager(ctx).notify(base + (fromIp.hashCode() and 0xFF), b.build())
            return
        }

        // زر الرد يفتح الشاشة مباشرة (أندرويد 12+ يمنع فتحها من Receiver)
        val answer = openApp(ctx, 101, mapOf("callAction" to "answer", "callId" to callId, "fromIp" to fromIp))
        val decline = action(ctx, 102, WHamoActionReceiver.DECLINE, callId, fromIp)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val person = Person.Builder().setName(title).setImportant(true)
            if (bmp != null) person.setIcon(Icon.createWithBitmap(bmp))
            b.setStyle(Notification.CallStyle.forIncomingCall(person.build(), decline, answer))
        } else {
            b.addAction(Notification.Action.Builder(null, "الرد", answer).build())
            b.addAction(Notification.Action.Builder(null, "رفض", decline).build())
        }
        b.setCategory(Notification.CATEGORY_CALL)
            .setOngoing(true)
            .setFullScreenIntent(pendingOpen, true)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) b.setTimeoutAfter(45000)
        manager(ctx).notify(CALL_NOTIF_ID, b.build())
        startRing(ctx)
    }

    private fun startRing(ctx: Context) {
        stopRing(ctx, cancelNotification = false)
        val audio = ctx.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        // نحترم وضع الصامت والاهتزاز في الهاتف
        if (audio.ringerMode == AudioManager.RINGER_MODE_NORMAL) {
            try {
                val uri = RingtoneManager.getActualDefaultRingtoneUri(ctx, RingtoneManager.TYPE_RINGTONE)
                    ?: RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE)
                ringer = MediaPlayer().apply {
                    setAudioAttributes(
                        AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                            .build())
                    setDataSource(ctx, uri)
                    isLooping = true
                    prepare()
                    start()
                }
            } catch (_: Exception) {
                ringer = null
            }
        }
        if (audio.ringerMode != AudioManager.RINGER_MODE_SILENT) {
            val v = ctx.getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
            val pattern = longArrayOf(0, 800, 800)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                v?.vibrate(VibrationEffect.createWaveform(pattern, 0))
            } else {
                @Suppress("DEPRECATION")
                v?.vibrate(pattern, 0)
            }
        }
        val timeout = Runnable { stopRing(ctx) }
        ringTimeout = timeout
        main.postDelayed(timeout, 45000)
    }

    fun stopRing(ctx: Context, cancelNotification: Boolean = true) {
        ringTimeout?.let { main.removeCallbacks(it) }
        ringTimeout = null
        try { ringer?.stop() } catch (_: Exception) {}
        try { ringer?.release() } catch (_: Exception) {}
        ringer = null
        (ctx.getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator)?.cancel()
        if (cancelNotification) manager(ctx).cancel(CALL_NOTIF_ID)
    }

    private fun startCall(ctx: Context, title: String, callId: String, fromIp: String, speaker: Boolean) {
        stopRing(ctx)
        val audio = ctx.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        audio.mode = AudioManager.MODE_IN_COMMUNICATION
        setSpeaker(ctx, speaker)
        val i = Intent(ctx, WHamoCallService::class.java).apply {
            putExtra("title", title)
            putExtra("callId", callId)
            putExtra("fromIp", fromIp)
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) ctx.startForegroundService(i)
        else ctx.startService(i)
    }

    private fun endCall(ctx: Context) {
        stopRing(ctx)
        ctx.stopService(Intent(ctx, WHamoCallService::class.java))
        manager(ctx).cancel(ONGOING_NOTIF_ID)
        val audio = ctx.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) audio.clearCommunicationDevice()
        @Suppress("DEPRECATION")
        audio.isSpeakerphoneOn = false
        audio.mode = AudioManager.MODE_NORMAL
    }

    private fun setSpeaker(ctx: Context, on: Boolean) {
        val audio = ctx.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val devices = audio.availableCommunicationDevices
            val external = devices.firstOrNull {
                it.type == AudioDeviceInfo.TYPE_BLUETOOTH_SCO ||
                    it.type == AudioDeviceInfo.TYPE_WIRED_HEADSET ||
                    it.type == AudioDeviceInfo.TYPE_WIRED_HEADPHONES ||
                    it.type == AudioDeviceInfo.TYPE_USB_HEADSET
            }
            val wanted = if (on) {
                devices.firstOrNull { it.type == AudioDeviceInfo.TYPE_BUILTIN_SPEAKER }
            } else {
                external ?: devices.firstOrNull { it.type == AudioDeviceInfo.TYPE_BUILTIN_EARPIECE }
            }
            if (wanted != null) audio.setCommunicationDevice(wanted)
        } else {
            @Suppress("DEPRECATION")
            audio.isSpeakerphoneOn = on
        }
    }

    private fun decodeCircularAvatar(raw: String): Bitmap? {
        if (raw.isBlank()) return null
        return try {
            val pure = if (raw.contains(",")) raw.substringAfter(",") else raw
            val bytes = Base64.decode(pure, Base64.DEFAULT)
            val src = BitmapFactory.decodeByteArray(bytes, 0, bytes.size) ?: return null
            val size = 192
            val out = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888)
            val canvas = Canvas(out)
            val paint = Paint(Paint.ANTI_ALIAS_FLAG)
            canvas.drawCircle(size / 2f, size / 2f, size / 2f, paint)
            paint.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN)
            val sq = minOf(src.width, src.height)
            val left = (src.width - sq) / 2
            val top = (src.height - sq) / 2
            canvas.drawBitmap(src, Rect(left, top, left + sq, top + sq), Rect(0, 0, size, size), paint)
            out
        } catch (_: Exception) {
            null
        }
    }

}
