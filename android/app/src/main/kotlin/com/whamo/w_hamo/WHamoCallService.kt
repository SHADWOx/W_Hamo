package com.whamo.w_hamo

import android.app.Notification
import android.app.NotificationManager
import android.app.Person
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder

/** إشعار المكالمة الجارية (عداد الوقت + إنهاء) ويبقي الميكروفون يعمل خارج التطبيق. */
class WHamoCallService : Service() {
    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent == null) {
            stopSelf()
            return START_NOT_STICKY
        }
        val title = intent.getStringExtra("title") ?: "W_Hamo"
        val callId = intent.getStringExtra("callId") ?: ""
        val fromIp = intent.getStringExtra("fromIp") ?: ""
        val end = WHamoNative.action(this, 103, WHamoActionReceiver.END, callId, fromIp)
        val b = WHamoNative.builder(this, WHamoNative.ONGOING_CHANNEL_ID)
            .setContentTitle(title)
            .setContentText("مكالمة جارية")
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentIntent(WHamoNative.openApp(this, 11))
            .setCategory(Notification.CATEGORY_CALL)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setWhen(System.currentTimeMillis())
            .setShowWhen(true)
            .setUsesChronometer(true)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val person = Person.Builder().setName(title).setImportant(true).build()
            b.setStyle(Notification.CallStyle.forOngoingCall(person, end))
        } else {
            b.addAction(Notification.Action.Builder(null, "إنهاء", end).build())
        }
        val n = b.build()
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                startForeground(WHamoNative.ONGOING_NOTIF_ID, n,
                    ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE)
            } else {
                startForeground(WHamoNative.ONGOING_NOTIF_ID, n)
            }
        } catch (_: Exception) {
            stopSelf()
        }
        return START_NOT_STICKY
    }

    override fun onDestroy() {
        (getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager)?.cancel(WHamoNative.ONGOING_NOTIF_ID)
        super.onDestroy()
    }
}
