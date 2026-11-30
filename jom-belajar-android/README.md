# Jom Belajar Tahun 1–6 — Android app

Wraps `jom-belajar-tahun-1-6-satu-fail.html` (copied to `app/src/main/assets/index.html` by `jom-belajar/build.py`) in a full-screen WebView.

- Works offline; progress stays on the phone (served from `https://appassets.androidplatform.net`).
- Read-aloud uses Android's own Text-to-Speech (Malay, else Indonesian voice).
- Phone Back button = the app's ‹ button.
- Android 8.0 (API 26) and newer.

## Rebuild

1. Edit the web app in `jom-belajar/`, then run `python3 jom-belajar/build.py` (updates the asset).
2. Install JDK 17+, Gradle 8.x and the Android SDK (platform 35, build-tools 35). Put `sdk.dir=/path/to/sdk` in `local.properties`.
3. Build a signed APK (keep the same keystore for every update, or phones will refuse the update):

```
gradle assembleRelease -Pjb.store=/path/jombelajar.jks -Pjb.storePass=... -Pjb.alias=jombelajar -Pjb.keyPass=...
```

Output: `app/build/outputs/apk/release/app-release.apk`. Raise `versionCode` in `app/build.gradle` for each new release.

Never commit the keystore or its passwords.
