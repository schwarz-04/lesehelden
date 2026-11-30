// Lesehelden – Fächer: Mathe, Englisch, Natur und Technik
// Orientiert am LehrplanPLUS Gymnasium Bayern, Jahrgangsstufe 5.
// Aufgaben werden entweder aus Fragenbänken gezogen oder zufällig erzeugt (Mathe).

window.SUBJECTS = [
  { id: 'deutsch', e: '📖', n: 'Deutsch', d: 'Lesen üben mit Geschichten und Sachtexten' },
  { id: 'mathe', e: '🔢', n: 'Mathe', d: 'Rechnen, große Zahlen und Textaufgaben' },
  { id: 'englisch', e: '🇬🇧', n: 'Englisch', d: 'Vokabeln, Hören, Buchstabieren und Grammatik' },
  { id: 'nut', e: '🔬', n: 'Natur und Technik', d: 'Tiere, Pflanzen, Körper und Experimente' }
];

// ---------- Englisch: Wortschatz [englisch, deutsch, Emoji, Thema, Stufe] ----------
window.VOCAB = [
  ['red', 'rot', '🔴', 'colours', 1], ['blue', 'blau', '🔵', 'colours', 1], ['green', 'grün', '🟢', 'colours', 1], ['yellow', 'gelb', '🟡', 'colours', 1],
  ['black', 'schwarz', '⚫', 'colours', 1], ['white', 'weiß', '⚪', 'colours', 1], ['orange', 'orange', '🟠', 'colours', 1], ['brown', 'braun', '🟤', 'colours', 1], ['purple', 'lila', '🟣', 'colours', 1],
  ['one', 'eins', '1️⃣', 'numbers', 1], ['two', 'zwei', '2️⃣', 'numbers', 1], ['three', 'drei', '3️⃣', 'numbers', 1], ['four', 'vier', '4️⃣', 'numbers', 1], ['five', 'fünf', '5️⃣', 'numbers', 1],
  ['six', 'sechs', '6️⃣', 'numbers', 1], ['seven', 'sieben', '7️⃣', 'numbers', 1], ['eight', 'acht', '8️⃣', 'numbers', 1], ['nine', 'neun', '9️⃣', 'numbers', 1], ['ten', 'zehn', '🔟', 'numbers', 1],
  ['twelve', 'zwölf', '', 'numbers', 2], ['twenty', 'zwanzig', '', 'numbers', 2], ['hundred', 'hundert', '💯', 'numbers', 2],
  ['mother', 'Mutter', '👩', 'family', 1], ['father', 'Vater', '👨', 'family', 1], ['sister', 'Schwester', '👧', 'family', 1], ['brother', 'Bruder', '👦', 'family', 1],
  ['grandma', 'Oma', '👵', 'family', 1], ['grandpa', 'Opa', '👴', 'family', 1], ['baby', 'Baby', '👶', 'family', 1], ['family', 'Familie', '👪', 'family', 2], ['parents', 'Eltern', '', 'family', 2], ['friend', 'Freund / Freundin', '🧑‍🤝‍🧑', 'family', 2],
  ['school', 'Schule', '🏫', 'school', 1], ['book', 'Buch', '📕', 'school', 1], ['pen', 'Kugelschreiber', '🖊️', 'school', 1], ['pencil', 'Bleistift', '✏️', 'school', 1],
  ['ruler', 'Lineal', '📏', 'school', 2], ['scissors', 'Schere', '✂️', 'school', 2], ['schoolbag', 'Schultasche', '🎒', 'school', 2], ['teacher', 'Lehrer / Lehrerin', '🧑‍🏫', 'school', 1],
  ['classroom', 'Klassenzimmer', '', 'school', 2], ['homework', 'Hausaufgaben', '📝', 'school', 2], ['board', 'Tafel', '', 'school', 2], ['exercise book', 'Heft', '📓', 'school', 3], ['timetable', 'Stundenplan', '🗓️', 'school', 3],
  ['dog', 'Hund', '🐶', 'animals', 1], ['cat', 'Katze', '🐱', 'animals', 1], ['bird', 'Vogel', '🐦', 'animals', 1], ['fish', 'Fisch', '🐟', 'animals', 1], ['horse', 'Pferd', '🐴', 'animals', 1],
  ['mouse', 'Maus', '🐭', 'animals', 1], ['rabbit', 'Kaninchen', '🐰', 'animals', 2], ['pig', 'Schwein', '🐷', 'animals', 1], ['cow', 'Kuh', '🐮', 'animals', 1], ['sheep', 'Schaf', '🐑', 'animals', 2],
  ['tiger', 'Tiger', '🐯', 'animals', 1], ['elephant', 'Elefant', '🐘', 'animals', 2], ['monkey', 'Affe', '🐵', 'animals', 2], ['snake', 'Schlange', '🐍', 'animals', 2], ['frog', 'Frosch', '🐸', 'animals', 2],
  ['guinea pig', 'Meerschweinchen', '', 'animals', 3], ['budgie', 'Wellensittich', '🦜', 'animals', 3], ['hamster', 'Hamster', '🐹', 'animals', 2], ['tortoise', 'Schildkröte', '🐢', 'animals', 3],
  ['apple', 'Apfel', '🍎', 'food', 1], ['banana', 'Banane', '🍌', 'food', 1], ['bread', 'Brot', '🍞', 'food', 1], ['milk', 'Milch', '🥛', 'food', 1], ['water', 'Wasser', '💧', 'food', 1],
  ['cheese', 'Käse', '🧀', 'food', 2], ['egg', 'Ei', '🥚', 'food', 1], ['cake', 'Kuchen', '🍰', 'food', 1], ['pizza', 'Pizza', '🍕', 'food', 1], ['orange juice', 'Orangensaft', '🧃', 'food', 2],
  ['sandwich', 'belegtes Brot', '🥪', 'food', 2], ['chips', 'Pommes frites', '🍟', 'food', 3], ['crisps', 'Kartoffelchips', '', 'food', 3], ['breakfast', 'Frühstück', '🥞', 'food', 2], ['lunch', 'Mittagessen', '🍽️', 'food', 2], ['dinner', 'Abendessen', '', 'food', 2],
  ['head', 'Kopf', '🗣️', 'body', 2], ['eye', 'Auge', '👁️', 'body', 1], ['ear', 'Ohr', '👂', 'body', 1], ['nose', 'Nase', '👃', 'body', 1], ['mouth', 'Mund', '👄', 'body', 2],
  ['hand', 'Hand', '✋', 'body', 1], ['foot', 'Fuß', '🦶', 'body', 2], ['leg', 'Bein', '🦵', 'body', 2], ['arm', 'Arm', '💪', 'body', 1], ['hair', 'Haare', '💇', 'body', 2], ['tooth', 'Zahn', '🦷', 'body', 3],
  ['T-shirt', 'T-Shirt', '👕', 'clothes', 1], ['trousers', 'Hose', '👖', 'clothes', 2], ['shoes', 'Schuhe', '👟', 'clothes', 1], ['dress', 'Kleid', '👗', 'clothes', 2], ['hat', 'Hut', '🎩', 'clothes', 1],
  ['cap', 'Kappe', '🧢', 'clothes', 1], ['socks', 'Socken', '🧦', 'clothes', 2], ['jacket', 'Jacke', '🧥', 'clothes', 2], ['scarf', 'Schal', '🧣', 'clothes', 3], ['gloves', 'Handschuhe', '🧤', 'clothes', 3],
  ['Monday', 'Montag', '', 'days', 2], ['Tuesday', 'Dienstag', '', 'days', 2], ['Wednesday', 'Mittwoch', '', 'days', 3], ['Thursday', 'Donnerstag', '', 'days', 3],
  ['Friday', 'Freitag', '', 'days', 2], ['Saturday', 'Samstag', '', 'days', 2], ['Sunday', 'Sonntag', '', 'days', 2], ['week', 'Woche', '📅', 'days', 2], ['weekend', 'Wochenende', '', 'days', 2],
  ['football', 'Fußball', '⚽', 'hobbies', 1], ['music', 'Musik', '🎵', 'hobbies', 1], ['guitar', 'Gitarre', '🎸', 'hobbies', 2], ['swimming', 'Schwimmen', '🏊', 'hobbies', 2], ['bike', 'Fahrrad', '🚲', 'hobbies', 1],
  ['computer game', 'Computerspiel', '🎮', 'hobbies', 2], ['dancing', 'Tanzen', '💃', 'hobbies', 2], ['reading', 'Lesen', '📖', 'hobbies', 2], ['painting', 'Malen', '🎨', 'hobbies', 2], ['ball', 'Ball', '🏀', 'hobbies', 1],
  ['house', 'Haus', '🏠', 'home', 1], ['room', 'Zimmer', '🚪', 'home', 1], ['bed', 'Bett', '🛏️', 'home', 1], ['kitchen', 'Küche', '', 'home', 2], ['bathroom', 'Badezimmer', '🛁', 'home', 2],
  ['garden', 'Garten', '🌷', 'home', 2], ['table', 'Tisch', '', 'home', 1], ['chair', 'Stuhl', '🪑', 'home', 2], ['window', 'Fenster', '🪟', 'home', 2], ['door', 'Tür', '🚪', 'home', 1],
  ['sun', 'Sonne', '☀️', 'weather', 1], ['rain', 'Regen', '🌧️', 'weather', 2], ['snow', 'Schnee', '❄️', 'weather', 2], ['tree', 'Baum', '🌳', 'weather', 1], ['flower', 'Blume', '🌸', 'weather', 1]
];

// Grammatik: [Satz mit ___, richtige Lösung, falsche Lösungen, Erklärung auf Deutsch]
window.EN_GRAMMAR = [
  ['I ___ eleven years old.', 'am', ['is', 'are'], 'Bei „I“ heißt es immer „I am“.'],
  ['She ___ my best friend.', 'is', ['am', 'are'], 'Bei he, she und it benutzt du „is“.'],
  ['We ___ in class 5b.', 'are', ['is', 'am'], 'Bei we, you und they benutzt du „are“.'],
  ['My dog ___ very funny.', 'is', ['are', 'am'], '„My dog“ ist eins, also wie „it“: „is“.'],
  ['Tom and Lisa ___ at school.', 'are', ['is', 'am'], 'Tom und Lisa sind zwei, also wie „they“: „are“.'],
  ['I ___ got a cat.', 'have', ['has', 'am'], 'Bei I, you, we und they heißt es „have got“.'],
  ['He ___ got a new bike.', 'has', ['have', 'is'], 'Bei he, she und it heißt es „has got“.'],
  ['Mia ___ football every Monday.', 'plays', ['play', 'playing'], 'Im simple present bekommt das Verb bei he, she, it ein -s: „she plays“.'],
  ['I ___ to school by bus.', 'go', ['goes', 'going'], 'Bei „I“ bekommt das Verb kein -s.'],
  ['My brother ___ pizza.', 'likes', ['like', 'liking'], '„My brother“ ist wie „he“, also mit -s: „likes“.'],
  ['They ___ in London.', 'live', ['lives', 'living'], 'Bei „they“ bekommt das Verb kein -s.'],
  ['It is ___ apple.', 'an', ['a', 'the a'], 'Vor einem Selbstlaut (a, e, i, o, u) heißt es „an“.'],
  ['It is ___ banana.', 'a', ['an', 'one a'], 'Vor einem Mitlaut heißt es „a“.'],
  ['I have got ___ orange.', 'an', ['a', 'two'], '„orange“ beginnt mit o, also „an orange“.'],
  ['Look at the two ___!', 'cats', ['cat', 'cates'], 'Mehrzahl: meistens hängst du ein -s an: one cat, two cats.'],
  ['I have got three ___.', 'boxes', ['boxs', 'box'], 'Nach x, s, sh und ch hängst du -es an: boxes.'],
  ['There are five ___ in the bus.', 'children', ['childs', 'child'], '„child“ hat eine besondere Mehrzahl: children.'],
  ['___ is your name? – My name is Ben.', 'What', ['Who', 'Where'], 'Nach dem Namen fragst du mit „What“.'],
  ['___ do you live? – In Munich.', 'Where', ['What', 'When'], 'Nach dem Ort fragst du mit „Where“ (wo).'],
  ['___ is that girl? – That is my sister.', 'Who', ['What', 'Where'], 'Nach einer Person fragst du mit „Who“ (wer).'],
  ['___ old are you? – I am ten.', 'How', ['What', 'Who'], 'Nach dem Alter fragst du mit „How old“.'],
  ['This is Anna. ___ cat is white.', 'Her', ['His', 'Its'], 'Zu einem Mädchen gehört „her“ (ihr).'],
  ['This is Ben. ___ bike is red.', 'His', ['Her', 'Your'], 'Zu einem Jungen gehört „his“ (sein).'],
  ['I can ___ very fast.', 'swim', ['swims', 'swimming'], 'Nach „can“ steht das Verb in der Grundform: can swim.'],
  ['Birds ___ fly.', 'can', ['cans', 'is'], '„can“ bekommt nie ein -s.'],
  ['___ you like chocolate? – Yes, I do.', 'Do', ['Does', 'Are'], 'Fragen mit „you“ beginnen im simple present mit „Do“.'],
  ['___ she play the guitar? – Yes, she does.', 'Does', ['Do', 'Is'], 'Bei he, she, it fragst du mit „Does“.'],
  ['I ___ like spiders.', "don't", ["doesn't", 'not'], 'Verneinung bei „I“: „don’t“.'],
  ['He ___ like carrots.', "doesn't", ["don't", 'not'], 'Verneinung bei he, she, it: „doesn’t“.'],
  ['The books are ___ the table.', 'on', ['in', 'under the'], '„on“ heißt „auf“.']
];

// Sätze bauen: [englischer Satz, deutsche Bedeutung]
window.EN_ORDER = [
  ['My name is Lena.', 'Ich heiße Lena.'], ['I am eleven years old.', 'Ich bin elf Jahre alt.'], ['I have got a little brother.', 'Ich habe einen kleinen Bruder.'],
  ['My favourite colour is blue.', 'Meine Lieblingsfarbe ist Blau.'], ['We play football after school.', 'Wir spielen nach der Schule Fußball.'],
  ['The cat is under the table.', 'Die Katze ist unter dem Tisch.'], ['Can you help me, please?', 'Kannst du mir bitte helfen?'],
  ['She likes pizza and apples.', 'Sie mag Pizza und Äpfel.'], ['Where is my schoolbag?', 'Wo ist meine Schultasche?'],
  ['I go to school by bike.', 'Ich fahre mit dem Fahrrad zur Schule.'], ['My dog is very funny.', 'Mein Hund ist sehr lustig.'],
  ['Today is Monday.', 'Heute ist Montag.'], ['He has got a red cap.', 'Er hat eine rote Kappe.'], ['Do you like music?', 'Magst du Musik?'],
  ['They live in a big house.', 'Sie wohnen in einem großen Haus.'], ['I can swim very well.', 'Ich kann sehr gut schwimmen.'],
  ['Open your books, please.', 'Öffnet bitte eure Bücher.'], ['What is your favourite animal?', 'Was ist dein Lieblingstier?']
];

// Übersetzungshilfe für englische Lesetexte (Wort antippen)
window.EN_GLOSS = {
  hello: 'hallo', hi: 'hallo', my: 'mein / meine', name: 'Name', is: 'ist', i: 'ich', am: 'bin', from: 'aus', live: 'wohne / leben', lives: 'wohnt', in: 'in', with: 'mit',
  and: 'und', have: 'habe / haben', has: 'hat', got: '(have got = haben)', a: 'ein / eine', an: 'ein / eine', little: 'klein', big: 'groß', old: 'alt', years: 'Jahre',
  he: 'er', she: 'sie', it: 'es', we: 'wir', they: 'sie (Mehrzahl)', you: 'du / ihr', our: 'unser', his: 'sein', her: 'ihr', their: 'ihr (Mehrzahl)',
  likes: 'mag', like: 'mag / mögen', loves: 'liebt', love: 'liebe / lieben', favourite: 'Lieblings-', very: 'sehr', much: 'viel', but: 'aber', too: 'auch / zu',
  every: 'jeden', day: 'Tag', morning: 'Morgen', at: 'um / an / in', school: 'Schule', goes: 'geht', go: 'gehe / gehen', by: 'mit', bus: 'Bus', first: 'zuerst / erste',
  lesson: 'Unterrichtsstunde', english: 'Englisch', maths: 'Mathe', break: 'Pause', eat: 'essen', eats: 'isst', play: 'spielen', plays: 'spielt', after: 'nach', the: 'der / die / das',
  then: 'dann', home: 'nach Hause / Zuhause', homework: 'Hausaufgaben', does: 'macht', do: 'mache / machen', evening: 'Abend', reads: 'liest', bed: 'Bett', "o'clock": 'Uhr',
  dog: 'Hund', where: 'wo', park: 'Park', looks: 'schaut', looking: 'suchen / schauen', for: 'für / nach', under: 'unter', behind: 'hinter', tree: 'Baum', not: 'nicht', there: 'dort',
  suddenly: 'plötzlich', hears: 'hört', bark: 'bellen', barks: 'bellt', runs: 'rennt', to: 'zu', happy: 'glücklich', sad: 'traurig', what: 'was', where: 'wo', is: 'ist',
  are: 'sind', cat: 'Katze', sister: 'Schwester', brother: 'Bruder', mum: 'Mama', dad: 'Papa', can: 'kann / können', swim: 'schwimmen', fast: 'schnell', friend: 'Freund / Freundin',
  friends: 'Freunde', together: 'zusammen', now: 'jetzt', again: 'wieder', ball: 'Ball', red: 'rot', blue: 'blau', green: 'grün', small: 'klein', funny: 'lustig',
  sandwich: 'belegtes Brot', apple: 'Apfel', lunch: 'Mittagessen', football: 'Fußball', team: 'Mannschaft', today: 'heute', sunny: 'sonnig', called: 'heißt / genannt',
  pet: 'Haustier', shouts: 'ruft', comes: 'kommt', back: 'zurück', wags: 'wedelt', tail: 'Schwanz', its: 'sein / ihr', yes: 'ja', no: 'nein', thank: 'danke', thanks: 'danke',
  london: 'London', england: 'England', germany: 'Deutschland', munich: 'München', ten: 'zehn', eleven: 'elf', twelve: 'zwölf', two: 'zwei', three: 'drei', pm: 'nachmittags'
};

// ---------- Natur und Technik: Fragenbänke ----------
// { q: Frage, a: [richtig, falsch, falsch, (falsch)], x: Erklärung }
window.NUT = {
  leben: [
    { q: 'Woran erkennt man ein Lebewesen?', a: ['Es wächst, bewegt sich und pflanzt sich fort', 'Es ist groß und schwer', 'Es hat immer Beine'], x: 'Lebewesen haben Kennzeichen: Sie wachsen, bewegen sich, reagieren auf ihre Umwelt, nehmen Nahrung auf und pflanzen sich fort.' },
    { q: 'Ist eine Pflanze ein Lebewesen?', a: ['Ja, sie wächst und vermehrt sich', 'Nein, sie kann nicht laufen', 'Nur wenn sie blüht'], x: 'Pflanzen sind Lebewesen. Sie wachsen, nehmen Wasser und Nährstoffe auf und bilden Samen.' },
    { q: 'Was ist KEIN Lebewesen?', a: ['Ein Stein', 'Ein Pilz', 'Ein Baum', 'Eine Ameise'], x: 'Ein Stein wächst nicht, atmet nicht und pflanzt sich nicht fort. Er ist kein Lebewesen.' },
    { q: 'Ein Hund zieht die Pfote weg, wenn es heiß ist. Welches Kennzeichen ist das?', a: ['Reizbarkeit: Er reagiert auf die Umwelt', 'Fortpflanzung', 'Wachstum'], x: 'Lebewesen reagieren auf Reize wie Hitze, Licht oder Geräusche. Das nennt man Reizbarkeit.' },
    { q: 'Wozu brauchen Lebewesen Nahrung?', a: ['Für Energie und Wachstum', 'Nur gegen Langeweile', 'Damit sie schwerer werden'], x: 'Nahrung liefert Energie für Bewegung und Stoffe für das Wachstum. Das nennt man Stoffwechsel.' },
    { q: 'Wie nennt man es, wenn Lebewesen Nachkommen bekommen?', a: ['Fortpflanzung', 'Verdauung', 'Atmung'], x: 'Bei der Fortpflanzung entstehen Nachkommen, zum Beispiel Tierkinder oder Samen.' },
    { q: 'Welches Gerät hilft dir, sehr kleine Lebewesen zu sehen?', a: ['Ein Mikroskop', 'Ein Fernglas', 'Ein Thermometer'], x: 'Mit dem Mikroskop kann man Dinge viel größer sehen, zum Beispiel Zellen oder winzige Tiere im Wasser.' },
    { q: 'Woraus bestehen alle Lebewesen?', a: ['Aus Zellen', 'Aus Steinen', 'Aus Plastik'], x: 'Alle Lebewesen sind aus Zellen aufgebaut. Manche bestehen nur aus einer einzigen Zelle.' }
  ],
  wirbeltiere: [
    { q: 'Zu welcher Klasse gehört der Hund?', a: ['Säugetiere', 'Vögel', 'Reptilien', 'Fische'], x: 'Hunde bringen lebende Junge zur Welt und säugen sie mit Milch. Darum sind sie Säugetiere.' },
    { q: 'Zu welcher Klasse gehört der Frosch?', a: ['Amphibien (Lurche)', 'Fische', 'Reptilien', 'Säugetiere'], x: 'Frösche leben als Kaulquappen im Wasser und atmen mit Kiemen, später leben sie auch an Land. Sie sind Amphibien.' },
    { q: 'Zu welcher Klasse gehört die Eidechse?', a: ['Reptilien (Kriechtiere)', 'Amphibien', 'Säugetiere', 'Vögel'], x: 'Eidechsen haben eine trockene Haut mit Schuppen und legen Eier an Land. Sie sind Reptilien.' },
    { q: 'Zu welcher Klasse gehört der Wal?', a: ['Säugetiere', 'Fische', 'Amphibien', 'Reptilien'], x: 'Wale leben im Meer, atmen aber mit Lungen und säugen ihre Jungen. Darum sind sie Säugetiere.' },
    { q: 'Zu welcher Klasse gehört die Fledermaus?', a: ['Säugetiere', 'Vögel', 'Reptilien'], x: 'Fledermäuse können fliegen, haben aber Fell und säugen ihre Jungen. Sie sind Säugetiere.' },
    { q: 'Was haben nur Vögel?', a: ['Federn', 'Schuppen', 'Fell', 'Kiemen'], x: 'Federn gibt es nur bei Vögeln. Sie halten warm und helfen beim Fliegen.' },
    { q: 'Womit atmen Fische?', a: ['Mit Kiemen', 'Mit Lungen', 'Mit der Haut allein'], x: 'Fische nehmen mit den Kiemen den Sauerstoff aus dem Wasser auf.' },
    { q: 'Was haben alle Wirbeltiere gemeinsam?', a: ['Eine Wirbelsäule', 'Ein Fell', 'Flügel', 'Sechs Beine'], x: 'Alle Wirbeltiere haben eine Wirbelsäule und ein Innenskelett. Es gibt fünf Klassen: Fische, Amphibien, Reptilien, Vögel und Säugetiere.' },
    { q: 'Ist ein Regenwurm ein Wirbeltier?', a: ['Nein, er hat keine Wirbelsäule', 'Ja, er ist ein Reptil', 'Ja, er ist ein Fisch'], x: 'Regenwürmer haben keine Knochen und keine Wirbelsäule. Sie sind wirbellose Tiere.' },
    { q: 'Welche Tiere sind wechselwarm?', a: ['Fische, Amphibien und Reptilien', 'Vögel und Säugetiere', 'Nur Säugetiere'], x: 'Bei wechselwarmen Tieren hängt die Körpertemperatur von der Umgebung ab. Vögel und Säugetiere sind gleichwarm.' },
    { q: 'Zu welcher Klasse gehört der Pinguin?', a: ['Vögel', 'Säugetiere', 'Fische'], x: 'Pinguine können nicht fliegen, haben aber Federn und legen Eier. Sie sind Vögel.' }
  ],
  pflanzen: [
    { q: 'Was brauchen Pflanzen zum Wachsen?', a: ['Licht, Wasser und Nährstoffe', 'Nur Dunkelheit', 'Zucker aus dem Supermarkt'], x: 'Pflanzen brauchen Licht, Wasser, Luft und Nährstoffe aus dem Boden. Mit Licht stellen sie ihre Nahrung selbst her.' },
    { q: 'Wozu hat eine Pflanze Wurzeln?', a: ['Sie halten die Pflanze fest und nehmen Wasser auf', 'Damit sie laufen kann', 'Um Blüten zu bilden'], x: 'Die Wurzeln verankern die Pflanze im Boden und nehmen Wasser mit Mineralstoffen auf.' },
    { q: 'Wie heißt der Vorgang, bei dem Pflanzen mit Licht Nahrung herstellen?', a: ['Fotosynthese', 'Verdauung', 'Verdunstung'], x: 'Bei der Fotosynthese stellen grüne Pflanzen aus Wasser, Kohlenstoffdioxid und Licht Zucker her. Dabei entsteht Sauerstoff.' },
    { q: 'Welches Gas geben Pflanzen bei der Fotosynthese ab?', a: ['Sauerstoff', 'Kohlenstoffdioxid', 'Helium'], x: 'Pflanzen geben Sauerstoff ab. Den brauchen Menschen und Tiere zum Atmen.' },
    { q: 'Wer hilft vielen Blüten bei der Bestäubung?', a: ['Insekten wie Bienen', 'Regenwürmer', 'Fische'], x: 'Bienen tragen Blütenstaub (Pollen) von Blüte zu Blüte. So können Samen und Früchte entstehen.' },
    { q: 'Was entsteht aus einer bestäubten Blüte?', a: ['Eine Frucht mit Samen', 'Eine neue Wurzel', 'Ein Blatt'], x: 'Nach der Bestäubung wächst aus der Blüte eine Frucht. In ihr liegen die Samen für neue Pflanzen.' },
    { q: 'Wie heißt der Blütenteil, der den Blütenstaub bildet?', a: ['Staubblatt', 'Kelchblatt', 'Wurzel'], x: 'In den Staubblättern entsteht der Blütenstaub, auch Pollen genannt.' },
    { q: 'Wie verbreitet der Löwenzahn seine Samen?', a: ['Mit dem Wind', 'Mit kleinen Beinen', 'Gar nicht'], x: 'Die Samen des Löwenzahns haben kleine Schirmchen. Der Wind trägt sie weit weg.' },
    { q: 'Warum werfen viele Bäume im Herbst die Blätter ab?', a: ['Um im Winter Wasser zu sparen', 'Weil sie krank sind', 'Weil Tiere sie fressen'], x: 'Im Winter ist der Boden oft gefroren. Ohne Blätter verliert der Baum weniger Wasser.' }
  ],
  koerper: [
    { q: 'Welches Organ pumpt das Blut durch den Körper?', a: ['Das Herz', 'Die Lunge', 'Der Magen'], x: 'Das Herz ist ein starker Muskel. Es pumpt das Blut durch die Adern zu allen Teilen des Körpers.' },
    { q: 'Womit atmen wir?', a: ['Mit der Lunge', 'Mit dem Herzen', 'Mit dem Magen'], x: 'In der Lunge gelangt der Sauerstoff aus der Luft ins Blut.' },
    { q: 'Wie viele Knochen hat ein erwachsener Mensch ungefähr?', a: ['Etwa 200', 'Etwa 20', 'Etwa 2000'], x: 'Ein Erwachsener hat etwas mehr als 200 Knochen. Babys haben sogar noch mehr, weil manche später zusammenwachsen.' },
    { q: 'Was schützt das Gehirn?', a: ['Der Schädel', 'Die Rippen', 'Das Knie'], x: 'Der Schädel ist ein harter Knochen, der das empfindliche Gehirn schützt. Darum trägt man beim Radfahren einen Helm.' },
    { q: 'Was schützen die Rippen?', a: ['Herz und Lunge', 'Die Füße', 'Die Ohren'], x: 'Die Rippen bilden den Brustkorb. Er schützt Herz und Lunge.' },
    { q: 'Wo wird die Nahrung zuerst zerkleinert?', a: ['Im Mund', 'Im Darm', 'In der Lunge'], x: 'Die Verdauung beginnt im Mund: Die Zähne zerkleinern das Essen, der Speichel macht es weich.' },
    { q: 'Was verbindet Knochen beweglich miteinander?', a: ['Gelenke', 'Haare', 'Nägel'], x: 'Gelenke wie Knie, Ellenbogen oder Schulter machen unseren Körper beweglich.' },
    { q: 'Mit welchem Sinnesorgan hören wir?', a: ['Mit dem Ohr', 'Mit der Nase', 'Mit der Zunge'], x: 'Das Ohr nimmt Schall auf. Wir haben fünf Sinne: Sehen, Hören, Riechen, Schmecken und Tasten.' },
    { q: 'Was ist gut für gesunde Zähne?', a: ['Zweimal am Tag putzen und wenig Zucker', 'Viele Süßigkeiten', 'Nie zum Zahnarzt gehen'], x: 'Zucker mögen die Bakterien, die Karies machen. Gründliches Putzen schützt die Zähne.' },
    { q: 'Warum schlägt dein Herz beim Sport schneller?', a: ['Die Muskeln brauchen mehr Sauerstoff', 'Weil es Angst hat', 'Weil es kalt ist'], x: 'Beim Sport arbeiten die Muskeln viel. Sie brauchen mehr Sauerstoff, also pumpt das Herz schneller.' }
  ],
  stoffe: [
    { q: 'In welchen drei Zuständen gibt es Wasser?', a: ['Fest, flüssig und gasförmig', 'Hell, dunkel und bunt', 'Groß, mittel und klein'], x: 'Wasser kann fest (Eis), flüssig (Wasser) oder gasförmig (Wasserdampf) sein. Das nennt man Aggregatzustände.' },
    { q: 'Bei welcher Temperatur gefriert Wasser?', a: ['Bei 0 °C', 'Bei 100 °C', 'Bei 37 °C'], x: 'Wasser gefriert bei 0 Grad Celsius zu Eis.' },
    { q: 'Bei welcher Temperatur siedet (kocht) Wasser?', a: ['Bei 100 °C', 'Bei 0 °C', 'Bei 50 °C'], x: 'Bei 100 Grad Celsius siedet Wasser und wird zu Wasserdampf.' },
    { q: 'Wie nennt man es, wenn Eis zu Wasser wird?', a: ['Schmelzen', 'Verdampfen', 'Erstarren'], x: 'Wenn ein fester Stoff flüssig wird, nennt man das Schmelzen.' },
    { q: 'Warum trocknet nasse Wäsche auf der Leine?', a: ['Das Wasser verdunstet', 'Das Wasser gefriert', 'Die Wäsche saugt es auf'], x: 'Das Wasser verdunstet und geht als Wasserdampf in die Luft.' },
    { q: 'Womit misst man die Temperatur?', a: ['Mit einem Thermometer', 'Mit einem Lineal', 'Mit einer Waage'], x: 'Ein Thermometer zeigt die Temperatur in Grad Celsius an.' },
    { q: 'Welcher Stoff schwimmt auf Wasser?', a: ['Holz', 'Ein Stein', 'Ein Eisennagel'], x: 'Holz hat eine geringere Dichte als Wasser. Darum schwimmt es.' },
    { q: 'Was zieht ein Magnet an?', a: ['Eisen', 'Holz', 'Papier'], x: 'Magnete ziehen Eisen, Nickel und Kobalt an. Holz, Papier und Plastik zieht ein Magnet nicht an.' },
    { q: 'Was solltest du beim Experimentieren tragen, wenn es spritzen kann?', a: ['Eine Schutzbrille', 'Eine Sonnenbrille', 'Gar nichts'], x: 'Eine Schutzbrille schützt die Augen. Beim Experimentieren gilt: erst die Anleitung lesen, dann vorsichtig arbeiten.' }
  ],
  strom: [
    { q: 'Was braucht ein Stromkreis, damit die Lampe leuchtet?', a: ['Eine Stromquelle und geschlossene Kabel', 'Nur eine Lampe', 'Wasser'], x: 'Der Strom muss im Kreis fließen können: von der Batterie durch die Lampe wieder zurück zur Batterie.' },
    { q: 'Wozu dient ein Schalter?', a: ['Er öffnet und schließt den Stromkreis', 'Er macht den Strom stärker', 'Er kühlt die Lampe'], x: 'Ist der Schalter offen, ist der Stromkreis unterbrochen und die Lampe bleibt aus.' },
    { q: 'Welcher Stoff leitet den Strom gut?', a: ['Kupfer', 'Gummi', 'Holz'], x: 'Metalle wie Kupfer leiten den Strom. Gummi und Kunststoff leiten ihn nicht. Man nennt sie Isolatoren.' },
    { q: 'Warum ist um Kabel eine Plastikhülle?', a: ['Sie isoliert und schützt vor Stromschlägen', 'Damit sie bunt aussehen', 'Damit der Strom schneller fließt'], x: 'Kunststoff leitet keinen Strom. Die Hülle schützt uns davor, den Strom zu berühren.' },
    { q: 'Darfst du mit Strom aus der Steckdose experimentieren?', a: ['Nein, das ist lebensgefährlich', 'Ja, wenn man vorsichtig ist', 'Ja, mit nassen Händen'], x: 'Strom aus der Steckdose ist lebensgefährlich. Experimentiere nur mit kleinen Batterien.' },
    { q: 'Was wandelt eine Solarzelle um?', a: ['Licht in elektrischen Strom', 'Wasser in Eis', 'Wind in Licht'], x: 'Solarzellen machen aus Sonnenlicht elektrischen Strom.' },
    { q: 'Was ist ein Kurzschluss?', a: ['Der Strom fließt ohne Gerät direkt zurück', 'Ein sehr kurzes Kabel', 'Eine kaputte Lampe'], x: 'Bei einem Kurzschluss fließt sehr viel Strom, Kabel können heiß werden. Darum gibt es Sicherungen.' },
    { q: 'Wie heißen die beiden Anschlüsse einer Batterie?', a: ['Pluspol und Minuspol', 'Nordpol und Südpol', 'Anfang und Ende'], x: 'Eine Batterie hat einen Pluspol (+) und einen Minuspol (−).' }
  ]
};

// Mathe: Fachbegriffe
window.MATH_TERMS = [
  { q: 'Wie heißt das Gesetz: a + b = b + a?', a: ['Kommutativgesetz', 'Assoziativgesetz', 'Einmaleins', 'Gegenzahl'], x: 'Kommutativgesetz (Vertauschungsgesetz): Bei einer Summe darf man die Summanden vertauschen. Der Wert ändert sich nicht.' },
  { q: 'Wie heißt das Gesetz: (a + b) + c = a + (b + c)?', a: ['Assoziativgesetz', 'Kommutativgesetz', 'Gegenzahl', 'Differenz'], x: 'Assoziativgesetz (Verbindungsgesetz): Bei einer Summe darf man Klammern setzen, umsetzen oder weglassen.' },
  { q: 'Welche Zahlen heißen Summanden?', a: ['Die Zahlen, die man addiert', 'Das Ergebnis einer Plus-Aufgabe', 'Die Zahlen, die man abzieht', 'Das Ergebnis einer Minus-Aufgabe'], x: 'Bei 5 + 14 = 19 sind 5 und 14 die Summanden. 19 ist die Summe.' },
  { q: 'Welche Gegenzahl hat +7?', a: ['−7', '+7', '0', '7 − 7'], x: 'Die Gegenzahl hat denselben Abstand zur Null, aber das andere Vorzeichen. Die Gegenzahl von +7 ist −7.' },
  { q: 'Wie heißt das Ergebnis einer Plus-Aufgabe?', a: ['Summe', 'Differenz', 'Produkt', 'Quotient'], x: 'Beim Addieren (Plus) heißt das Ergebnis Summe. 3 + 4 = 7: 7 ist die Summe.' },
  { q: 'Wie heißt das Ergebnis einer Minus-Aufgabe?', a: ['Differenz', 'Summe', 'Produkt', 'Quotient'], x: 'Beim Subtrahieren (Minus) heißt das Ergebnis Differenz.' },
  { q: 'Wie heißt das Ergebnis einer Mal-Aufgabe?', a: ['Produkt', 'Summe', 'Quotient', 'Differenz'], x: 'Beim Multiplizieren (Mal) heißt das Ergebnis Produkt.' },
  { q: 'Wie heißt das Ergebnis einer Geteilt-Aufgabe?', a: ['Quotient', 'Produkt', 'Summe', 'Differenz'], x: 'Beim Dividieren (Geteilt) heißt das Ergebnis Quotient.' },
  { q: 'Was bedeutet „addieren“?', a: ['Plus rechnen', 'Minus rechnen', 'Mal rechnen'], x: 'Addieren heißt zusammenzählen, also plus rechnen.' },
  { q: 'Was bedeutet „subtrahieren“?', a: ['Minus rechnen', 'Plus rechnen', 'Geteilt rechnen'], x: 'Subtrahieren heißt abziehen, also minus rechnen.' },
  { q: 'Was bedeutet „multiplizieren“?', a: ['Mal rechnen', 'Geteilt rechnen', 'Plus rechnen'], x: 'Multiplizieren heißt mal rechnen.' },
  { q: 'Was bedeutet „dividieren“?', a: ['Geteilt rechnen', 'Mal rechnen', 'Minus rechnen'], x: 'Dividieren heißt teilen, also geteilt rechnen.' },
  { q: 'Wie nennt man Zahlen wie −5 oder −12?', a: ['Negative Zahlen', 'Große Zahlen', 'Gerade Zahlen'], x: 'Zahlen mit einem Minuszeichen davor sind kleiner als null. Man nennt sie negative Zahlen.' },
  { q: 'Welche Zahl ist gerade?', a: ['48', '37', '51', '93'], x: 'Gerade Zahlen kann man ohne Rest durch 2 teilen. Sie enden auf 0, 2, 4, 6 oder 8.' },
  { q: 'Was ist ein rechter Winkel?', a: ['Ein Winkel mit 90 Grad', 'Ein Winkel mit 180 Grad', 'Ein Winkel auf der rechten Seite'], x: 'Ein rechter Winkel hat genau 90 Grad, wie die Ecke eines Blatt Papiers.' },
  { q: 'Wie heißt eine Figur mit vier gleich langen Seiten und vier rechten Winkeln?', a: ['Quadrat', 'Dreieck', 'Kreis'], x: 'Ein Quadrat hat vier gleich lange Seiten und vier rechte Winkel.' }
];

// ---------- Zusätzliche Lesetexte für die Fächer ----------
window.SUBJECT_TEXTS = [
  {
    id: 'm_null', subject: 'mathe', type: 'fact', level: 2, emoji: '0️⃣',
    title: 'Wie die Null zu uns kam',
    pages: [
      'Kannst du dir Mathe ohne die Null vorstellen? Lange Zeit gab es sie in Europa gar nicht. Die Römer schrieben Zahlen mit Buchstaben, zum Beispiel X für zehn.',
      'Die Null wurde in Indien erfunden. Dort schrieb man schon vor über tausend Jahren Zahlen mit zehn Ziffern. Später übernahmen arabische Gelehrte diese Schreibweise.',
      'Im Jahr 1202 schrieb ein Mann aus Italien ein berühmtes Rechenbuch. Er hieß Leonardo Fibonacci. In seinem Buch erklärte er die neuen Ziffern und die Null.',
      'Mit der Null wurde Rechnen viel leichter. Sie zeigt, dass eine Stelle leer ist. So erkennt man sofort den Unterschied zwischen 25, 205 und 250.'
    ],
    questions: [
      { q: 'Wo wurde die Null erfunden?', a: ['In Indien', 'In Rom', 'In Bayern'] },
      { q: 'Wie schrieben die Römer die Zahl zehn?', a: ['Mit dem Buchstaben X', 'Mit einer Null', 'Mit zwei Strichen'] },
      { q: 'Was zeigt die Null in einer Zahl wie 205?', a: ['Dass eine Stelle leer ist', 'Dass die Zahl negativ ist', 'Dass man nicht rechnen darf'] }
    ]
  },
  {
    id: 'm_roem', subject: 'mathe', type: 'fact', level: 2, emoji: '🏛️',
    title: 'Römische Zahlen',
    pages: [
      'Die alten Römer hatten keine Ziffern wie wir. Sie benutzten Buchstaben. I bedeutet eins, V bedeutet fünf und X bedeutet zehn.',
      'Für größere Zahlen gab es noch mehr Zeichen. L steht für fünfzig, C für hundert, D für fünfhundert und M für tausend.',
      'Die Zeichen werden meistens zusammengezählt. XII ist also zehn plus eins plus eins, das ergibt zwölf. Und VI bedeutet sechs.',
      'Steht ein kleines Zeichen vor einem größeren, wird es abgezogen. IV ist fünf minus eins, also vier. Römische Zahlen findest du heute noch auf manchen Uhren.'
    ],
    questions: [
      { q: 'Welche Zahl bedeutet V?', a: ['Fünf', 'Zehn', 'Eins'] },
      { q: 'Was bedeutet XII?', a: ['Zwölf', 'Elf', 'Einundzwanzig'] },
      { q: 'Warum ist IV gleich vier?', a: ['Weil das kleine I vor dem V abgezogen wird', 'Weil I und V zusammengezählt werden', 'Weil V vier bedeutet'] }
    ]
  },
  {
    id: 'n_wirbel', subject: 'nut', type: 'fact', level: 2, emoji: '🦴',
    title: 'Die fünf Klassen der Wirbeltiere',
    pages: [
      'Alle Wirbeltiere haben eine Wirbelsäule. Sie hält den Körper stabil. Forscher teilen die Wirbeltiere in fünf Klassen ein.',
      'Fische leben im Wasser und atmen mit Kiemen. Amphibien wie Frösche beginnen ihr Leben als Kaulquappen im Wasser. Später können sie auch an Land leben.',
      'Reptilien wie Eidechsen und Schlangen haben eine trockene Haut mit Schuppen. Sie legen ihre Eier an Land.',
      'Vögel haben Federn und legen Eier mit einer harten Schale. Säugetiere haben meistens ein Fell. Ihre Jungen trinken Milch bei der Mutter. Auch der Mensch ist ein Säugetier.'
    ],
    questions: [
      { q: 'Was haben alle Wirbeltiere?', a: ['Eine Wirbelsäule', 'Federn', 'Kiemen'] },
      { q: 'Wie beginnen Frösche ihr Leben?', a: ['Als Kaulquappen im Wasser', 'Als Küken im Nest', 'Als kleine Schlangen'] },
      { q: 'Zu welcher Klasse gehört der Mensch?', a: ['Zu den Säugetieren', 'Zu den Reptilien', 'Zu den Vögeln'] }
    ]
  },
  {
    id: 'n_herz', subject: 'nut', type: 'fact', level: 2, emoji: '❤️',
    title: 'Unser Herz: ein Muskel, der nie Pause macht',
    pages: [
      'Lege deine Hand links auf die Brust. Spürst du das Klopfen? Das ist dein Herz. Es ist ungefähr so groß wie deine Faust.',
      'Das Herz ist ein starker Muskel. Es pumpt das Blut durch lange Röhren, die Adern. So kommt das Blut in jeden Teil deines Körpers.',
      'Das Blut bringt Sauerstoff und Nährstoffe zu den Muskeln. Ohne diese Stoffe könntest du nicht laufen, denken oder spielen.',
      'Beim Sport schlägt das Herz schneller, weil die Muskeln mehr Sauerstoff brauchen. Wer sich viel bewegt, trainiert auch sein Herz.'
    ],
    questions: [
      { q: 'Wie groß ist dein Herz ungefähr?', a: ['So groß wie deine Faust', 'So groß wie ein Fußball', 'So klein wie eine Erbse'] },
      { q: 'Wie heißen die Röhren, durch die das Blut fließt?', a: ['Adern', 'Knochen', 'Nerven'] },
      { q: 'Warum schlägt das Herz beim Sport schneller?', a: ['Die Muskeln brauchen mehr Sauerstoff', 'Weil man Angst hat', 'Weil das Herz müde ist'] }
    ]
  },
  {
    id: 'n_wasser', subject: 'nut', type: 'fact', level: 3, emoji: '💧',
    title: 'Wasser kann sich verwandeln',
    pages: [
      'Wasser ist ein besonderer Stoff. Es kann fest, flüssig oder gasförmig sein. Diese Formen nennt man Aggregatzustände.',
      'Im Gefrierschrank wird Wasser bei null Grad Celsius fest. Es wird zu Eis. Holst du das Eis heraus, schmilzt es wieder und wird flüssig.',
      'Im Kochtopf wird Wasser immer heißer. Bei hundert Grad Celsius beginnt es zu sieden. Es wird zu unsichtbarem Wasserdampf.',
      'Auch ohne Kochtopf verdunstet Wasser langsam, zum Beispiel aus Pfützen. Der Wasserdampf steigt nach oben, kühlt ab und bildet Wolken. Dann fällt das Wasser als Regen zurück auf die Erde.'
    ],
    questions: [
      { q: 'Bei wie viel Grad wird Wasser zu Eis?', a: ['Bei null Grad Celsius', 'Bei hundert Grad Celsius', 'Bei zehn Grad Celsius'] },
      { q: 'Was passiert bei hundert Grad Celsius?', a: ['Das Wasser siedet und wird zu Dampf', 'Das Wasser gefriert', 'Nichts'] },
      { q: 'Woraus entstehen Wolken?', a: ['Aus abgekühltem Wasserdampf', 'Aus Rauch', 'Aus Eis vom Nordpol'] }
    ]
  },
  {
    id: 'e_me', subject: 'englisch', lang: 'en', type: 'story', level: 1, emoji: '👋',
    title: 'Hello, I am Tom!',
    pages: [
      'Hello! My name is Tom. I am eleven years old. I live in London with my family.',
      'I have got a little sister. Her name is Emma. She is six years old. She likes cats.',
      'We have got a pet. It is a dog. His name is Max. Max is very funny.',
      'My favourite colour is blue. I like football and pizza. What about you?'
    ],
    questions: [
      { q: 'Wie alt ist Tom?', a: ['Elf Jahre', 'Sechs Jahre', 'Zehn Jahre'] },
      { q: 'Wie heißt Toms Schwester?', a: ['Emma', 'Max', 'Anna'] },
      { q: 'Was ist Max?', a: ['Ein Hund', 'Eine Katze', 'Toms Bruder'] }
    ]
  },
  {
    id: 'e_school', subject: 'englisch', lang: 'en', type: 'story', level: 2, emoji: '🏫',
    title: 'A day at school',
    pages: [
      'Every morning Lisa goes to school by bus. School starts at eight o\'clock.',
      'The first lesson is English. Lisa likes English very much. Her teacher is Mr Brown. He is very nice.',
      'At break Lisa eats a sandwich and an apple. Then she plays with her friends.',
      'After school Lisa goes home. She does her homework. In the evening she reads a book in bed.'
    ],
    questions: [
      { q: 'Wie kommt Lisa zur Schule?', a: ['Mit dem Bus', 'Mit dem Fahrrad', 'Zu Fuß'] },
      { q: 'Welches Fach hat Lisa zuerst?', a: ['Englisch', 'Mathe', 'Sport'] },
      { q: 'Was macht Lisa am Abend?', a: ['Sie liest ein Buch im Bett', 'Sie spielt Fußball', 'Sie geht zur Schule'] }
    ]
  },
  {
    id: 'e_dog', subject: 'englisch', lang: 'en', type: 'story', level: 2, emoji: '🐕',
    title: 'Where is Max?',
    pages: [
      'It is Saturday. The sun is shining. Tom and Emma go to the park with their dog Max.',
      'Max runs and runs. Suddenly he is not there. "Where is Max?" Emma shouts. She is very sad.',
      'Tom looks under the bench. Emma looks behind a big tree. But Max is not there.',
      'Then they hear a bark. Max comes back with a red ball. He wags his tail. Now Emma is happy again.'
    ],
    questions: [
      { q: 'Welcher Tag ist es?', a: ['Samstag', 'Montag', 'Sonntag'] },
      { q: 'Wo sucht Emma?', a: ['Hinter einem großen Baum', 'Unter der Bank', 'Im Haus'] },
      { q: 'Was bringt Max mit?', a: ['Einen roten Ball', 'Einen Stock', 'Einen Schuh'] }
    ]
  }
];
Object.assign(window.EN_GLOSS, {
  saturday: 'Samstag', sun: 'Sonne', shining: 'scheint', park: 'Park', runs: 'rennt', bench: 'Bank', hear: 'hören', shouts: 'ruft', starts: 'beginnt', eight: 'acht',
  mr: 'Herr', brown: 'Brown (Name)', nice: 'nett', tom: 'Tom (Name)', emma: 'Emma (Name)', lisa: 'Lisa (Name)', max: 'Max (Name)', six: 'sechs', cats: 'Katzen',
  pizza: 'Pizza', about: 'über / mit', colour: 'Farbe', book: 'Buch', family: 'Familie', o: '', 'o\'clock': 'Uhr', sandwich: 'belegtes Brot', brother: 'Bruder', big: 'groß'
});
