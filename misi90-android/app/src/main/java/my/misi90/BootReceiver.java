package my.misi90;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Alarms are cleared by a restart or a clock change: set them again. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
        Store.channels(c);
        Reminders.scheduleAll(c);
        StatusService.refresh(c);
    }
}
