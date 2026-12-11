package my.misi90;

import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Buttons on a reminder: "Dah ambil" / "Saya pergi!" and "10 minit lagi". */
public class ActionReceiver extends BroadcastReceiver {
    static final String DONE = "misi90.DONE";
    static final String SNOOZE = "misi90.SNOOZE";

    @Override
    public void onReceive(Context c, Intent in) {
        String id = in.getStringExtra("id");
        String what = in.getStringExtra("what");
        if (id == null || what == null) return;
        c.getSystemService(NotificationManager.class).cancel(id.hashCode());
        Reminders.cancelNag(c, id);
        if (DONE.equals(what)) {
            Store.addAction(c, id);
        } else if (SNOOZE.equals(what)) {
            // One more reminder in 10 minutes; nag count stays so it keeps going after that.
            Reminders.setAt(c, System.currentTimeMillis() + 10 * 60_000L, Reminders.pi(c, id, 1, true));
        }
        StatusService.refresh(c);
    }
}
