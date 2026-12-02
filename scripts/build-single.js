/* Baut AP2-Lerntrainer.html: eine einzige Datei mit allen Styles, Skripten und Daten.
 * Aufruf: node scripts/build-single.js */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
// Skripte unverändert als Base64-data-URL einbetten: kein Risiko, dass Code durch das Einbetten verändert wird
const tag = (f) => `<script src="data:text/javascript;base64,${Buffer.from(read(f), 'utf8').toString('base64')}"></script>`;
let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/, (_, f) => `<style>\n${read(f)}\n</style>`);
html = html.replace(/<script src="(?!data:)([^"]+)"><\/script>/g, (_, f) => tag(f));
// Große Bibliotheken direkt vor die App-Skripte setzen (sonst würden sie nachgeladen)
const vendor = ['vendor/sql-asm.js', 'vendor/anthropic-sdk.js'].map(tag).join('\n');
html = html.replace('<!-- Daten -->', `<!-- Bibliotheken (eingebettet) -->\n${vendor}\n  <!-- Daten -->`);
if (/<script src="(?!data:)|<link rel="stylesheet"/.test(html)) throw new Error('Nicht alle Dateien eingebettet');
fs.writeFileSync(path.join(root, 'AP2-Lerntrainer.html'), html);
console.log('AP2-Lerntrainer.html geschrieben:', (html.length / 1024 / 1024).toFixed(2), 'MB');
