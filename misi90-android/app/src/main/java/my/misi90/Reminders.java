package my.misi90;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;
import java.util.HashSet;
import java.util.Set;

/** Schedules each reminder at its next time with AlarmManager. */
final class Reminders {
    private Reminders() {}

    static PendingIntent pi(Context c, String id, int nag, boolean create) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction("misi90.REM." + id + "#" + (nag > 0 ? "nag" : "base"));
        i.putExtra("id", id).putExtra("nag", nag);
        int flags = PendingIntent.FLAG_IMMUTABLE | (create ? PendingIntent.FLAG_UPDATE_CURRENT : PendingIntent.FLAG_NO_CREATE);
        return PendingIntent.getBroadcast(c, (id + (nag > 0 ? "#nag" : "")).hashCode(), i, flags);
    }

    static void setAt(Context c, long when, PendingIntent p) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        if (am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, p);
        else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, p);
    }

    /** Next time from now at HH:MM on one of the given days (0 = Sunday). */
    static long next(String t, JSONArray days) {
        int m = Store.toMin(t);
        Calendar c = Calendar.getInstance();
        long now = c.getTimeInMillis();
        c.set(Calendar.HOUR_OF_DAY, m / 60);
        c.set(Calendar.MINUTE, m % 60);
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        for (int k = 0; k < 8; k++) {
            int dow = c.get(Calendar.DAY_OF_WEEK) - 1;
            boolean ok = days == null || days.length() == 0;
            if (!ok) for (int i = 0; i < days.length(); i++) if (days.optInt(i, -1) == dow) ok = true;
            if (ok && c.getTimeInMillis() > now + 1000) return c.getTimeInMillis();
            c.add(Calendar.DAY_OF_MONTH, 1);
        }
        return -1;
    }

    static void scheduleAll(Context c) {
        JSONArray rems = Store.state(c).optJSONArray("rems");
        SharedPreferences p = Store.prefs(c);
        Set<String> now = new HashSet<>();
        if (rems != null) {
            for (int i = 0; i < rems.length(); i++) {
                JSONObject r = rems.optJSONObject(i);
                if (r == null) continue;
                String id = r.optString("id");
                long when = next(r.optString("t", "08:00"), r.optJSONArray("days"));
                if (id.isEmpty() || when < 0) continue;
                now.add(id);
                setAt(c, when, pi(c, id, 0, true));
            }
        }
        // Cancel reminders that were removed in the app (e.g. a deleted medicine).
        for (String old : p.getStringSet("ids", new HashSet<>())) {
            if (now.contains(old)) continue;
            AlarmManager am = c.getSystemService(AlarmManager.class);
            for (int nag = 0; nag <= 1; nag++) {
                PendingIntent x = pi(c, old, nag, false);
                if (x != null) am.cancel(x);
            }
        }
        p.edit().putStringSet("ids", now).apply();
    }

    static void cancelNag(Context c, String id) {
        PendingIntent x = pi(c, id, 1, false);
        if (x != null) c.getSystemService(AlarmManager.class).cancel(x);
    }
}
