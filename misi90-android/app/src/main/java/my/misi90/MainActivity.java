package my.misi90;

import android.Manifest;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.MediaStore;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final int REQ_FILE = 1, REQ_CAM = 2, REQ_MIC = 3, REQ_NOTIF = 4;
    private WebView web;
    private ValueCallback<Uri[]> fileCb;
    private Uri camUri;
    private TextToSpeech tts;
    private boolean ttsReady;
    private SpeechRecognizer sr;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Store.channels(this);
        getWindow().setStatusBarColor(Color.parseColor("#6D1A36"));
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                try {
                    if (p.isCaptureEnabled()) openCamera();
                    else startActivityForResult(p.createIntent(), REQ_FILE);
                    return true;
                } catch (Exception e) {
                    fileCb = null;
                    return false;
                }
            }
        });
        String tab = getIntent().getStringExtra("tab");
        web.loadUrl("file:///android_asset/index.html" + (tab != null ? "#" + tab : ""));

        tts = new TextToSpeech(this, st -> {
            if (st != TextToSpeech.SUCCESS) return;
            int r = tts.setLanguage(new Locale("ms", "MY"));
            if (r < 0) r = tts.setLanguage(new Locale("id", "ID"));
            ttsReady = r >= 0 || tts.setLanguage(Locale.getDefault()) >= 0;
        });

        ArrayList<String> ask = new ArrayList<>();
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            ask.add(Manifest.permission.POST_NOTIFICATIONS);
        if (checkSelfPermission(Manifest.permission.ACTIVITY_RECOGNITION) != PackageManager.PERMISSION_GRANTED)
            ask.add(Manifest.permission.ACTIVITY_RECOGNITION);
        if (!ask.isEmpty()) requestPermissions(ask.toArray(new String[0]), REQ_NOTIF);
        Reminders.scheduleAll(this);
        StatusService.refresh(this);
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        String tab = i.getStringExtra("tab");
        if (tab != null) js("location.hash='" + tab.replaceAll("[^a-z-]", "") + "'");
    }

    @Override
    protected void onResume() {
        super.onResume();
        js("window.__nat&&window.__nat.resume&&window.__nat.resume()");
        StatusService.refresh(this);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (sr != null) sr.destroy();
        super.onDestroy();
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        super.onRequestPermissionsResult(code, perms, res);
        boolean ok = res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED;
        if (code == REQ_MIC) {
            if (ok) startListening();
            else speech("state", "denied");
        }
        if (code == REQ_NOTIF) {
            StatusService.refresh(this); // starts step counting if it was just allowed
            js("window.__nat&&window.__nat.resume&&window.__nat.resume()");
        }
    }

    private void openCamera() throws Exception {
        ContentValues v = new ContentValues();
        v.put(MediaStore.Images.Media.DISPLAY_NAME, "misi90_" + System.currentTimeMillis() + ".jpg");
        v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
        v.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Misi90");
        camUri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
        Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, camUri);
        startActivityForResult(i, REQ_CAM);
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (fileCb == null) return;
        Uri[] out = null;
        if (req == REQ_CAM) {
            if (res == RESULT_OK && camUri != null) out = new Uri[]{camUri};
            else if (camUri != null) getContentResolver().delete(camUri, null, null);
            camUri = null;
        } else if (req == REQ_FILE) {
            out = WebChromeClient.FileChooserParams.parseResult(res, data);
        }
        fileCb.onReceiveValue(out);
        fileCb = null;
    }

    private void js(String code) {
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    private void speech(String type, String text) {
        js("window.__nat&&window.__nat.speech&&window.__nat.speech(" + JSONObject.quote(type) + "," + JSONObject.quote(text) + ")");
    }

    private void startListening() {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            speech("state", "error");
            return;
        }
        if (sr == null) {
            sr = SpeechRecognizer.createSpeechRecognizer(this);
            sr.setRecognitionListener(new RecognitionListener() {
                public void onReadyForSpeech(Bundle p) { speech("state", "listening"); }
                public void onBeginningOfSpeech() {}
                public void onRmsChanged(float v) {}
                public void onBufferReceived(byte[] b) {}
                public void onEndOfSpeech() {}
                public void onError(int e) { speech("state", "idle"); }
                public void onEvent(int t, Bundle p) {}
                public void onPartialResults(Bundle p) {
                    ArrayList<String> r = p.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (r != null && !r.isEmpty()) speech("partial", r.get(0));
                }
                public void onResults(Bundle p) {
                    ArrayList<String> r = p.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (r != null && !r.isEmpty()) speech("final", r.get(0));
                    speech("state", "idle");
                }
            });
        }
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ms-MY")
                .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        sr.startListening(i);
    }

    /** Called from the page as window.Android. */
    class Bridge {
        @JavascriptInterface
        public void sync(String json) {
            Store.prefs(MainActivity.this).edit().putString("state", json).apply();
            Reminders.scheduleAll(MainActivity.this);
            runOnUiThread(() -> StatusService.refresh(MainActivity.this));
        }

        @JavascriptInterface
        public long steps() {
            return Store.stepsToday(MainActivity.this);
        }

        @JavascriptInterface
        public String takeActions() {
            return Store.takeActions(MainActivity.this);
        }

        @JavascriptInterface
        public void speak(String text) {
            if (ttsReady) tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "misi90");
        }

        @JavascriptInterface
        public void stopSpeak() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public void listen() {
            runOnUiThread(() -> {
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED)
                    requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
                else startListening();
            });
        }

        @JavascriptInterface
        public void stopListen() {
            runOnUiThread(() -> { if (sr != null) sr.stopListening(); });
        }

        @JavascriptInterface
        public void testNotif() {
            try {
                JSONObject r = new JSONObject().put("kind", "med").put("title", "Ujian: Masa ambil ubat")
                        .put("body", "Beginilah rupa peringatan. Tekan \"Dah ambil\" bila selesai.");
                ReminderReceiver.show(MainActivity.this, "test", r, 0);
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void batteryOpt() {
            runOnUiThread(() -> {
                PowerManager pm = getSystemService(PowerManager.class);
                try {
                    if (!pm.isIgnoringBatteryOptimizations(getPackageName()))
                        startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getPackageName())));
                    else
                        startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName()));
                } catch (Exception ignored) {
                }
            });
        }

        /** POST to the Claude Messages API with the key the user saved; answers window.__nat.aiDone(id, status, body). */
        @JavascriptInterface
        public void ai(String id, String body, String key) {
            new Thread(() -> {
                int status = 0;
                String text;
                HttpURLConnection c = null;
                try {
                    c = (HttpURLConnection) new URL("https://api.anthropic.com/v1/messages").openConnection();
                    c.setRequestMethod("POST");
                    c.setConnectTimeout(20_000);
                    c.setReadTimeout(180_000);
                    c.setDoOutput(true);
                    c.setRequestProperty("content-type", "application/json");
                    c.setRequestProperty("x-api-key", key);
                    c.setRequestProperty("anthropic-version", "2026-10-21");
                    c.setRequestProperty("anthropic-beta", "server-side-fallback-2026-07-01");
                    try (OutputStream o = c.getOutputStream()) {
                        o.write(body.getBytes(StandardCharsets.UTF_8));
                    }
                    status = c.getResponseCode();
                    InputStream in = status >= 400 ? c.getErrorStream() : c.getInputStream();
                    ByteArrayOutputStream buf = new ByteArrayOutputStream();
                    if (in != null) {
                        byte[] chunk = new byte[16384];
                        int n;
                        while ((n = in.read(chunk)) > 0) buf.write(chunk, 0, n);
                        in.close();
                    }
                    text = buf.toString("UTF-8");
                } catch (Exception e) {
                    status = 0;
                    text = String.valueOf(e.getMessage());
                } finally {
                    if (c != null) c.disconnect();
                }
                js("window.__nat.aiDone(" + JSONObject.quote(id) + "," + status + "," + JSONObject.quote(text) + ")");
            }).start();
        }
    }
}
