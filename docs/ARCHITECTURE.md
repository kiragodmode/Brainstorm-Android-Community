# Source architecture

## Actual production source

The following components were copied from the 6.74 Android application's asset source without modifications. See COMPONENT-SHA256.txt for the integrity manifest.

| Component | Responsibility |
| --- | --- |
| fluid402.js / .css | Cancelable animation, bounded scrolling, motion policy |
| nav593.js / .css | Marker geometry from the actual selected tab, rapid retargeting and reduced-motion fallback |
| cards60.js / .css | Short surface-local card effects |
| notes-flow299.js / .css | Notes scroll-local visual behavior (reference component) |
| fade663.css / fade664.css | Feathered card backgrounds and priority accents |
| home-rail664.css | Compact single-row swipe rail |
| loading594.css / smooth595.css | Source reference for real pending-state decoration and navigation transitions |

The calendar engine is from the MIT-licensed Brainstorm Core OSS 0.1.1 release, with its copyright/license retained.

## Community integration

- `community.js`: local-only preview flow, synthetic data, a simple editor, calendar recurrence and preview alarm state. Persisted state is isolated to the preview's local origin.
- `community.css`: responsive dark theme tokens and compact controls, including the original production fade/nav integration. No downloaded fonts or external graphics.
- `MainActivity.java`: minimal Android WebView container. It deliberately has no JavaScript-to-native bridge. Network, arbitrary file access, and content access are blocked; the manifest has no permission declarations.
- `tests/preview.cjs`: browser-level regression tests with synthetic state. There is no real device access.

## Limits

The private 6.74 application's original compiled native engine and private integrations are excluded. This is a clean Android source preview; it is not a replacement build or a fully open-source copy of 6.74. Native compilation, WebView behavior and Android lifecycle tests are separate requirements. Browser tests validate the actual public UI preview only.

## Roadmap

1. Validate preview compilation and native handset behavior.
2. Recover and audit the matching native production source before considering broader migration.
3. Continue source-only UI and offline regression improvements, with public changes separated from private integrations.
