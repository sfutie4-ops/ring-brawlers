#!/usr/bin/env bash
# Builds android/ into app/eclipse-chess.apk with the plain Android SDK tools (no Gradle).
set -euo pipefail
cd "$(dirname "$0")"
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
BT="$SDK/build-tools/$(ls "$SDK/build-tools" | sort -V | tail -1)"
PLAT_DIR="$(ls -d "$SDK"/platforms/android-* | sort -V | tail -1)"
JAR="$PLAT_DIR/android.jar"
echo "build-tools: $BT"; echo "platform: $JAR"
rm -rf out && mkdir -p out/gen out/obj out/dex
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -o out/base.apk -I "$JAR" --manifest AndroidManifest.xml -R out/res.zip --java out/gen \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "${VERSION_CODE:-1}" --version-name "1.${VERSION_CODE:-1}" --auto-add-overlay
javac -source 8 -target 8 -Xlint:-options -encoding UTF-8 -bootclasspath "$JAR" -d out/obj $(find src out/gen -name '*.java')
"$BT/d8" --release --lib "$JAR" --min-api 24 --output out/dex $(find out/obj -name '*.class')
cp out/base.apk out/unsigned.apk
(cd out/dex && zip -q -u ../unsigned.apk classes.dex)
"$BT/zipalign" -f 4 out/unsigned.apk out/aligned.apk
keytool -genkeypair -keystore out/key.jks -storepass android -keypass android -alias eclipse -keyalg RSA -keysize 2048 \
  -validity 10000 -dname "CN=Eclipse Chess" >/dev/null 2>&1
"$BT/apksigner" sign --ks out/key.jks --ks-pass pass:android --key-pass pass:android --out out/eclipse-chess.apk out/aligned.apk
"$BT/apksigner" verify out/eclipse-chess.apk
mkdir -p ../app && cp out/eclipse-chess.apk ../app/eclipse-chess.apk
ls -l ../app/eclipse-chess.apk
