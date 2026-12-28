#!/usr/bin/env python3
"""Erzeugt die Artefakt-Fassung (claude.ai) aus der Web-App.

Quelle ist immer app/. Die Artefakt-Fassung unterscheidet sich nur beim Speichern
und Anmelden (claude.ai-Datenbank statt Supabase). Diese Unterschiede stehen fest in
tools/artefakt.patch und werden auf app/index.html angewendet.

    python3 tools/build_artefakt.py ZIELORDNER

Ergebnis im ZIELORDNER:
    index.html            Bikefitting (Web-App + artefakt.patch)
    leistung/index.html   Leistungsdiagnostik (unverändert aus app/)
    wimove-design.css     gemeinsames Design
    wimove-ui.js          gemeinsame Funktionen
    wimove-texte.js       Textliste und eigene Erklärungen (Admin)
    wimove-3d.js          3D-Ansicht (Quellen in tools/3d)
    leistung/guard.js     Anmeldeprüfung der Diagnostik (wirkt nur in der Web-App)

Bricht ab, wenn der Patch nicht sauber passt oder ein Skript einen Syntaxfehler hat.
Nach einer Änderung der Artefakt-Besonderheiten den Patch neu erzeugen:
    diff -u app/index.html ARTEFAKT/index.html > tools/artefakt.patch
"""
import os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "app")
PATCH = os.path.join(ROOT, "tools", "artefakt.patch")


def check_scripts(path):
    """Prüft alle Inline-Skripte einer HTML-Datei bzw. eine JS-Datei mit node --check."""
    txt = open(path, encoding="utf-8").read()
    parts = [txt] if path.endswith(".js") else re.findall(r"<script(?:\s[^>]*)?>(.*?)</script>", txt, re.S)
    bad = 0
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, "c.js")
        for i, sc in enumerate(parts):
            if not sc.strip():
                continue
            open(f, "w", encoding="utf-8").write(sc)
            r = subprocess.run(["node", "--check", f], capture_output=True, text=True)
            if r.returncode:
                bad += 1
                print(f"  SYNTAXFEHLER in {os.path.relpath(path)} (Skript {i}):", r.stderr.strip().splitlines()[-1])
    return bad


def strip_version(p):
    """Versionsanhang (?v=…) an Design und Funktionen nur in der Web-App, nicht im Artefakt."""
    t = open(p, encoding="utf-8").read()
    open(p, "w", encoding="utf-8").write(re.sub(r'(wimove-design\.css|wimove-ui\.js|wimove-texte\.js|wimove-3d\.js|guard\.js)\?v=\d+"', r'\1"', t))


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    out = os.path.abspath(sys.argv[1])
    os.makedirs(os.path.join(out, "leistung"), exist_ok=True)
    tgt = os.path.join(out, "index.html")
    shutil.copyfile(os.path.join(APP, "index.html"), tgt)
    strip_version(tgt)
    r = subprocess.run(["patch", "--no-backup-if-mismatch", "-r", "-", "-s", tgt, PATCH], capture_output=True, text=True)
    if r.returncode:
        sys.exit("Patch passt nicht sauber:\n" + r.stdout + r.stderr)
    for rel in ["leistung/index.html", "leistung/guard.js", "wimove-design.css", "wimove-ui.js", "wimove-texte.js", "wimove-3d.js"]:
        shutil.copyfile(os.path.join(APP, rel), os.path.join(out, rel))
    strip_version(os.path.join(out, "leistung", "index.html"))
    bad = sum(check_scripts(os.path.join(out, rel)) for rel in ["index.html", "leistung/index.html", "wimove-ui.js", "wimove-texte.js"])
    if bad:
        sys.exit(f"{bad} Skript(e) mit Syntaxfehler – nicht hochladen.")
    print("Artefakt-Fassung erzeugt in", out)


if __name__ == "__main__":
    main()
