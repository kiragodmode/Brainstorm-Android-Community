#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_JAR:?Set ANDROID_JAR to Android SDK platforms/android-35/android.jar}"
: "${BUILD_TOOLS:?Set BUILD_TOOLS to Android SDK build-tools/35.0.0}"
mkdir -p build
OUT="$(mktemp -d "$PWD/build/community.XXXXXX")"
mkdir -p "$OUT/classes" "$OUT/dex"
javac -encoding UTF-8 -source 8 -target 8 -classpath "$ANDROID_JAR" -d "$OUT/classes" app/src/main/java/app/brainstorm/community/MainActivity.java
"$BUILD_TOOLS/d8" --release --min-api 26 --lib "$ANDROID_JAR" --output "$OUT/dex" "$OUT/classes/app/brainstorm/community/"*.class
"$BUILD_TOOLS/aapt2" link -I "$ANDROID_JAR" --manifest app/src/main/AndroidManifest.xml -A app/src/main/assets -o "$OUT/base.apk"
python3 - "$OUT" <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import sys
p=Path(sys.argv[1])
with ZipFile(p/'base.apk','a') as z:
 for f in (p/'dex').glob('*.dex'): z.write(f,f.name,ZIP_DEFLATED)
PY
"$BUILD_TOOLS/zipalign" -f -p 4 "$OUT/base.apk" "$OUT/Brainstorm-Community-unsigned.apk"
"$BUILD_TOOLS/zipalign" -c 4 "$OUT/Brainstorm-Community-unsigned.apk"
echo "Unsigned preview: $OUT/Brainstorm-Community-unsigned.apk"
