package com.whamo.w_hamo

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder

/**
 * Dedicated foreground service used ONLY while the user is actively sharing
 * their screen during a call (required on Android 14+ for MediaProjection).
 * Stops immediately as soon as screen sharing ends.
 */
class WHamoScreenShareService : Service() {
    companion object {
        const val CHANNEL_ID = "whamo_screen_share"
        const val NOTIF_ID = 2009
        @Volatile
        var isForegroundActive: Boolean = false
        @Volatile
        var onReady: (() -> Unit)? = null
    }

    override fun onCreate() {
        super.onCreate()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val nm = getSystemService(NotificationManager::class.java)
            nm?.createNotificationChannel(
                NotificationChannel(
                    CHANNEL_ID,
                    "مشاركة الشاشة",
                    NotificationManager.IMPORTANCE_LOW
                ).apply {
                    description = "تظهر فقط أثناء مشاركة الشاشة في المكالمة"
                    setShowBadge(false)
                }
            )
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            Notification.Builder(this, CHANNEL_ID)
        } else {
            @Suppress("DEPRECATION")
            Notification.Builder(this)
        }
        val notif = builder
            .setContentTitle("جاري مشاركة الشاشة")
            .setContentText("تتم مشاركة شاشتك داخل المكالمة الآن")
            .setSmallIcon(R.mipmap.ic_launcher)
            .setOngoing(true)
            .build()

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(NOTIF_ID, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION)
            } else {
                startForeground(NOTIF_ID, notif)
            }
            isForegroundActive = true
            val cb = onReady
            onReady = null
            cb?.invoke()
        } catch (_: Throwable) {
            isForegroundActive = false
            onReady = null
            stopSelf()
        }
        return START_NOT_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onDestroy() {
        isForegroundActive = false
        onReady = null
        try { stopForeground(true) } catch (_: Throwable) {}
        super.onDestroy()
    }
}
