# Lesehelden 📚⭐

Lern- und Lesetraining als Web-App (PWA) für Kinder der 5. Klasse (Gymnasium) mit Leseschwäche. Kurze Texte, Silbenhilfe, Vorlesen, Lernspiele, Übungen in Mathe, Englisch und Natur und Technik und ein Belohnungssystem, das zum Dranbleiben motiviert. Optimiert für das iPhone.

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

**Fächer** (Bereich „Lernen“, Fächer-Leiste auch auf der Startseite)
- 🔢 **Mathe:** Kopfrechnen, Einmaleins und Teilen, große Zahlen lesen (Zahlwörter nach Bausteinen eingefärbt), Runden, negative Zahlen, Größen umrechnen, Textaufgaben (Stufe 1: „Welche Rechnung passt?“), Rechengesetze (Kommutativ- und Assoziativgesetz, vorteilhaft rechnen, Differenz als Summe, Plus- und Minusglieder), Mathe-Wörter. Eingabe über einen großen Ziffernblock
- 🇬🇧 **Englisch:** Vokabeln in beide Richtungen (135 Wörter aus Klasse 5), Hören mit Bildern, Buchstabieren mit Kacheln, Grammatik (to be, have got, can, simple present, Fragen) mit deutscher Erklärung, Sätze bauen. Englische Wörter werden mit englischer Stimme vorgelesen
- 🔬 **Natur und Technik:** Kennzeichen des Lebendigen, Wirbeltiere, Pflanzen, Körper und Gesundheit, Stoffe und Wasser, Strom und Magnetismus, jeweils mit Erklärung
- Jedes Thema hat drei Stufen, die sich automatisch anpassen (ab 7 von 8 richtig hoch, bei 3 oder weniger zurück)
- Lesetexte pro Fach mit Fragen, darunter vier englische Texte mit „Words to know“ und Übersetzung beim Antippen

**Begleiter-Feedback und Sprachausgabe** (wie in der Lern-App für die 1. Klasse)
- Der Lese-Begleiter steht mit Sprechblase über jeder Aufgabe, hüpft bei richtigen Antworten und spricht Lob, Serien-Lob („Drei richtige hintereinander!“) oder einen konkreten Tipp
- Nach dem zweiten Fehlversuch zeigt er die Lösung mit Erklärung, statt das Kind raten zu lassen
- Am Ende jeder Runde, jedes Texts und jedes Spiels: „👍 Das hast du gut gemacht“ und „💡 Das kannst du noch besser machen“, die wichtigsten Punkte werden vorgelesen
- Sprachausgabe liest ganze Sätze nacheinander (stabiler auf dem iPhone), wählt automatisch die beste deutsche und englische Stimme (beide in den Leseeinstellungen wählbar) und spricht Zeichen wie „×“, „km“ oder „−5 °C“ richtig aus
- Für Eltern abschaltbar: „Lob und Tipps vorlesen“ und „Aufgaben automatisch vorlesen“

**🧙 Zauberlehrling** (Unterordner `zauberlehrling/`, im Bereich „Lernen → Mathe“ verlinkt)
- **Zauberschule mit Fächern:** Beim Öffnen erscheint eine interaktive Inselwelt: Jedes Fach ist eine eigene Insel mit eigener Landschaft (Rechengebirge im Schnee, Sprachenwüste, Wörterwald, Kräutersumpf), in der Mitte liegt die Zauberschule. Der Zauberlehrling wandert über Holzbrücken von Insel zu Insel. In jeder Region führt ein Abenteuerpfad von Kapitel zu Kapitel (`zauberlehrling/worldmap.js`). Jedes Fach ist ein eigener Turm mit eigener Geschichte. Name, Kristalle, Rang und Garderobe gelten für alle Fächer. Mathe (Rechengesetze) und Englisch sind spielbar, Deutsch und Natur und Technik sind als „bald verfügbar“ vorbereitet (`zauberlehrling/subjects.js`)
- **Zauberbuch:** Ein Lederbuch mit vergilbten Seiten, Alchemie-Zeichen, gotischer Schrift und Gebrauchsspuren zum Durchblättern (Wischen oder Pfeiltasten). Neue Seiten erscheinen, sobald ein Kapitel gelernt ist (`zauberlehrling/book.js`)
- **Sprachausgabe:** wählt automatisch die natürlichste Stimme des Geräts (Premium-, Erweitert- und Natural-Stimmen zuerst, Roboter- und Effektstimmen nie), Sätze mit kurzen Atempausen. In den Einstellungen gibt es eine Stimmen-Auswahl mit Probehören und eine Anleitung, wie man auf iPhone, Mac, Windows und Android bessere Stimmen lädt
- **Englisch (Sprachenwüste, `zauberlehrling/english.js`):** Die Insel hat drei Bereiche: Wörter-Oase (Vokabeln), Grammatik-Pyramide und Lesezelt. Jeder Bereich ist in Units gegliedert. Unit 1 „It's fun at home“ mit Check-in, Station 1 und 2, Zahlen 13–100, Unit task und Story sowie Pick-up B. Übungsarten: Englisch → Deutsch, Deutsch → Englisch, Hören (englische Stimme), Wörter schreiben, Paare finden, Lückensätze. Grammatik: a/an, Pronomen und be, Possessivbegleiter, there is/are mit Präpositionen. Lesen: zwei Texte mit Fragen, Right or wrong und Hörverstehen. Neue Unit: Wortliste im Format `englisch|deutsch|Beispielsatz|Hinweis` in `english.js` ergänzen
- Mathe: Lernabenteuer zu den Rechengesetzen: Der Zahlenkristall im Zauberturm ist zersprungen, und der Zauberlehrling sammelt in 8 Kapiteln die Splitter wieder ein
- Kapitel: Tauschzauber (Kommutativgesetz), Klammerzauber (Assoziativgesetz), Zahlenfreunde (glatte Zahlen finden), Zauberkessel (geschickt umstellen), wanderndes Minus (Plus- und Minusglieder), Vorzeichen (ganze Zahlen, Differenz als Summe), Malzauber (Gesetze der Multiplikation), Meisterprüfung
- Jedes Kapitel: 📜 Lernen (Geschichte, Erklärkarten, „Ausrechnen und vergleichen“, Beispiel Schritt für Schritt), ✨ Üben (8 Aufgaben, 3 Stufen, passt sich an), ⚔️ Prüfung gegen einen Wächter (ab ★★ beim Üben)
- **Zauberkessel:** Das Kind tippt zwei Zahlen an, die gut zusammenpassen. Die App schreibt den Rechenweg wie im Heft mit (Tauschen = Kommutativgesetz, Klammer = Assoziativgesetz) und lässt die Klammer ausrechnen. Ungeschickte Paare werden erklärt („… ist keine glatte Zahl“)
- Rückmeldung mit Erklärung bei jedem Fehler, typische Fehler werden erkannt (Vorzeichen vergessen, Ziffern statt Zahlen getauscht, Minus nicht mitgenommen, Übertrag)
- Belohnungen: Zauberkristalle, Ränge, Zauberkraft-Serien, Garderobe mit Hüten, Umhängen, Stäben und Tieren, Zauberbuch mit allen Merksätzen, Urkunde am Ende
- 🧪 Fehler-Trank: Aufgaben mit Fehlern kommen wieder, bis sie zweimal auf Anhieb klappen
- Vorlesen per 🔊 überall, Elternbereich mit Fortschritt pro Kapitel. Eigener Speicher und eigene Offline-Funktion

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
- Hüte für den Lese-Begleiter im Shop, 19 Abzeichen (auch für Mathe, Englisch und Natur und Technik), „Spiel des Tages“ mit doppelten Münzen
- Bewegungspausen nach einstellbarer Zeit

**Für Eltern und Lehrkräfte** (geschützt durch eine Rechenaufgabe)
- Trainingszeit der letzten 14 Tage, Lesetempo und Quizergebnisse pro Text, Ergebnisse und Stufe pro Fach-Thema
- Tagesziel, Pausen, Mikrofon-Modus, Töne, Lob vorlesen, Aufgaben automatisch vorlesen
- Eigene Texte hinzufügen (werden automatisch in Seiten geteilt, Fragen optional)
- Mehrere Kinderprofile auf einem Gerät, Sicherung herunterladen und wiederherstellen

## Datenschutz

Alle Daten bleiben lokal im Browser (localStorage). Es gibt kein Konto und keinen Server. Ausnahme: Der optionale Mikrofon-Modus nutzt die Spracherkennung des Browsers, die Audio an den Browser-Anbieter sendet. Er ist deshalb standardmäßig aus. Schriften werden von Google Fonts geladen.

## Dateien

- `index.html`, `style.css`: Grundgerüst und Gestaltung
- `app.js`: die App (Ansichten, Lesen, Spiele, Belohnungen, Elternbereich)
- `learn.js`: Fach-Übungen (Aufgaben-Generatoren, Stufen), Begleiter-Feedback
- `subjects.js`: Fächer, Vokabeln, Grammatik, Natur-und-Technik-Fragen, Fach-Texte
- `silben.js`: regelbasierte deutsche Silbentrennung
- `content.js`: Texte, Fragen und Spielmaterial. Neue Texte hier im gleichen Format ergänzen
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: Offline-Funktion und App-Symbol
- `zauberlehrling/`: die Zauberschule (`subjects.js`: Fächer, `story.js`: Mathe-Geschichte, Erklärungen und Aufgaben-Generatoren, `app.js`: App, eigene `sw.js` und Icons). Ein neues Fach bekommt eigene Kapitel im Format von `CHAPTERS` mit eindeutigen Kapitel-IDs und wird in `subjects.js` auf `ready: true` gesetzt

Nach Änderungen an Dateien die Versionsnummer `?v=` in `index.html` und `sw.js` sowie den Cache-Namen in `sw.js` erhöhen, damit installierte Apps die neue Version laden. Für den Zauberlehrling gilt dasselbe in `zauberlehrling/`.
