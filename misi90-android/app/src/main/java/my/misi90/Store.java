package my.misi90;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.RingtoneManager;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;
import java.util.Locale;

/** Shared state between the page, the alarms and the status notification. */
final class Store {
    static final String CH_REMIND = "remind";
    static final String CH_STATUS = "status";

    private Store() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("misi90", Context.MODE_PRIVATE);
    }

    static String today() {
        Calendar c = Calendar.getInstance();
        return String.format(Locale.US, "%04d-%02d-%02d", c.get(Calendar.YEAR), c.get(Calendar.MONTH) + 1, c.get(Calendar.DAY_OF_MONTH));
    }

    static int toMin(String t) {
        try {
            String[] p = t.split(":");
            return Integer.parseInt(p[0].trim()) * 60 + Integer.parseInt(p[1].trim());
        } catch (Exception e) {
            return 0;
        }
    }

    static String dur(int m) {
        m = Math.max(0, m);
        return (m / 60) + "j " + String.format(Locale.US, "%02d", m % 60) + "m";
    }

    /** The last state the page sent, or an empty object. */
    static JSONObject state(Context c) {
        try {
            return new JSONObject(prefs(c).getString("state", "{}"));
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    static JSONObject findRem(Context c, String id) {
        JSONArray r = state(c).optJSONArray("rems");
        if (r == null) return null;
        for (int i = 0; i < r.length(); i++) {
            JSONObject o = r.optJSONObject(i);
            if (o != null && id.equals(o.optString("id"))) return o;
        }
        return null;
    }

    /** True when the reminder was ticked off today, in the page or from a notification. */
    static boolean isDone(Context c, String id) {
        String today = today();
        JSONObject s = state(c);
        if (today.equals(s.optString("date"))) {
            JSONArray d = s.optJSONArray("done");
            if (d != null) for (int i = 0; i < d.length(); i++) if (id.equals(d.optString(i))) return true;
        }
        return prefs(c).getBoolean("done:" + today + ":" + id, false);
    }

    /** Record a notification action for the page to apply next time it opens. */
    static synchronized void addAction(Context c, String id) {
        String today = today();
        SharedPreferences p = prefs(c);
        try {
            JSONArray a = new JSONArray(p.getString("actions", "[]"));
            a.put(new JSONObject().put("id", id).put("date", today));
            p.edit().putString("actions", a.toString()).putBoolean("done:" + today + ":" + id, true).apply();
        } catch (Exception ignored) {
        }
    }

    static synchronized String takeActions(Context c) {
        SharedPreferences p = prefs(c);
        String a = p.getString("actions", "[]");
        p.edit().putString("actions", "[]").apply();
        return a;
    }

    /** Cumulative step-counter reading from the phone's sensor -> today's steps. */
    static synchronized void onStepTotal(Context c, long total) {
        SharedPreferences p = prefs(c);
        String today = today();
        long last = p.getLong("stepLast", -1), base = p.getLong("stepBase", total);
        String date = p.getString("stepDate", "");
        if (!today.equals(date)) {
            base = (last >= 0 && total >= last) ? last : total; // steps since the last reading count to the new day
            date = today;
        } else if (total < last) {
            base = total - p.getLong("stepToday", 0); // phone restarted: the counter began again at 0
        }
        long steps = Math.max(0, total - base);
        p.edit().putLong("stepLast", total).putLong("stepBase", base).putString("stepDate", date).putLong("stepToday", steps).apply();
    }

    /** Today's steps, or -1 when the phone has no step sensor or no reading yet today. */
    static long stepsToday(Context c) {
        SharedPreferences p = prefs(c);
        if (!p.getBoolean("hasStepSensor", false)) return -1;
        return today().equals(p.getString("stepDate", "")) ? p.getLong("stepToday", 0) : 0;
    }

    static void channels(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel r = new NotificationChannel(CH_REMIND, "Peringatan ubat, gym & makan", NotificationManager.IMPORTANCE_HIGH);
        r.setDescription("Ubat, suplemen, gym, tingkap makan");
        r.enableVibration(true);
        r.setVibrationPattern(new long[]{0, 400, 200, 400});
        r.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION),
                new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT).build());
        NotificationChannel s = new NotificationChannel(CH_STATUS, "Status puasa & kalori", NotificationManager.IMPORTANCE_LOW);
        s.setDescription("Sentiasa ada di bar notifikasi");
        s.setShowBadge(false);
        nm.createNotificationChannel(r);
        nm.createNotificationChannel(s);
    }
}
