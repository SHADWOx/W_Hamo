package com.whamo.w_hamo

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

/** أزرار «رفض» و«إنهاء» في إشعار المكالمة. */
class WHamoActionReceiver : BroadcastReceiver() {
    companion object {
        const val DECLINE = "com.whamo.w_hamo.ACTION_DECLINE_CALL"
        const val END = "com.whamo.w_hamo.ACTION_END_CALL"
    }

    override fun onReceive(context: Context, intent: Intent) {
        val name = when (intent.action) {
            DECLINE -> "decline"
            END -> "end"
            else -> return
        }
        WHamoNative.stopRing(context)
        if (name == "end") context.stopService(Intent(context, WHamoCallService::class.java))
        WHamoNative.deliverCallAction(
            name, intent.getStringExtra("callId") ?: "", intent.getStringExtra("fromIp") ?: "")
    }
}
