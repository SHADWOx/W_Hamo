package com.whamo.w_hamo

import android.Manifest
import android.app.Activity
import android.graphics.Bitmap
import android.graphics.PixelFormat
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.media.ImageReader
import android.media.projection.MediaProjection
import android.media.projection.MediaProjectionManager
import android.os.Handler
import android.os.HandlerThread
import android.util.DisplayMetrics
import java.io.ByteArrayOutputStream
import android.util.Base64
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.PowerManager
import android.provider.MediaStore
import android.provider.Settings
import android.webkit.MimeTypeMap
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import java.io.File

class MainActivity : FlutterActivity() {
    companion object {
        private const val REQ_NOTIF = 4001
        private const val REQ_SCREEN_CAPTURE = 4002
    }

    private var screenChannel: MethodChannel? = null
    private var mediaProjection: MediaProjection? = null
    private var virtualDisplay: VirtualDisplay? = null
    private var imageReader: ImageReader? = null
    private var captureThread: HandlerThread? = null
    private var captureHandler: Handler? = null
    private var isScreenSharing = false
    private var lastFrameSentAt = 0L
    private var pendingScreenResult: MethodChannel.Result? = null

    override fun provideFlutterEngine(context: Context): FlutterEngine = WHamoEngine.ensure(context)

    // المحرك يبقى حياً بعد إغلاق الشاشة لاستقبال الرسائل والمكالمات
    override fun shouldDestroyEngineWithHost(): Boolean = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        startBgServiceSafely()
        ensureStartupPermissions()
        handleCallIntent(intent)
    }

    override fun onResume() {
        super.onResume()
        // Keep prompting for essential always-on permissions until granted (camera/mic stay on-demand)
        ensureStartupPermissions()
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleCallIntent(intent)
    }

    private fun handleCallIntent(intent: Intent?) {
        if (intent == null) return
        val act = intent.getStringExtra("callAction")
        if (act.isNullOrEmpty()) return
        intent.removeExtra("callAction")
        WHamoNative.stopRing(applicationContext)
        WHamoNative.deliverCallAction(
            act, intent.getStringExtra("callId") ?: "", intent.getStringExtra("fromIp") ?: "")
    }

    private fun startBgServiceSafely() {
        try {
            val svc = Intent(this, WHamoBgService::class.java)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                startForegroundService(svc)
            } else {
                startService(svc)
            }
        } catch (_: Exception) {}
    }

    private fun ensureStartupPermissions() {
        // 1. Android 13+ POST_NOTIFICATIONS
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) {
                ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.POST_NOTIFICATIONS), REQ_NOTIF)
                return
            }
        }
        // 2. Always-on background battery optimization exemption
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            try {
                val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager
                if (pm != null && !pm.isIgnoringBatteryOptimizations(packageName)) {
                    val i = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS).apply {
                        data = Uri.parse("package:$packageName")
                    }
                    startActivity(i)
                }
            } catch (_: Exception) {}
        }
    }

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)

        // Existing file save channel
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "whamo/save").setMethodCallHandler { call, result ->
            try {
                val name = File(call.argument<String>("name")!!).name
                val bytes = call.argument<ByteArray>("bytes")!!
                if (Build.VERSION.SDK_INT >= 29) {
                    val mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(name.substringAfterLast('.', "").lowercase())
                        ?: "application/octet-stream"
                    val values = ContentValues().apply {
                        put(MediaStore.Downloads.DISPLAY_NAME, name)
                        put(MediaStore.Downloads.MIME_TYPE, mime)
                        put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/W_Hamo")
                    }
                    val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)!!
                    contentResolver.openOutputStream(uri)!!.use { it.write(bytes) }
                } else {
                    val dir = File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "W_Hamo")
                    dir.mkdirs()
                    File(dir, System.currentTimeMillis().toString() + "_" + name).writeBytes(bytes)
                }
                result.success(true)
            } catch (e: Exception) {
                result.success(false)
            }
        }

        // Native Android MediaProjection Screen Sharing channel
        val sc = MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "whamo/screen")
        screenChannel = sc
        sc.setMethodCallHandler { call, result ->
            when (call.method) {
                "startShare" -> {
                    if (isScreenSharing) {
                        result.success(true)
                        return@setMethodCallHandler
                    }
                    try {
                        val mpm = getSystemService(Context.MEDIA_PROJECTION_SERVICE) as MediaProjectionManager
                        pendingScreenResult?.success(false)
                        pendingScreenResult = result
                        startActivityForResult(mpm.createScreenCaptureIntent(), REQ_SCREEN_CAPTURE)
                    } catch (e: Exception) {
                        pendingScreenResult = null
                        result.success(false)
                    }
                }
                "stopShare" -> {
                    stopScreenCapture(notifyDart = false)
                    result.success(true)
                }
                else -> result.notImplemented()
            }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == REQ_SCREEN_CAPTURE) {
            val cb = pendingScreenResult
            pendingScreenResult = null
            if (resultCode == Activity.RESULT_OK && data != null) {
                beginScreenCapture(resultCode, data, cb)
            } else {
                cb?.success(false)
            }
        }
    }

    private fun beginScreenCapture(resultCode: Int, data: Intent, resultCb: MethodChannel.Result?) {
        var replied = false
        val reply: (Boolean) -> Unit = { ok ->
            if (!replied) {
                replied = true
                runOnUiThread {
                    try { resultCb?.success(ok) } catch (_: Throwable) {}
                }
            }
        }
        val startProjectionNow: () -> Unit = {
            if (isFinishing || isDestroyed) {
                reply(false)
            } else {
                val ok = startMediaProjectionInternal(resultCode, data)
                reply(ok)
            }
        }
        try {
            if (WHamoScreenShareService.isForegroundActive) {
                startProjectionNow()
                return
            }
            WHamoScreenShareService.onReady = {
                runOnUiThread { startProjectionNow() }
            }
            val svcIntent = Intent(this, WHamoScreenShareService::class.java)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                startForegroundService(svcIntent)
            } else {
                startService(svcIntent)
            }
            // Safety fallback so Dart call never hangs if service fails to signal
            android.os.Handler(mainLooper).postDelayed({
                if (!replied) {
                    WHamoScreenShareService.onReady = null
                    stopScreenCapture(notifyDart = false)
                    reply(false)
                }
            }, 3500L)
        } catch (_: Throwable) {
            WHamoScreenShareService.onReady = null
            stopScreenCapture(notifyDart = false)
            reply(false)
        }
    }

    private fun startMediaProjectionInternal(resultCode: Int, data: Intent): Boolean {
        return try {
            val mpm = getSystemService(Context.MEDIA_PROJECTION_SERVICE) as MediaProjectionManager
            val mp = mpm.getMediaProjection(resultCode, data) ?: return false
            mediaProjection = mp

            val ht = HandlerThread("WHamoScreenCap").apply { start() }
            captureThread = ht
            val handler = Handler(ht.looper)
            captureHandler = handler

            mp.registerCallback(object : MediaProjection.Callback() {
                override fun onStop() {
                    runOnUiThread { stopScreenCapture(notifyDart = true) }
                }
            }, handler)

            val dm = DisplayMetrics()
            @Suppress("DEPRECATION")
            windowManager.defaultDisplay.getRealMetrics(dm)
            val srcW = dm.widthPixels.coerceAtLeast(360)
            val srcH = dm.heightPixels.coerceAtLeast(640)
            val capW = 540
            val capH = ((srcH.toFloat() / srcW.toFloat()) * capW).toInt().coerceIn(480, 1280)
            val density = dm.densityDpi

            val reader = ImageReader.newInstance(capW, capH, PixelFormat.RGBA_8888, 2)
            imageReader = reader
            isScreenSharing = true
            lastFrameSentAt = 0L

            reader.setOnImageAvailableListener({ r ->
                if (!isScreenSharing) return@setOnImageAvailableListener
                val now = System.currentTimeMillis()
                val img = try { r.acquireLatestImage() } catch (_: Exception) { null } ?: return@setOnImageAvailableListener
                try {
                    if (now - lastFrameSentAt < 90L) return@setOnImageAvailableListener // ~11 FPS smooth cap
                    lastFrameSentAt = now
                    val plane = img.planes[0]
                    val buffer = plane.buffer
                    val pixelStride = plane.pixelStride
                    val rowStride = plane.rowStride
                    val rowPadding = rowStride - pixelStride * capW
                    val paddedW = capW + rowPadding / pixelStride
                    val rawBmp = Bitmap.createBitmap(paddedW, capH, Bitmap.Config.ARGB_8888)
                    rawBmp.copyPixelsFromBuffer(buffer)
                    val bmp = if (paddedW != capW) {
                        val cropped = Bitmap.createBitmap(rawBmp, 0, 0, capW, capH)
                        rawBmp.recycle()
                        cropped
                    } else rawBmp
                    val baos = ByteArrayOutputStream()
                    bmp.compress(Bitmap.CompressFormat.JPEG, 55, baos)
                    bmp.recycle()
                    val b64 = Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP)
                    val dataUrl = "data:image/jpeg;base64,$b64"
                    runOnUiThread {
                        if (isScreenSharing) {
                            try { screenChannel?.invokeMethod("onFrame", dataUrl) } catch (_: Exception) {}
                        }
                    }
                } catch (_: Exception) {
                } finally {
                    try { img.close() } catch (_: Exception) {}
                }
            }, handler)

            virtualDisplay = mp.createVirtualDisplay(
                "WHamoScreen",
                capW,
                capH,
                density,
                DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR,
                reader.surface,
                null,
                handler
            )
            true
        } catch (_: Throwable) {
            stopScreenCapture(notifyDart = false)
            false
        }
    }

    private fun stopScreenCapture(notifyDart: Boolean) {
        WHamoScreenShareService.onReady = null
        val wasSharing = isScreenSharing
        isScreenSharing = false
        try { virtualDisplay?.release() } catch (_: Exception) {}
        virtualDisplay = null
        try { imageReader?.setOnImageAvailableListener(null, null) } catch (_: Exception) {}
        try { imageReader?.close() } catch (_: Exception) {}
        imageReader = null
        try { mediaProjection?.stop() } catch (_: Exception) {}
        mediaProjection = null
        try { captureThread?.quitSafely() } catch (_: Exception) {}
        captureThread = null
        captureHandler = null
        try { stopService(Intent(this, WHamoScreenShareService::class.java)) } catch (_: Exception) {}
        if (notifyDart && wasSharing) {
            try { screenChannel?.invokeMethod("onStopped", null) } catch (_: Exception) {}
        }
    }

    override fun onDestroy() {
        stopScreenCapture(notifyDart = false)
        super.onDestroy()
    }
}
