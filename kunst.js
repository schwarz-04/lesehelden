// Ergänzungen: Sinnesorgane, Fach Kunst, Material für die Fach-Spiele.
// Wird nach subjects.js geladen.

window.SUBJECTS.push({ id: 'kunst', e: '🎨', n: 'Kunst', d: 'Farben, Bilder, Künstler und Techniken' });

// ---------- Natur und Technik: Auge und Sinnesorgane ----------
window.NUT.sinne = [
  { q: 'Welche fünf Sinne hat der Mensch?', a: ['Sehen, Hören, Riechen, Schmecken, Tasten', 'Sehen, Laufen, Essen, Schlafen, Denken', 'Hören, Sprechen, Lesen, Schreiben, Rechnen'], x: 'Wir haben fünf Sinne. Für jeden gibt es ein Sinnesorgan: Auge, Ohr, Nase, Zunge und Haut.' },
  { q: 'Mit welchem Sinnesorgan tasten wir?', a: ['Mit der Haut', 'Mit der Nase', 'Mit dem Ohr'], x: 'Die Haut ist unser größtes Sinnesorgan. Sie spürt Druck, Wärme, Kälte und Schmerz.' },
  { q: 'Was nimmt das Auge auf?', a: ['Licht', 'Schall', 'Duft'], x: 'Das Auge ist das Sinnesorgan für Licht. Ohne Licht können wir nichts sehen.' },
  { q: 'Wie heißt der farbige Teil des Auges?', a: ['Die Iris (Regenbogenhaut)', 'Die Pupille', 'Die Netzhaut'], x: 'Die Iris gibt dem Auge seine Farbe, zum Beispiel blau, grün oder braun.' },
  { q: 'Was ist die Pupille?', a: ['Das schwarze Loch in der Mitte des Auges', 'Das weiße Äußere des Auges', 'Ein Muskel am Augenlid'], x: 'Durch die Pupille fällt das Licht ins Auge. Sie sieht schwarz aus, weil es im Auge dunkel ist.' },
  { q: 'Was passiert mit der Pupille, wenn es hell wird?', a: ['Sie wird kleiner', 'Sie wird größer', 'Sie bleibt immer gleich'], x: 'Im Hellen wird die Pupille klein, damit nicht zu viel Licht ins Auge fällt. Im Dunkeln wird sie groß.' },
  { q: 'Welcher Teil des Auges bündelt das Licht wie eine Lupe?', a: ['Die Linse', 'Die Wimpern', 'Der Sehnerv'], x: 'Die Linse liegt hinter der Pupille. Sie bündelt das Licht, damit auf der Netzhaut ein scharfes Bild entsteht.' },
  { q: 'Wo entsteht das Bild im Auge?', a: ['Auf der Netzhaut', 'Auf der Iris', 'Auf dem Augenlid'], x: 'Die Netzhaut liegt hinten im Auge. Dort sitzen die Sinneszellen, die das Licht aufnehmen.' },
  { q: 'Wie kommt das Bild vom Auge ins Gehirn?', a: ['Über den Sehnerv', 'Über die Tränen', 'Über die Blutgefäße'], x: 'Der Sehnerv leitet die Signale von der Netzhaut zum Gehirn. Erst im Gehirn sehen wir das Bild.' },
  { q: 'Wie steht das Bild auf der Netzhaut?', a: ['Auf dem Kopf', 'Genau richtig herum', 'Es ist ganz schwarz'], x: 'Die Linse dreht das Bild um. Das Gehirn dreht es wieder richtig herum.' },
  { q: 'Wozu haben wir Augenlider und Wimpern?', a: ['Sie schützen das Auge vor Staub', 'Sie machen das Bild schärfer', 'Damit wir besser hören'], x: 'Lider und Wimpern halten Staub und Schmutz ab. Beim Blinzeln verteilen die Lider die Tränenflüssigkeit.' },
  { q: 'Wozu ist die Tränenflüssigkeit da?', a: ['Sie hält das Auge feucht und sauber', 'Sie färbt die Iris', 'Sie macht die Pupille größer'], x: 'Tränen spülen Staub weg und sorgen dafür, dass das Auge nicht austrocknet.' },
  { q: 'Wozu brauchen wir zwei Augen?', a: ['Um Entfernungen gut abzuschätzen', 'Damit eines schlafen kann', 'Um Farben zu riechen'], x: 'Jedes Auge sieht das Bild etwas anders. Das Gehirn macht daraus ein räumliches Bild. So erkennen wir, wie weit etwas weg ist.' },
  { q: 'Was erkennt die Zunge?', a: ['Süß, sauer, salzig und bitter', 'Laut und leise', 'Hell und dunkel'], x: 'Auf der Zunge sitzen Geschmacksknospen. Sie erkennen süß, sauer, salzig, bitter und umami (herzhaft).' },
  { q: 'Wo sitzt unser Gleichgewichtssinn?', a: ['Im Innenohr', 'In der Nase', 'In der Zunge'], x: 'Im Innenohr gibt es ein kleines Organ mit Flüssigkeit. Es merkt, wenn wir uns drehen oder kippen.' },
  { q: 'Was ist ein Reiz?', a: ['Etwas, das ein Sinnesorgan wahrnimmt', 'Ein Teil des Auges', 'Eine Krankheit'], x: 'Licht, Schall, Duft oder Wärme sind Reize. Die Sinnesorgane nehmen sie auf und melden sie an das Gehirn.' },
  { q: 'Wie schützt du deine Ohren?', a: ['Keine zu laute Musik hören', 'Oft in die Sonne schauen', 'Wenig trinken'], x: 'Sehr laute Geräusche können die Sinneszellen im Ohr für immer schädigen. Kopfhörer also nicht zu laut stellen.' }
];

// ---------- Kunst ----------
window.KUNST = {
  wirkung: [
    { q: 'Welche Farben sind die drei Grundfarben?', a: ['Rot, Gelb und Blau', 'Rot, Grün und Orange', 'Schwarz, Weiß und Grau'], x: 'Rot, Gelb und Blau kann man nicht aus anderen Farben mischen. Aus ihnen entstehen alle anderen Farben im Farbkreis.' },
    { q: 'Welche Farbe ist eine Mischfarbe?', a: ['Grün', 'Rot', 'Gelb', 'Blau'], x: 'Grün mischt man aus Gelb und Blau. Mischfarben entstehen aus zwei Grundfarben.' },
    { q: 'Welche Farbe wirkt warm?', a: ['Orange', 'Blau', 'Türkis'], x: 'Rot, Orange und Gelb erinnern an Feuer und Sonne. Man nennt sie warme Farben.' },
    { q: 'Welche Farbe wirkt kalt?', a: ['Blau', 'Rot', 'Orange'], x: 'Blau und Blaugrün erinnern an Wasser, Eis und Schatten. Man nennt sie kalte Farben.' },
    { q: 'Was ist die Komplementärfarbe von Rot?', a: ['Grün', 'Orange', 'Gelb'], x: 'Komplementärfarben liegen sich im Farbkreis gegenüber: Rot und Grün, Blau und Orange, Gelb und Violett.' },
    { q: 'Was ist die Komplementärfarbe von Blau?', a: ['Orange', 'Violett', 'Grün'], x: 'Blau liegt im Farbkreis genau gegenüber von Orange.' },
    { q: 'Was ist die Komplementärfarbe von Gelb?', a: ['Violett', 'Orange', 'Blau'], x: 'Gelb liegt im Farbkreis genau gegenüber von Violett.' },
    { q: 'Wo liegen Komplementärfarben im Farbkreis?', a: ['Genau gegenüber', 'Direkt nebeneinander', 'Immer in der Mitte'], x: 'Komplementärfarben stehen sich im Farbkreis gegenüber. Nebeneinander lassen sie sich gegenseitig stark leuchten.' },
    { q: 'Wie machst du eine Farbe heller?', a: ['Ich mische Weiß dazu', 'Ich mische Schwarz dazu', 'Ich nehme mehr Wasser in den Becher'], x: 'Mit Weiß wird eine Farbe heller, mit Schwarz wird sie dunkler.' },
    { q: 'Wie machst du eine Farbe dunkler?', a: ['Ich mische Schwarz oder ihre Komplementärfarbe dazu', 'Ich mische Weiß dazu', 'Ich male schneller'], x: 'Schwarz macht Farben dunkler. Auch ein wenig von der Komplementärfarbe dunkelt eine Farbe ab.' },
    { q: 'Was entsteht, wenn man alle drei Grundfarben mischt?', a: ['Ein dunkles Braun bis Schwarz', 'Ein helles Weiß', 'Ein leuchtendes Gelb'], x: 'Mischt man Rot, Gelb und Blau, wird die Farbe sehr dunkel, meist ein dunkles Braun.' },
    { q: 'Was ist ein Farbkontrast?', a: ['Ein starker Unterschied zwischen Farben', 'Eine Farbe ohne Wasser', 'Ein Pinsel für Farben'], x: 'Bei einem Kontrast stehen sehr unterschiedliche Farben nebeneinander, zum Beispiel hell und dunkel oder warm und kalt.' },
    { q: 'Welche Stimmung wirkt in einem Bild mit vielen dunklen Blau- und Grautönen?', a: ['Ruhig, kühl oder traurig', 'Fröhlich und laut', 'Heiß und sonnig'], x: 'Farben wirken auf unsere Gefühle. Dunkle, kalte Farben wirken oft ruhig, ernst oder traurig.' }
  ],
  begriffe: [
    { q: 'Wie nennt man das Bild eines Menschen?', a: ['Porträt', 'Stillleben', 'Landschaft'], x: 'Ein Porträt zeigt einen Menschen, oft nur Kopf und Schultern. Malt sich jemand selbst, heißt es Selbstporträt.' },
    { q: 'Wie nennt man ein Bild mit Obst, Blumen und Gefäßen?', a: ['Stillleben', 'Porträt', 'Skulptur'], x: 'Ein Stillleben zeigt Gegenstände, die sich nicht bewegen, zum Beispiel eine Schale mit Obst.' },
    { q: 'Was ist eine Collage?', a: ['Ein Bild aus aufgeklebten Papier- und Materialstücken', 'Ein Bild nur aus Bleistiftlinien', 'Eine Figur aus Ton'], x: 'Für eine Collage schneidet oder reißt man Papier, Fotos oder Stoff aus und klebt sie zu einem neuen Bild zusammen.' },
    { q: 'Was ist eine Skizze?', a: ['Eine schnelle Vorzeichnung', 'Ein fertiges Ölgemälde', 'Ein Farbkasten'], x: 'Eine Skizze ist ein schneller Entwurf. Man hält damit Ideen fest, bevor man das richtige Bild malt.' },
    { q: 'Was ist eine Schraffur?', a: ['Viele dicht gesetzte Linien, die eine Fläche dunkler machen', 'Ein Klecks Wasserfarbe', 'Ein Rahmen um das Bild'], x: 'Mit Schraffuren kann man nur mit dem Bleistift hell und dunkel darstellen. Je enger die Linien, desto dunkler die Fläche.' },
    { q: 'Was ist ein Aquarell?', a: ['Ein Bild mit durchscheinenden Wasserfarben', 'Eine Figur aus Holz', 'Ein Bild aus Wolle'], x: 'Beim Aquarell malt man mit viel Wasser. Die Farben sind durchscheinend, und das Papier schimmert durch.' },
    { q: 'Was sind Deckfarben?', a: ['Farben, die den Untergrund ganz verdecken', 'Farben, die man nur auf Decken malt', 'Durchsichtige Farben'], x: 'Deckfarben aus dem Farbkasten verdecken das, was darunter ist. So kann man auch hell auf dunkel malen.' },
    { q: 'Welcher Pinsel eignet sich für feine Linien?', a: ['Ein spitzer Haarpinsel', 'Ein breiter Borstenpinsel', 'Eine Farbrolle'], x: 'Haarpinsel sind weich und spitz. Mit ihnen malt man feine Linien und kleine Flächen. Borstenpinsel sind für große Flächen.' },
    { q: 'Was liegt in einem Bild ganz vorne?', a: ['Der Vordergrund', 'Der Hintergrund', 'Der Horizont'], x: 'Ein Bild hat Vordergrund, Mittelgrund und Hintergrund. Was vorne ist, wirkt nah und groß.' },
    { q: 'Wie lässt du etwas im Bild weit weg wirken?', a: ['Kleiner, blasser und weiter oben malen', 'Größer und kräftiger malen', 'Ganz unten an den Rand malen'], x: 'Dinge in der Ferne erscheinen kleiner und blasser. So entsteht Tiefe im Bild.' },
    { q: 'Was fällt bei einem Druck auf?', a: ['Das Bild ist seitenverkehrt', 'Das Bild ist immer schwarz-weiß', 'Man braucht keine Farbe'], x: 'Beim Drucken wird das Motiv gespiegelt. Schrift muss man deshalb spiegelverkehrt in die Druckplatte schneiden.' },
    { q: 'Was ist eine Skulptur?', a: ['Ein Kunstwerk zum Herumgehen, zum Beispiel aus Stein oder Holz', 'Ein flaches Bild auf Papier', 'Ein Lied über Kunst'], x: 'Skulpturen und Plastiken sind dreidimensional. Man kann sie von allen Seiten ansehen.' },
    { q: 'Wie nennt man die Linie, an der Himmel und Erde sich treffen?', a: ['Horizont', 'Schraffur', 'Kontur'], x: 'Der Horizont trennt Himmel und Land oder Meer. Er liegt auf Augenhöhe des Betrachters.' }
  ],
  kuenstler: [
    { q: 'Wer malte die „Mona Lisa“?', a: ['Leonardo da Vinci', 'Vincent van Gogh', 'Pablo Picasso'], x: 'Leonardo da Vinci malte die Mona Lisa vor über 500 Jahren. Sie hängt heute im Louvre in Paris.' },
    { q: 'Wer malte „Die Sternennacht“ mit dem wirbelnden Himmel?', a: ['Vincent van Gogh', 'Claude Monet', 'Albrecht Dürer'], x: 'Vincent van Gogh malte die Sternennacht 1889. Typisch für ihn sind kräftige Farben und dicke Pinselstriche.' },
    { q: 'Welcher Maler ist für seine Seerosen-Bilder bekannt?', a: ['Claude Monet', 'Leonardo da Vinci', 'Andy Warhol'], x: 'Claude Monet malte seinen Seerosenteich immer wieder, zu verschiedenen Tageszeiten und bei anderem Licht.' },
    { q: 'Wer zeichnete den berühmten „Feldhasen“?', a: ['Albrecht Dürer', 'Pablo Picasso', 'Frida Kahlo'], x: 'Albrecht Dürer aus Nürnberg malte den Feldhasen im Jahr 1502. Man kann fast jedes einzelne Haar sehen.' },
    { q: 'Wer malte den „Wanderer über dem Nebelmeer“?', a: ['Caspar David Friedrich', 'Wassily Kandinsky', 'Claude Monet'], x: 'Caspar David Friedrich war ein deutscher Maler. Er malte oft Menschen von hinten, die in eine weite Landschaft schauen.' },
    { q: 'Wer malte Bilder nur aus Kreisen, Linien und Farbflächen?', a: ['Wassily Kandinsky', 'Albrecht Dürer', 'Leonardo da Vinci'], x: 'Wassily Kandinsky gilt als einer der ersten Maler abstrakter Bilder. Sie zeigen keine Gegenstände, sondern Formen und Farben.' },
    { q: 'Welcher Künstler zerlegte Gesichter in eckige Formen?', a: ['Pablo Picasso', 'Claude Monet', 'Caspar David Friedrich'], x: 'Pablo Picasso erfand mit anderen den Kubismus. Dabei zeigt man Dinge von mehreren Seiten gleichzeitig.' },
    { q: 'Wer schuf das Bild „Die große Welle“?', a: ['Katsushika Hokusai', 'Andy Warhol', 'Frida Kahlo'], x: 'Der Japaner Hokusai schuf die große Welle als Holzschnitt. Im Hintergrund sieht man den Berg Fuji.' },
    { q: 'Wer malte Suppendosen in knalligen Farben?', a: ['Andy Warhol', 'Albrecht Dürer', 'Leonardo da Vinci'], x: 'Andy Warhol war ein Künstler der Pop-Art. Er machte Alltagsdinge wie Suppendosen zu Kunst.' },
    { q: 'Welche Malerin ist für Selbstporträts mit Blumen im Haar bekannt?', a: ['Frida Kahlo', 'Paula Modersohn-Becker', 'Mona Lisa'], x: 'Frida Kahlo kam aus Mexiko. Sie malte sich oft selbst, mit bunten Blumen und Tieren.' },
    { q: 'Wer bemalte die Decke der Sixtinischen Kapelle in Rom?', a: ['Michelangelo', 'Andy Warhol', 'Claude Monet'], x: 'Michelangelo malte vier Jahre lang an der riesigen Decke. Er stand dabei auf einem hohen Gerüst, meist mit dem Kopf im Nacken.' },
    { q: 'Wer malte das Bild „Burg und Sonne“ aus vielen bunten Vierecken?', a: ['Paul Klee', 'Albrecht Dürer', 'Caspar David Friedrich'], x: 'Paul Klee baute viele seiner Bilder aus einfachen Formen wie Quadraten, Dreiecken und Kreisen.' },
    { q: 'Was malten Impressionisten wie Monet besonders gern?', a: ['Licht und Stimmungen im Freien', 'Nur schwarze Flächen', 'Comics mit Sprechblasen'], x: 'Die Impressionisten malten draußen in der Natur. Sie wollten den Eindruck von Licht und Wetter in einem Moment festhalten.' }
  ]
};

// Farbmischungen für Übungen und das Spiel „Farben-Mischer“
window.PAINTS = {
  rot: { n: 'Rot', c: '#e53935', e: '🔴' }, gelb: { n: 'Gelb', c: '#fdd835', e: '🟡' }, blau: { n: 'Blau', c: '#1e63d6', e: '🔵' },
  weiss: { n: 'Weiß', c: '#ffffff', e: '⚪' }, schwarz: { n: 'Schwarz', c: '#222222', e: '⚫' }
};
window.MIXES = [
  { n: 'Orange', c: '#fb8c00', e: '🟠', p: ['rot', 'gelb'], x: 'Rot und Gelb ergeben Orange.' },
  { n: 'Grün', c: '#43a047', e: '🟢', p: ['gelb', 'blau'], x: 'Gelb und Blau ergeben Grün.' },
  { n: 'Violett', c: '#8e24aa', e: '🟣', p: ['rot', 'blau'], x: 'Rot und Blau ergeben Violett.' },
  { n: 'Rosa', c: '#f48fb1', p: ['rot', 'weiss'], x: 'Rot wird mit Weiß heller. So entsteht Rosa.' },
  { n: 'Hellblau', c: '#90caf9', p: ['blau', 'weiss'], x: 'Blau wird mit Weiß heller. So entsteht Hellblau.' },
  { n: 'Grau', c: '#9e9e9e', p: ['schwarz', 'weiss'], x: 'Schwarz und Weiß ergeben Grau.' },
  { n: 'Dunkelrot', c: '#8e1b1b', p: ['rot', 'schwarz'], x: 'Rot wird mit Schwarz dunkler. So entsteht Dunkelrot.' },
  { n: 'Dunkelblau', c: '#0d2c6b', p: ['blau', 'schwarz'], x: 'Blau wird mit Schwarz dunkler. So entsteht Dunkelblau.' },
  { n: 'Hellgelb', c: '#fff59d', p: ['gelb', 'weiss'], x: 'Gelb wird mit Weiß heller. So entsteht Hellgelb.' }
];

// Material für das Spiel „Forscher-Sortierer“ (Natur und Technik)
window.NUT_SORT = [
  { n: 'Welche Wirbeltierklasse?', b: ['Säugetier', 'Vogel', 'Fisch', 'Amphibie', 'Reptil'], items: [
    ['🐕 Hund', 0], ['🐋 Wal', 0], ['🦇 Fledermaus', 0], ['🐬 Delfin', 0], ['🐄 Kuh', 0],
    ['🐧 Pinguin', 1], ['🦉 Eule', 1], ['🐓 Huhn', 1], ['🦅 Adler', 1],
    ['🦈 Hai', 2], ['🐟 Forelle', 2], ['🐠 Clownfisch', 2], ['Seepferdchen', 2],
    ['🐸 Frosch', 3], ['Salamander', 3], ['Kröte', 3], ['Molch', 3],
    ['🦎 Eidechse', 4], ['🐢 Schildkröte', 4], ['🐊 Krokodil', 4], ['🐍 Schlange', 4]] },
  { n: 'Leitet der Stoff den Strom?', b: ['Leiter', 'Nichtleiter'], items: [
    ['Kupferdraht', 0], ['Eisennagel', 0], ['Alufolie', 0], ['Büroklammer aus Metall', 0], ['Münze', 0], ['Bleistiftmine', 0],
    ['Gummi', 1], ['Holz', 1], ['Plastiklineal', 1], ['Glas', 1], ['Papier', 1], ['Wolle', 1], ['Radiergummi', 1]] },
  { n: 'Welches Sinnesorgan merkt das?', b: ['Auge', 'Ohr', 'Nase', 'Zunge', 'Haut'], items: [
    ['Ein Blitz leuchtet.', 0], ['Die Ampel wird grün.', 0], ['Ein Regenbogen am Himmel.', 0],
    ['Der Wecker klingelt.', 1], ['Ein Vogel zwitschert.', 1], ['Der Donner grollt.', 1],
    ['Es riecht nach Kuchen.', 2], ['Rauch liegt in der Luft.', 2], ['Die Rose duftet.', 2],
    ['Die Zitrone ist sauer.', 3], ['Die Pommes sind salzig.', 3], ['Der Kakao ist süß.', 3],
    ['Die Herdplatte ist heiß.', 4], ['Das Fell der Katze ist weich.', 4], ['Der Schnee ist kalt.', 4]] },
  { n: 'Fest, flüssig oder gasförmig?', b: ['fest', 'flüssig', 'gasförmig'], items: [
    ['🧊 Eis', 0], ['🪨 Stein', 0], ['🧈 Butter aus dem Kühlschrank', 0], ['🪵 Holz', 0],
    ['🥛 Milch', 1], ['🧃 Saft', 1], ['Speiseöl', 1], ['🌧️ Regen', 1],
    ['Wasserdampf', 2], ['💨 Luft', 2], ['Sauerstoff', 2], ['Gas im Luftballon', 2]] },
  { n: 'Gehört es zum Auge?', b: ['Teil des Auges', 'kein Teil des Auges'], items: [
    ['Pupille', 0], ['Iris', 0], ['Linse', 0], ['Netzhaut', 0], ['Sehnerv', 0], ['Wimpern', 0],
    ['Trommelfell', 1], ['Geschmacksknospe', 1], ['Ohrmuschel', 1], ['Nasenloch', 1], ['Kniescheibe', 1]] }
];

// Fach-Texte
window.SUBJECT_TEXTS.push(
  {
    id: 'n_auge', subject: 'nut', type: 'fact', level: 2, emoji: '👁️',
    title: 'Wie unser Auge sieht',
    pages: [
      'Mit den Augen nehmen wir Licht wahr. Das Auge ist eines unserer wichtigsten Sinnesorgane. Es liegt gut geschützt in der Augenhöhle.',
      'Vorne im Auge siehst du die farbige Regenbogenhaut. Sie heißt auch Iris. In ihrer Mitte ist ein schwarzes Loch, die Pupille. Durch die Pupille fällt Licht ins Auge.',
      'Im Hellen wird die Pupille ganz klein. Im Dunkeln wird sie groß, damit mehr Licht hineinkommt. Probier es vor einem Spiegel aus!',
      'Hinter der Pupille liegt die Linse. Sie bündelt das Licht wie eine Lupe. Hinten im Auge entsteht auf der Netzhaut ein kleines Bild. Es steht auf dem Kopf.',
      'Der Sehnerv leitet das Bild zum Gehirn. Erst das Gehirn dreht es richtig herum. Wir sehen also eigentlich mit dem Gehirn.'
    ],
    questions: [
      { q: 'Wie heißt das schwarze Loch in der Mitte des Auges?', a: ['Pupille', 'Iris', 'Linse'] },
      { q: 'Was passiert mit der Pupille im Dunkeln?', a: ['Sie wird groß', 'Sie wird klein', 'Sie wird bunt'] },
      { q: 'Wo entsteht das Bild im Auge?', a: ['Auf der Netzhaut', 'Auf der Iris', 'Auf der Linse'] },
      { q: 'Wer dreht das Bild wieder richtig herum?', a: ['Das Gehirn', 'Die Linse', 'Die Pupille'] }
    ]
  },
  {
    id: 'k_farbkreis', subject: 'kunst', type: 'fact', level: 1, emoji: '🎨',
    title: 'Der Farbkreis',
    pages: [
      'Mit nur drei Farben kann man fast alle anderen Farben mischen. Das sind die Grundfarben Rot, Gelb und Blau.',
      'Mischt man zwei Grundfarben, entsteht eine Mischfarbe. Aus Gelb und Blau wird Grün. Aus Rot und Gelb wird Orange. Aus Rot und Blau wird Violett.',
      'Der Maler Johannes Itten hat die Farben in einem Kreis angeordnet. In der Mitte stehen die Grundfarben. Außen im Kreis liegen alle Farben nebeneinander.',
      'Farben, die sich im Farbkreis genau gegenüberliegen, heißen Komplementärfarben. Rot und Grün sind so ein Paar. Nebeneinander leuchten sie besonders stark.'
    ],
    questions: [
      { q: 'Welche Farben sind die Grundfarben?', a: ['Rot, Gelb und Blau', 'Rot, Grün und Orange', 'Gelb, Grün und Violett'] },
      { q: 'Welche Farbe entsteht aus Gelb und Blau?', a: ['Grün', 'Orange', 'Violett'] },
      { q: 'Wie heißen Farben, die sich im Farbkreis gegenüberliegen?', a: ['Komplementärfarben', 'Grundfarben', 'Lieblingsfarben'] }
    ]
  },
  {
    id: 'k_gogh', subject: 'kunst', type: 'fact', level: 2, emoji: '🌻',
    title: 'Vincent van Gogh',
    pages: [
      'Vincent van Gogh war ein Maler aus den Niederlanden. Er lebte von 1853 bis 1890.',
      'Zu seinen Lebzeiten verkaufte er kaum ein Bild. Er war oft arm und traurig. Trotzdem malte er immer weiter: mehr als 800 Gemälde in nur zehn Jahren.',
      'Van Gogh liebte kräftige Farben, besonders Gelb. Berühmt sind seine Sonnenblumen. Er trug die Farbe so dick auf, dass man jeden Pinselstrich sehen kann.',
      'Sein bekanntestes Bild ist die Sternennacht. Der Himmel ist voller Wirbel, die Sterne leuchten wie kleine Sonnen. Heute gehören seine Bilder zu den wertvollsten der Welt.'
    ],
    questions: [
      { q: 'Woher kam Vincent van Gogh?', a: ['Aus den Niederlanden', 'Aus Italien', 'Aus Japan'] },
      { q: 'Welche Farbe liebte er besonders?', a: ['Gelb', 'Grau', 'Schwarz'] },
      { q: 'Wie trug er die Farbe auf?', a: ['Ganz dick, man sieht die Pinselstriche', 'Ganz dünn und durchsichtig', 'Mit einer Spraydose'] },
      { q: 'Wie heißt sein bekanntestes Bild?', a: ['Die Sternennacht', 'Die Mona Lisa', 'Der Feldhase'] }
    ]
  }
);
