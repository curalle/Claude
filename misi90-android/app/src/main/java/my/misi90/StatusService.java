package my.misi90;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/** Keeps one quiet notification in the shade: fasting timer, calories, next reminder, medicines not yet taken. */
public class StatusService extends Service implements SensorEventListener {
    private boolean stepsOn;
    static final int NID = 9090;
    private static StatusService live;
    private final Handler h = new Handler(Looper.getMainLooper());
    private final Runnable tick = new Runnable() {
        @Override
        public void run() {
            update();
            // Redraw at the start of each minute.
            long ms = 60_000L - (System.currentTimeMillis() % 60_000L) + 500;
            h.postDelayed(this, ms);
        }
    };

    static boolean wanted(Context c) {
        return Store.state(c).optBoolean("ongoing", true);
    }

    static void refresh(Context c) {
        if (!wanted(c)) {
            c.stopService(new Intent(c, StatusService.class));
            return;
        }
        if (live != null) {
            live.update();
            return;
        }
        try {
            c.startForegroundService(new Intent(c, StatusService.class));
        } catch (Exception ignored) {
            // Android may refuse a start from the background; the next app open or alarm tries again.
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        Store.channels(this);
        live = this;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        startForeground(NID, build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        h.removeCallbacks(tick);
        h.post(tick);
        startSteps();
        return START_STICKY;
    }

    void startSteps() {
        if (stepsOn) return;
        if (checkSelfPermission(android.Manifest.permission.ACTIVITY_RECOGNITION) != PackageManager.PERMISSION_GRANTED) return;
        SensorManager sm = getSystemService(SensorManager.class);
        Sensor sc = sm == null ? null : sm.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
        Store.prefs(this).edit().putBoolean("hasStepSensor", sc != null).apply();
        if (sc == null) return;
        stepsOn = sm.registerListener(this, sc, SensorManager.SENSOR_DELAY_NORMAL, 60_000_000);
    }

    @Override
    public void onSensorChanged(SensorEvent e) {
        if (e.values.length > 0) Store.onStepTotal(this, (long) e.values[0]);
    }

    @Override
    public void onAccuracyChanged(Sensor s, int a) {}

    @Override
    public void onDestroy() {
        if (stepsOn) getSystemService(SensorManager.class).unregisterListener(this);
        stepsOn = false;
        h.removeCallbacks(tick);
        if (live == this) live = null;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    void update() {
        if (!wanted(this)) {
            stopSelf();
            return;
        }
        startSteps();
        getSystemService(NotificationManager.class).notify(NID, build());
    }

    private Notification build() {
        JSONObject s = Store.state(this);
        boolean fresh = Store.today().equals(s.optString("date"));
        Calendar now = Calendar.getInstance();
        int m = now.get(Calendar.HOUR_OF_DAY) * 60 + now.get(Calendar.MINUTE);
        String from = s.optString("eatFrom", "14:00"), to = s.optString("eatTo", "20:00");
        int a = Store.toMin(from), b = Store.toMin(to);
        boolean eat = a < b ? (m >= a && m < b) : (m >= a || m < b);
        String title = eat
                ? "Tingkap makan · tutup dalam " + Store.dur(((b - m) + 1440) % 1440)
                : "Puasa " + Store.dur(((m - b) + 1440) % 1440) + " · buka " + from + " (lagi " + Store.dur(((a - m) + 1440) % 1440) + ")";
        String line = "Makan " + (fresh ? s.optInt("kin") : 0) + "/" + s.optInt("kcal", 1500)
                + " · Bakar " + (fresh ? s.optInt("kout") : 0) + "/" + s.optInt("burn", 500)
                + " · Air " + (fresh ? s.optInt("water") : 0) + "/" + s.optInt("waterT", 12);
        long steps = Store.stepsToday(this);
        if (steps < 0) steps = fresh ? s.optInt("steps") : 0;
        line += " · Langkah " + steps + "/" + s.optInt("stepT", 7500);

        StringBuilder big = new StringBuilder(line);
        JSONArray rems = s.optJSONArray("rems");
        if (rems != null) {
            String nextT = null, nextTitle = null;
            StringBuilder late = new StringBuilder();
            int best = 99999;
            for (int i = 0; i < rems.length(); i++) {
                JSONObject r = rems.optJSONObject(i);
                if (r == null) continue;
                String id = r.optString("id");
                int t = Store.toMin(r.optString("t"));
                boolean today = false;
                JSONArray d = r.optJSONArray("days");
                int dow = now.get(Calendar.DAY_OF_WEEK) - 1;
                if (d != null) for (int k = 0; k < d.length(); k++) if (d.optInt(k, -1) == dow) today = true;
                if (!today) continue;
                if ("med".equals(r.optString("kind")) && t <= m && !Store.isDone(this, id)) {
                    if (late.length() > 0) late.append(", ");
                    late.append(r.optString("title").replace("Masa ambil ", ""));
                }
                if (t > m && t < best) {
                    best = t;
                    nextT = r.optString("t");
                    nextTitle = r.optString("title");
                }
            }
            if (nextT != null) big.append("\nSeterusnya ").append(nextT).append(" · ").append(nextTitle);
            if (late.length() > 0) big.append("\nBelum ambil: ").append(late);
        }

        Intent open = new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(this, 1, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Builder(this, Store.CH_STATUS)
                .setSmallIcon(R.drawable.ic_stat)
                .setColor(0xFF6D1A36)
                .setContentTitle(title)
                .setContentText(line)
                .setStyle(new Notification.BigTextStyle().bigText(big.toString()))
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setShowWhen(false)
                .setCategory(Notification.CATEGORY_STATUS)
                .setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE)
                .setContentIntent(pi)
                .build();
    }
}
