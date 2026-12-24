# Brainstorm Android Community

**Offline community preview · 0.1.0 · Android platform source · MIT**

Brainstorm is a modular productivity workspace. This public project demonstrates the Android interface architecture in a smaller, independently buildable community preview. It includes selected actual UI source from Brainstorm Android **6.74 (UsabilityFlow)**, together with a self-contained demonstration that never connects to the private application.

![Four community preview screens, rendered with synthetic data](docs/screenshots/preview.jpg)

## What is implemented

- Home overview with date, local task progress, and horizontally scrolling shortcuts.
- Local notes with search, create, edit, delete and reload persistence.
- Month calendar, date selection and task completion using the published recurrence engine.
- Preview alarm list and on/off state. **No alarm rings or creates an Android notification.**
- Feathered cards, compact animated navigation, reduced-motion handling, and responsive layouts using the production UI components.

## Run the browser preview

Open `app/src/main/assets/index.html` in a modern browser. Or serve the assets locally:

```sh
python3 -m http.server 8000 --directory app/src/main/assets
```

Visit http://localhost:8000. No account, server credential, external asset or Internet connection is needed.

## Android source

`app/src/main/java/app/brainstorm/community/MainActivity.java` hosts the preview in a restricted local WebView. It has no JavaScript-native bridge, Internet permission, storage permission, real alarm scheduling or cloud connection. Its package is `app.brainstorm.community`, separate from the private application.

To compile the preview with a local JDK and Android SDK 35 build tools:

```sh
export ANDROID_JAR=/path/to/android-sdk/platforms/android-35/android.jar
export BUILD_TOOLS=/path/to/android-sdk/build-tools/35.0.0
./build.sh
```

This script produces an unsigned **community preview**, not Brainstorm 6.74. Android SDK/JDK tools and signing material are not bundled. The source and build-script structure are provided; native compilation and handset testing remain to be completed.

## Verification

The isolated browser regression test passed at 320×568, 390×844, 640×360 (reduced motion), and 1024×768. It exercises public navigation, notes CRUD/persistence, calendar/task operations, preview alarms, and verifies zero external requests or horizontal overflow. The screenshot above is from the same local preview with synthetic records, not a private handset.

Run the optional test with local Playwright and Chromium:

```sh
npm install --no-save playwright
npx playwright install chromium
node tests/preview.cjs
```

Set `CHROMIUM_EXECUTABLE` to use a compatible installed Chromium executable. The preview runtime has no npm dependencies.

## Source scope and development

[Brainstorm project portfolio](https://github.com/kiragodmode/Brainstorm-Core-OSS/blob/main/docs/PORTFOLIO.md) documents the ecosystem, standalone Deck applications, and current verification status.

The full private 6.74 APK has a different native engine and integrations. Its exact matching native source is not included. **This is not a complete source release of that APK.** The `components/` directory preserves 13 selected 6.74 layout/motion component files byte-for-byte and the MIT-licensed calendar engine from the separate toolkit. Not all component selectors are used by the community preview. See [component inventory and architecture](docs/ARCHITECTURE.md).

- [Brainstorm Core OSS](https://github.com/kiragodmode/Brainstorm-Core-OSS): reusable MIT-licensed engines and standalone tests.
- [FileDeck](https://github.com/kiragodmode/FileDeck): separate Android file-manager development snapshots.
- Current public release: this community preview; full production Android native sources need a separate audit and recovery before publication.

No private data, cloud accounts, credentials, signing keys, compiled app binaries, personal integrations, or private Git history are included. No production adoption is claimed.

## License

The reviewed source in this repository is released under the [MIT license](LICENSE). The bundled Calendar engine retains its [original MIT notice](docs/CALENDAR-MIT-LICENSE). The license applies to this public repository only, not the full private application or other repositories.
