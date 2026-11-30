package my.jombelajar.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;

import java.util.Locale;

/**
 * Jom Belajar: shows the offline learning app (assets/index.html) full screen.
 * - Files are served from https://appassets.androidplatform.net so progress saved in
 *   localStorage stays on the phone between launches.
 * - Read-aloud uses Android's own TextToSpeech through the AndroidTTS bridge.
 * - Links to other sites (for example WhatsApp sharing) open in the phone's browser or app.
 * - The phone's Back button acts like the app's own Back button.
 */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return loader.shouldInterceptRequest(req.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (ActivityNotFoundException ignored) {
                }
                return true;
            }
        });

        tts = new TextToSpeech(this, status -> ttsReady = status == TextToSpeech.SUCCESS);
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { }
            @Override public void onDone(String id) { done(id, true); }
            @Override public void onError(String id) { done(id, false); }
            @Override public void onStop(String id, boolean interrupted) { done(id, false); }
        });
        web.addJavascriptInterface(new TtsBridge(), "AndroidTTS");

        if (android.os.Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }

        if (saved != null) web.restoreState(saved);
        else web.loadUrl("https://" + HOST + "/index.html");
    }

    /** Press the app's own ‹ button if there is one; otherwise leave the app. */
    private void handleBack() {
        web.evaluateJavascript(
                "(function(){var b=document.querySelector('.sheet [data-k=x]')||document.querySelector('[data-a=back]');if(b){b.click();return true}return false})()",
                v -> { if (!"true".equals(v)) finish(); });
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() { handleBack(); }

    private void done(String id, boolean ok) {
        final String js = "window.__jbTtsDone&&window.__jbTtsDone(" + org.json.JSONObject.quote(id) + "," + ok + ")";
        runOnUiThread(() -> web.evaluateJavascript(js, null));
    }

    /** Called from JavaScript (see the AndroidTTS bridge in index.html). */
    private class TtsBridge {
        @JavascriptInterface
        public void speak(String id, String text, String lang, float rate) {
            if (!ttsReady) { done(id, false); return; }
            setLang(lang);
            tts.setSpeechRate(Math.max(0.5f, Math.min(1.5f, rate)));
            tts.speak(text, TextToSpeech.QUEUE_ADD, null, id);
        }

        @JavascriptInterface
        public void stop() { if (ttsReady) tts.stop(); }

        /** Languages this phone can speak, so the app picks Malay, else Indonesian. */
        @JavascriptInterface
        public String voices() {
            JSONArray out = new JSONArray();
            if (!ttsReady) return out.toString();
            for (String l : new String[]{"ms-MY", "id-ID", "en-GB", "en-US", "ar-SA"}) {
                int r = tts.isLanguageAvailable(Locale.forLanguageTag(l));
                if (r >= TextToSpeech.LANG_AVAILABLE) out.put(l);
            }
            return out.toString();
        }
    }

    private void setLang(String lang) {
        Locale want = Locale.forLanguageTag(lang == null ? "ms-MY" : lang);
        int r = tts.setLanguage(want);
        if (r < TextToSpeech.LANG_AVAILABLE && want.getLanguage().equals("ms")) {
            tts.setLanguage(Locale.forLanguageTag("id-ID"));   // closest voice when Malay is not installed
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (ttsReady) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
