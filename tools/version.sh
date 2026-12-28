#!/bin/sh
# Neue Versionsnummer setzen: Service-Worker-Cache und ?v= an Design/Funktionen (sonst nutzt Safari alte Dateien aus dem Zwischenspeicher).  sh tools/version.sh 159
cd "$(dirname "$0")/../app" && sed -i -E "s/wifitpro-v[0-9]+/wifitpro-v$1/" sw.js && sed -i -E "s#(wimove-design\.css|wimove-ui\.js|wimove-texte\.js|wimove-3d\.js|guard\.js)(\?v=[0-9]+)?\"#\1?v=$1\"#g" index.html leistung/index.html
