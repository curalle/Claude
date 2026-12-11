# Misi 90 — Android app

`Misi90.apk` is the installable app. Its screen is `../misi90/index.html` (the same page as the web version), wrapped in a native shell that adds:

- an always-on notification: fasting timer, calories in/out, water, next reminder, medicines not yet taken
- real alarms for medicines, gym (weekdays after Asar, weekends 7am), eating window open/close and Monday weigh-in, which repeat until ticked off
- the phone camera for food photos, Malay speech-to-text, and Malay text-to-speech
- the Claude API for the coach and food scan, using an API key saved on the phone

## Build

Needs JDK 17+, Android SDK platform 34 and build-tools 34.

```
echo "sdk.dir=/path/to/android-sdk" > local.properties
gradle assembleRelease
```

The release build is signed with `misi90-release.keystore` when `keystore.properties` exists (both are git-ignored; they are kept in the private repository `curalle/misi90-keys`), and with the debug key otherwise. An update installs over the old app only if it is signed with the same key.
