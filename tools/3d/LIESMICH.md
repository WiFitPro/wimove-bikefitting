# 3D-Ansicht

Quellen von `app/wimove-3d.js`. Bauen (braucht `npm i three esbuild`):

    npx esbuild main3d.js --bundle --minify --format=iife --outfile=../../app/wimove-3d.js

- `rider.js` Fahrer, `bike.js` Rad, `sdf.js` Vernetzung, `logo.js` wimove-Aufdruck, `main3d.js` Anzeige und Hintergrundprozesse
- Die Werte kommen aus `V3.daten()` in `app/index.html`
