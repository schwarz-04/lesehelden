# Lesehelden 📚⭐

Lesetraining als Web-App (PWA) für Kinder der 5. Klasse mit Leseschwäche. Kurze Texte, Silbenhilfe, Vorlesen, Lernspiele und ein Belohnungssystem, das zum Dranbleiben motiviert.

**Starten:** `index.html` über GitHub Pages ausliefern und auf dem Tablet oder Handy öffnen. In Safari über „Teilen → Zum Home-Bildschirm“, in Chrome über „App installieren“ wird daraus eine App, die auch offline funktioniert.

## Was die App kann

**Lesen in kleinen Häppchen**
- 14 Texte: die sechsteilige Abenteuer-Serie „Das Geheimnis der leeren Bücher“ (Kapitel schalten sich nacheinander frei, Fortschritt auf einer Abenteuerkarte), drei lustige Geschichten und fünf Sachtexte in drei Schwierigkeitsstufen
- Jede Seite hat nur 2–4 Sätze, Fortschrittsbalken, Blättern per Wischen
- **Wörter-Aufwärmen:** Vor jedem Text werden die längsten Wörter in Silben gezeigt und vorgelesen
- **Silbenhilfe:** farbige Silben (4 Farbpaare) oder Silbenbögen, automatische deutsche Silbentrennung
- **Wort antippen:** zeigt das Wort groß in Silben, liest es vor (auch Silbe für Silbe)
- **Vorlesen** mit Wort-Markierung, **Nachlesen** (Echo-Lesen: Satz hören, dann selbst lesen), **Mitlesen** (Lese-Schrittmacher mit einstellbarem Tempo), **Fokus** (nur der aktuelle Satz ist hervorgehoben)
- **Mikrofon-Modus „Ich lese“** (optional, von Eltern freizuschalten): Das Kind liest laut, erkannte Wörter werden grün
- Einstellbar: Schrift (Andika, Lexend, Atkinson Hyperlegible), Größe, Buchstaben-, Wort- und Zeilenabstand, Hintergrundfarbe, Vorlesetempo und Stimme

**Verstehen und Flüssigkeit**
- Quizfragen nach jedem Text, Antworten können vorgelesen werden, „Im Text nachsehen“ ist erlaubt
- Messung des Lesetempos (Wörter pro Minute) auf selbst gelesenen Seiten; wiederholtes Lesen wird extra belohnt, wenn das Kind schneller wird

**Lernspiele (1–2 Minuten)**
- ⚡ Blitzwörter (adaptives Schnellerkennen ähnlicher Wörter)
- 🧱 Silben-Baumeister
- 🪨 Stolpersätze (unpassendes Wort finden)
- 🤔 Stimmt oder Quatsch? (Satzverständnis unter Zeitdruck)
- ✂️ Wörter-Trenner (Wortgrenzen erkennen)

**Motivation**
- Sterne, Level mit Titeln, Münzen, Tagesziel mit Fortschrittsring, Tages-Serie 🔥
- Überraschungs-Eier, die durch Lesezeit ausgebrütet werden: 24 Lesewesen zum Sammeln
- Hüte für den Lese-Begleiter im Shop, 15 Abzeichen, „Spiel des Tages“ mit doppelten Münzen
- Bewegungspausen nach einstellbarer Zeit

**Für Eltern und Lehrkräfte** (geschützt durch eine Rechenaufgabe)
- Trainingszeit der letzten 14 Tage, Lesetempo und Quizergebnisse pro Text
- Tagesziel, Pausen, Mikrofon-Modus, Töne
- Eigene Texte hinzufügen (werden automatisch in Seiten geteilt, Fragen optional)
- Mehrere Kinderprofile auf einem Gerät, Sicherung herunterladen und wiederherstellen

## Datenschutz

Alle Daten bleiben lokal im Browser (localStorage). Es gibt kein Konto und keinen Server. Ausnahme: Der optionale Mikrofon-Modus nutzt die Spracherkennung des Browsers, die Audio an den Browser-Anbieter sendet. Er ist deshalb standardmäßig aus. Schriften werden von Google Fonts geladen.

## Dateien

- `index.html`, `style.css`: Grundgerüst und Gestaltung
- `app.js`: die App (Ansichten, Lesen, Spiele, Belohnungen, Elternbereich)
- `silben.js`: regelbasierte deutsche Silbentrennung
- `content.js`: Texte, Fragen und Spielmaterial. Neue Texte hier im gleichen Format ergänzen
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: Offline-Funktion und App-Symbol

Nach Änderungen an Dateien die Versionsnummer `?v=` in `index.html` und `sw.js` sowie den Cache-Namen in `sw.js` erhöhen, damit installierte Apps die neue Version laden.
