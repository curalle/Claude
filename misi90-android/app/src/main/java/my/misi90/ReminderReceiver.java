package my.misi90;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import org.json.JSONObject;

/** Fires at a reminder's time: shows it, and nags again until it is ticked off. */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
        String id = in.getStringExtra("id");
        int nag = in.getIntExtra("nag", 0);
        if (id == null) return;
        Store.channels(c);
        if (nag == 0) Reminders.scheduleAll(c); // set tomorrow's (or next week's) time
        JSONObject r = Store.findRem(c, id);
        if (r == null || Store.isDone(c, id)) return;
        show(c, id, r, nag);
        int max = r.optInt("nag", 0);
        if (nag < max) {
            long gap = "gym".equals(r.optString("kind")) ? 20 : 15;
            Reminders.setAt(c, System.currentTimeMillis() + gap * 60_000L, Reminders.pi(c, id, nag + 1, true));
        }
        StatusService.refresh(c);
    }

    static void show(Context c, String id, JSONObject r, int nag) {
        String kind = r.optString("kind");
        String title = r.optString("title", "Misi 90");
        if (nag > 0) title = "Peringatan lagi: " + title;
        String body = r.optString("body", "");
        Intent open = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if ("gym".equals(kind)) open.putExtra("tab", "gym");
        PendingIntent content = PendingIntent.getActivity(c, id.hashCode(), open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = new Notification.Builder(c, Store.CH_REMIND)
                .setSmallIcon(R.drawable.ic_stat)
                .setColor(0xFF6D1A36)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new Notification.BigTextStyle().bigText(body))
                .setCategory("med".equals(kind) || "gym".equals(kind) ? Notification.CATEGORY_REMINDER : Notification.CATEGORY_EVENT)
                .setContentIntent(content)
                .setAutoCancel(true);
        if ("med".equals(kind)) b.addAction(action(c, id, ActionReceiver.DONE, "Dah ambil"));
        if ("gym".equals(kind)) b.addAction(action(c, id, ActionReceiver.DONE, "Saya pergi!"));
        if ("med".equals(kind) || "gym".equals(kind)) b.addAction(action(c, id, ActionReceiver.SNOOZE, "10 minit lagi"));
        c.getSystemService(NotificationManager.class).notify(id.hashCode(), b.build());
    }

    static Notification.Action action(Context c, String id, String what, String label) {
        Intent i = new Intent(c, ActionReceiver.class).setAction(what + ":" + id).putExtra("id", id).putExtra("what", what);
        PendingIntent p = PendingIntent.getBroadcast(c, (what + id).hashCode(), i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(null, label, p).build();
    }
}
