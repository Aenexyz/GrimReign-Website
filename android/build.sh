#!/usr/bin/env bash
# Builds an unsigned APK with the plain Android tools (no Gradle). Signing happens outside this repository.
set -euo pipefail
cd "$(dirname "$0")"
BT=$(ls -d "$ANDROID_HOME"/build-tools/3[5-9]* | grep -v rc | sort -V | tail -1); JAR=$ANDROID_HOME/platforms/android-35/android.jar
rm -rf out; mkdir -p out/classes
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -I "$JAR" --manifest AndroidManifest.xml -o out/base.apk out/res.zip
javac -source 11 -target 11 -classpath "$JAR" -d out/classes $(find src -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output out $(find out/classes -name '*.class')
(cd out && zip -q base.apk classes.dex)
"$BT/zipalign" -f -p 4 out/base.apk out/GrimReign-unsigned.apk
cp "$BT/lib/apksigner.jar" out/
ls -l out/*.apk
