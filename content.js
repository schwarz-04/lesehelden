// Lesehelden – Inhalte: Texte, Quizfragen und Spielmaterial
// Jede Seite (page) ist ein kurzer Abschnitt von 2–4 Sätzen, damit die Kinder in kleinen Häppchen lesen.
// level: 1 = leicht, 2 = mittel, 3 = schwerer

window.SERIES = {
  id: 'buecher',
  title: 'Das Geheimnis der leeren Bücher',
  emoji: '📖',
  stations: ['Bücherei', 'Rabennest', 'Stadtpark', 'Hafen', 'Kran', 'Leseecke']
};

window.TEXTS = [
  // ---------- Serie: Das Geheimnis der leeren Bücher ----------
  {
    id: 'k1', series: 'buecher', chapter: 1, type: 'story', level: 1, emoji: '📚',
    title: 'Kapitel 1: Die leeren Seiten',
    pages: [
      'Mia liebt den Montag. Am Montag geht sie nach der Schule in die Stadtbücherei. Dort wartet schon ihr bester Freund Can.',
      'Heute ist etwas anders. Frau Lindner, die Bibliothekarin, sitzt traurig an ihrem Tisch. Vor ihr liegt ein dickes Buch.',
      '„Schaut mal“, sagt Frau Lindner leise. Sie schlägt das Buch auf. Die Seiten sind weiß. Kein einziges Wort steht darauf.',
      'Can nimmt ein zweites Buch aus dem Regal. Auch hier sind alle Seiten leer. „Das gibt es doch nicht!“, ruft er.',
      'Da hört Mia ein Krächzen. Oben auf dem Regal sitzt ein schwarzer Rabe. Er legt den Kopf schief und schaut sie an.',
      '„Ihr müsst die Wörter zurückholen“, krächzt der Rabe. „Sonst bleiben alle Bücher für immer leer.“ Mia und Can starren sich an. Ein Rabe, der sprechen kann?'
    ],
    questions: [
      { q: 'Wohin geht Mia am Montag?', a: ['In die Stadtbücherei', 'Ins Schwimmbad', 'Zum Fußballtraining'] },
      { q: 'Was ist mit den Büchern passiert?', a: ['Die Seiten sind leer', 'Die Bücher sind nass', 'Die Bücher sind zerrissen'] },
      { q: 'Wer spricht am Ende mit den Kindern?', a: ['Ein Rabe', 'Frau Lindner', 'Ein Hund'] }
    ]
  },
  {
    id: 'k2', series: 'buecher', chapter: 2, type: 'story', level: 1, emoji: '🐦',
    title: 'Kapitel 2: Kolja, der Rabe',
    pages: [
      'Der Rabe fliegt auf Mias Schulter. „Ich heiße Kolja“, sagt er. „Ich wohne schon seit hundert Jahren in dieser Bücherei.“',
      '„Und was ist mit den Wörtern passiert?“, fragt Can. Kolja plustert seine Federn auf. „Ein Dieb hat sie gestohlen. Man nennt ihn den Wortfresser.“',
      '„Der Wortfresser sammelt die Wörter in einem Sack“, erklärt Kolja. „Dann versteckt er sie überall in der Stadt.“',
      'Mia überlegt. „Wie finden wir die Wörter wieder?“ Kolja zeigt mit dem Schnabel auf den Boden. Dort liegt ein kleiner Zettel.',
      'Auf dem Zettel steht ein Rätsel: „Wo Enten schwimmen und Kinder spielen, findet ihr den ersten Teil.“ Can grinst. „Das ist leicht. Das ist der Stadtpark!“',
      '„Dann los!“, ruft Mia. Sie packt ihren Rucksack. Kolja flattert voraus, und die beiden Kinder rennen hinterher.'
    ],
    questions: [
      { q: 'Wie heißt der Rabe?', a: ['Kolja', 'Karl', 'Kalle'] },
      { q: 'Was macht der Wortfresser mit den Wörtern?', a: ['Er versteckt sie in der Stadt', 'Er isst sie auf', 'Er schreibt sie in ein Heft'] },
      { q: 'Wo suchen die Kinder zuerst?', a: ['Im Stadtpark', 'Am Bahnhof', 'In der Schule'] }
    ]
  },
  {
    id: 'k3', series: 'buecher', chapter: 3, type: 'story', level: 1, emoji: '🦆',
    title: 'Kapitel 3: Im Stadtpark',
    pages: [
      'Im Stadtpark ist viel los. Ein Mann führt seinen Hund aus. Zwei Mädchen fahren Skateboard. Am Teich schnattern die Enten.',
      '„Wo sollen wir suchen?“, fragt Can. Mia schaut sich um. Da entdeckt sie etwas Glitzerndes im Schilf am Ufer.',
      'Vorsichtig zieht Mia es heraus. Es ist ein kleines Glas. Darin schwirren Buchstaben herum wie winzige Glühwürmchen.',
      '„Das sind die Wörter aus dem ersten Buch!“, krächzt Kolja aufgeregt. „Gut gemacht, Mia!“ Can klatscht in die Hände.',
      'Unter dem Glas klebt ein neuer Zettel. Can liest vor: „Wo die Schiffe schlafen und die Möwen schreien, wartet der zweite Teil.“',
      '„Der Hafen!“, rufen Mia und Can gleichzeitig. Doch plötzlich raschelt es im Gebüsch. Ein Schatten huscht davon.'
    ],
    questions: [
      { q: 'Wo findet Mia das Glas?', a: ['Im Schilf am Ufer', 'Unter einer Bank', 'In einem Mülleimer'] },
      { q: 'Was ist in dem Glas?', a: ['Buchstaben', 'Wasser', 'Süßigkeiten'] },
      { q: 'Wohin müssen die Kinder als Nächstes?', a: ['Zum Hafen', 'In den Zoo', 'Nach Hause'] }
    ]
  },
  {
    id: 'k4', series: 'buecher', chapter: 4, type: 'story', level: 2, emoji: '⚓',
    title: 'Kapitel 4: Der Schatten am Hafen',
    pages: [
      'Am nächsten Tag fahren Mia und Can mit dem Fahrrad zum Hafen. Es riecht nach Salz und Fisch. Große Schiffe schaukeln auf dem Wasser.',
      'Kolja landet auf einem dicken Seil. „Passt auf“, warnt er. „Der Wortfresser ist bestimmt in der Nähe.“',
      'Hinter einem Stapel Kisten hören die Kinder ein leises Schmatzen. Can schleicht näher. Dann bleibt er wie erstarrt stehen.',
      'Auf einer Kiste sitzt ein kleines, graues Wesen. Es hat riesige Ohren und einen runden Bauch. In seinen Pfoten hält es einen Sack voller Buchstaben.',
      '„Halt!“, ruft Mia. Das Wesen erschrickt. Es lässt den Sack fallen und klettert blitzschnell auf einen Kran.',
      'Der Sack ist aufgeplatzt. Hunderte Buchstaben flattern heraus. Wie ein Schwarm fliegen sie zurück in Richtung Bücherei.'
    ],
    questions: [
      { q: 'Wie kommen die Kinder zum Hafen?', a: ['Mit dem Fahrrad', 'Mit dem Bus', 'Mit dem Boot'] },
      { q: 'Wie sieht der Wortfresser aus?', a: ['Klein und grau mit großen Ohren', 'Groß und grün mit Hörnern', 'Wie ein Pirat mit Augenklappe'] },
      { q: 'Was passiert mit den Buchstaben aus dem Sack?', a: ['Sie fliegen zurück zur Bücherei', 'Sie fallen ins Wasser', 'Der Wortfresser isst sie auf'] }
    ]
  },
  {
    id: 'k5', series: 'buecher', chapter: 5, type: 'story', level: 2, emoji: '🏗️',
    title: 'Kapitel 5: Ein trauriges Geheimnis',
    pages: [
      'Der Wortfresser sitzt oben auf dem Kran und schnieft. Mia wundert sich. „Warum weint er denn?“, fragt sie leise.',
      'Kolja fliegt zu ihm hinauf. Nach einer Weile kommt er zurück. „Er heißt Fips“, sagt der Rabe. „Und er ist gar nicht böse.“',
      '„Fips kann nicht lesen“, erklärt Kolja. „Die anderen lachen über ihn. Er dachte, wenn er die Wörter sammelt, gehören sie endlich auch ihm.“',
      'Mia schluckt. Sie weiß genau, wie sich das anfühlt. Früher war Lesen für sie auch schwer. Die Buchstaben sind oft durcheinander getanzt.',
      '„Fips!“, ruft Mia nach oben. „Wörter kann man nicht stehlen. Aber man kann sie lernen. Ich zeige dir, wie es geht!“',
      'Langsam klettert Fips den Kran herunter. Er wischt sich die Tränen ab. „Wirklich?“, fragt er mit piepsiger Stimme. Mia nickt und lächelt.'
    ],
    questions: [
      { q: 'Warum hat Fips die Wörter gesammelt?', a: ['Weil er nicht lesen kann', 'Weil er Hunger hatte', 'Weil er reich werden wollte'] },
      { q: 'Warum versteht Mia den kleinen Fips so gut?', a: ['Lesen war für sie früher auch schwer', 'Sie kennt Fips schon lange', 'Sie hat auch große Ohren'] },
      { q: 'Was möchte Mia tun?', a: ['Fips das Lesen beibringen', 'Fips bestrafen', 'Die Polizei rufen'] }
    ]
  },
  {
    id: 'k6', series: 'buecher', chapter: 6, type: 'story', level: 2, emoji: '🏅',
    title: 'Kapitel 6: Die Lesehelden',
    pages: [
      'Ab jetzt treffen sich Mia, Can, Kolja und Fips jeden Montag in der Bücherei. Frau Lindner hat ihnen eine gemütliche Leseecke eingerichtet.',
      'Fips übt jeden Tag. Zuerst liest er nur kurze Wörter. Dann klatscht er die Silben mit: Ba-na-ne, Scho-ko-la-de, Dra-chen-flie-ger.',
      'Manchmal stolpert Fips noch über ein Wort. Dann liest er es einfach noch einmal. Mit jedem Mal geht es ein bisschen leichter.',
      'Nach ein paar Wochen liest Fips sein erstes ganzes Buch. Es handelt von einem Raben, der in einer Bücherei wohnt. Kolja ist sehr stolz.',
      'Alle Bücher haben ihre Wörter zurück. Frau Lindner strahlt. „Ihr seid echte Lesehelden“, sagt sie und schenkt jedem einen goldenen Anstecker.',
      'Und Fips? Der sammelt jetzt keine Wörter mehr. Er sammelt Geschichten. Und die liest er jedem vor, der sie hören will.'
    ],
    questions: [
      { q: 'Wann treffen sich die Freunde?', a: ['Jeden Montag', 'Jeden Sonntag', 'Nur in den Ferien'] },
      { q: 'Was macht Fips, wenn er über ein Wort stolpert?', a: ['Er liest es noch einmal', 'Er gibt auf', 'Er wirft das Buch weg'] },
      { q: 'Was sammelt Fips jetzt?', a: ['Geschichten', 'Wörter', 'Steine'] }
    ]
  },

  // ---------- Lustige Geschichten ----------
  {
    id: 'opa', type: 'story', level: 1, emoji: '🤖',
    title: 'Opa und der Staubsauger-Roboter',
    pages: [
      'Opa hat zum Geburtstag einen Staubsauger-Roboter bekommen. Der Roboter ist rund und flach. Er fährt ganz allein durch die Wohnung.',
      'Opa traut dem Ding nicht. „Der guckt mich so komisch an“, brummt er. Dabei hat der Roboter gar keine Augen.',
      'Am ersten Tag saugt der Roboter Opas Socke ein. Am zweiten Tag jagt er die Katze durchs Wohnzimmer. Die Katze faucht und springt auf den Schrank.',
      'Am dritten Tag ist der Roboter verschwunden. Alle suchen ihn. Endlich findet Opa ihn im Garten. Er steckt im Blumenbeet fest und brummt leise.',
      'Opa lacht laut. „Du bist ja genauso neugierig wie ich!“ Seitdem nennt er den Roboter Herbert. Und Herbert darf jeden Abend neben Opa fernsehen.'
    ],
    questions: [
      { q: 'Was saugt der Roboter am ersten Tag ein?', a: ['Eine Socke', 'Einen Schlüssel', 'Ein Bonbon'] },
      { q: 'Wo findet Opa den Roboter?', a: ['Im Blumenbeet', 'Unter dem Bett', 'Im Kühlschrank'] },
      { q: 'Wie nennt Opa den Roboter?', a: ['Herbert', 'Robbi', 'Brummi'] }
    ]
  },
  {
    id: 'waschbaer', type: 'story', level: 1, emoji: '🦝',
    title: 'Das Geräusch im Schullandheim',
    pages: [
      'Die Klasse 5b ist im Schullandheim. In der ersten Nacht hören Jonas und Leo ein seltsames Geräusch: Kratz, kratz, kratz.',
      '„Ein Gespenst!“, flüstert Leo und zieht die Decke über den Kopf. Jonas ist mutiger. Er nimmt seine Taschenlampe und schleicht zur Tür.',
      'Im Flur ist es dunkel. Das Kratzen kommt aus der Küche. Jonas hält den Atem an und leuchtet durch den Türspalt.',
      'Auf dem Küchentisch sitzt ein Waschbär! Er hat die Keksdose geöffnet. Genüsslich futtert er einen Schokokeks.',
      'Am nächsten Morgen erzählen die Jungen alles beim Frühstück. Die ganze Klasse lacht. Und die Kekse? Die werden ab jetzt gut versteckt.'
    ],
    questions: [
      { q: 'Was denkt Leo, als er das Geräusch hört?', a: ['Dass es ein Gespenst ist', 'Dass es regnet', 'Dass Jonas schnarcht'] },
      { q: 'Woher kommt das Kratzen?', a: ['Aus der Küche', 'Aus dem Keller', 'Vom Dach'] },
      { q: 'Wer sitzt auf dem Küchentisch?', a: ['Ein Waschbär', 'Eine Katze', 'Der Lehrer'] }
    ]
  },
  {
    id: 'elfmeter', type: 'story', level: 2, emoji: '🥅',
    title: 'Lina und der wichtigste Elfmeter',
    pages: [
      'Lina ist die Torhüterin der Fußball-AG. Heute ist das Finale gegen die Nachbarschule. Nach dem Spiel steht es unentschieden. Jetzt gibt es Elfmeterschießen.',
      'Linas Knie zittern. Auf der anderen Seite steht Tom. Er ist der beste Schütze der ganzen Schule. Alle sagen, dass er nie danebenschießt.',
      'Lina atmet tief ein. Ihre Trainerin hat ihr einen Trick verraten: „Schau nicht auf den Ball. Schau auf das Standbein. Es zeigt dir die Ecke.“',
      'Tom läuft an. Sein Standbein zeigt nach links. Lina springt in die linke Ecke, so weit sie kann. Ihre Finger berühren den Ball.',
      'Der Ball prallt gegen den Pfosten und rollt ins Aus. Gehalten! Die ganze Mannschaft stürmt auf Lina zu. Sogar Tom klatscht ihr anerkennend ab.'
    ],
    questions: [
      { q: 'Welche Aufgabe hat Lina in der Mannschaft?', a: ['Sie ist Torhüterin', 'Sie ist Trainerin', 'Sie ist Schiedsrichterin'] },
      { q: 'Worauf soll Lina laut ihrer Trainerin schauen?', a: ['Auf das Standbein', 'Auf den Ball', 'Auf die Zuschauer'] },
      { q: 'Was macht Tom am Ende?', a: ['Er klatscht Lina ab', 'Er weint', 'Er geht wütend nach Hause'] }
    ]
  },

  // ---------- Sachtexte ----------
  {
    id: 'oktopus', type: 'fact', level: 2, emoji: '🐙',
    title: 'Der Oktopus: ein schlaues Tier',
    pages: [
      'Der Oktopus lebt im Meer. Er hat acht lange Arme. An jedem Arm sitzen viele Saugnäpfe. Damit kann er tasten und sogar schmecken.',
      'Ein Oktopus hat drei Herzen. Sein Blut ist nicht rot, sondern blau. Das klingt seltsam, ist aber wahr.',
      'Oktopusse sind sehr schlau. Im Aquarium haben manche gelernt, Gläser aufzuschrauben. Sie finden auch den Weg durch ein Labyrinth.',
      'Wenn ein Feind kommt, hat der Oktopus viele Tricks. Er kann seine Farbe ändern und sich tarnen. Oder er spritzt eine dunkle Tintenwolke ins Wasser und schwimmt schnell davon.'
    ],
    questions: [
      { q: 'Wie viele Herzen hat ein Oktopus?', a: ['Drei', 'Eins', 'Acht'] },
      { q: 'Welche Farbe hat sein Blut?', a: ['Blau', 'Rot', 'Grün'] },
      { q: 'Was macht ein Oktopus bei Gefahr?', a: ['Er spritzt Tinte ins Wasser', 'Er bellt laut', 'Er gräbt sich im Sand ein Haus'] }
    ]
  },
  {
    id: 'bienen', type: 'fact', level: 2, emoji: '🐝',
    title: 'Warum Bienen tanzen',
    pages: [
      'Bienen können nicht sprechen wie wir. Trotzdem verraten sie sich gegenseitig, wo es leckeres Futter gibt. Dafür tanzen sie!',
      'Hat eine Biene viele Blüten entdeckt, fliegt sie zurück in den Bienenstock. Dort tanzt sie auf der Wabe. Die anderen Bienen schauen genau zu.',
      'Liegt das Futter ganz nah, tanzt die Biene im Kreis. Ist es weiter weg, macht sie einen Schwänzeltanz. Dabei wackelt sie mit dem Hinterleib und läuft eine Acht.',
      'Die Richtung des Tanzes zeigt, wo die Blüten liegen. Je länger die Biene schwänzelt, desto weiter ist der Weg. So finden die anderen das Futter ganz ohne Landkarte.'
    ],
    questions: [
      { q: 'Wie verraten Bienen, wo es Futter gibt?', a: ['Sie tanzen', 'Sie summen ein Lied', 'Sie malen eine Karte'] },
      { q: 'Wie tanzt die Biene, wenn das Futter ganz nah ist?', a: ['Im Kreis', 'In einer Acht', 'Gar nicht'] },
      { q: 'Was zeigt die Länge des Schwänzeltanzes?', a: ['Wie weit der Weg ist', 'Wie alt die Biene ist', 'Wie spät es ist'] }
    ]
  },
  {
    id: 'hunde', type: 'fact', level: 2, emoji: '🐕',
    title: 'Die Supernase der Hunde',
    pages: [
      'Die Nase eines Hundes ist ein echtes Wunderwerk. Ein Mensch hat etwa fünf Millionen Riechzellen. Ein Schäferhund hat über 200 Millionen!',
      'Hunde riechen mit dem linken und dem rechten Nasenloch getrennt. So merken sie, aus welcher Richtung ein Geruch kommt.',
      'Deshalb helfen Hunde vielen Menschen. Rettungshunde suchen nach verschütteten Personen. Spürhunde am Flughafen finden versteckte Dinge in Koffern.',
      'Manche Hunde merken sogar, wenn ihr Mensch krank wird. Sie riechen die Veränderung, lange bevor man etwas sieht.'
    ],
    questions: [
      { q: 'Wer hat mehr Riechzellen?', a: ['Ein Schäferhund', 'Ein Mensch', 'Beide gleich viele'] },
      { q: 'Wozu helfen Hunde am Flughafen?', a: ['Sie finden versteckte Dinge in Koffern', 'Sie tragen das Gepäck', 'Sie fliegen das Flugzeug'] },
      { q: 'Warum riechen Hunde mit beiden Nasenlöchern getrennt?', a: ['Um die Richtung eines Geruchs zu erkennen', 'Damit sie besser niesen können', 'Weil eins immer schläft'] }
    ]
  },
  {
    id: 'iss', type: 'fact', level: 3, emoji: '🚀',
    title: 'Leben auf der Raumstation ISS',
    pages: [
      'Hoch über der Erde fliegt die Internationale Raumstation, kurz ISS. Sie ist ungefähr so groß wie ein Fußballfeld. Dort leben und arbeiten Astronautinnen und Astronauten.',
      'Die ISS rast sehr schnell um die Erde. Für eine Runde braucht sie nur etwa 90 Minuten. Deshalb sehen die Menschen dort jeden Tag ungefähr 16 Sonnenaufgänge.',
      'In der Raumstation schwebt alles. Auch Wasser fliegt als kleine Kugel durch die Luft. Zum Schlafen kuscheln sich die Astronauten in einen Schlafsack, der an der Wand befestigt ist.',
      'Im All werden die Muskeln schnell schwach. Deshalb treiben alle jeden Tag etwa zwei Stunden Sport. Sie trainieren zum Beispiel auf einem Laufband, an dem sie sich mit Gurten festschnallen.'
    ],
    questions: [
      { q: 'Wie lange braucht die ISS für eine Runde um die Erde?', a: ['Etwa 90 Minuten', 'Einen ganzen Tag', 'Eine Woche'] },
      { q: 'Wie schlafen die Astronauten?', a: ['In einem Schlafsack an der Wand', 'In einem normalen Bett', 'Sie schlafen gar nicht'] },
      { q: 'Warum treiben sie jeden Tag Sport?', a: ['Damit die Muskeln nicht schwach werden', 'Weil ihnen langweilig ist', 'Weil sie sonst wegfliegen'] }
    ]
  },
  {
    id: 'vulkane', type: 'fact', level: 3, emoji: '🌋',
    title: 'Vulkane: Feuer aus der Erde',
    pages: [
      'Tief unter unseren Füßen ist es sehr heiß. Dort ist das Gestein so heiß, dass es schmilzt. Dieses flüssige Gestein heißt Magma.',
      'Manchmal drückt das Magma nach oben. Es sucht sich einen Weg durch Risse in der Erde. Wenn es oben herauskommt, bricht ein Vulkan aus.',
      'Sobald das Magma an der Oberfläche ist, nennt man es Lava. Lava ist oft über 1000 Grad heiß. Sie fließt den Berg hinunter und wird langsam fest.',
      'Auch in Deutschland gab es früher Vulkane, zum Beispiel in der Eifel. Dort findet man heute runde Seen in alten Vulkankratern. Man nennt sie Maare.'
    ],
    questions: [
      { q: 'Wie heißt das flüssige Gestein unter der Erde?', a: ['Magma', 'Lava', 'Sand'] },
      { q: 'Wie nennt man es, wenn es oben herauskommt?', a: ['Lava', 'Magma', 'Kies'] },
      { q: 'Was sind Maare?', a: ['Runde Seen in alten Vulkankratern', 'Hohe Berge aus Eis', 'Kleine Fische in der Eifel'] }
    ]
  }
];

// ---------- Spielmaterial ----------

// Blitzwörter: ähnlich aussehende Wörter. Das erste Wort einer Gruppe ist nicht automatisch das Zielwort.
window.BLITZ = [
  ['Hose', 'Rose', 'Dose', 'Hase'], ['Maus', 'Haus', 'Laus', 'Mais'], ['Tasse', 'Tasche', 'Taste', 'Kasse'],
  ['Wald', 'Welt', 'Wild', 'Wand'], ['Kind', 'Rind', 'Wind', 'Kino'], ['Buch', 'Bach', 'Bauch', 'Busch'],
  ['Tanne', 'Kanne', 'Panne', 'Wanne'], ['Ball', 'Bad', 'Bank', 'Band'], ['Nase', 'Name', 'Nähe', 'Vase'],
  ['Sonne', 'Tonne', 'Sinne', 'Sorge'], ['Mond', 'Mund', 'Mode', 'Monat'], ['Hund', 'Hand', 'Hemd', 'Huhn'],
  ['Fisch', 'Tisch', 'frisch', 'Fleisch'], ['Brot', 'Boot', 'Bote', 'Brett'], ['Löwe', 'Möwe', 'Löhne', 'Lehre'],
  ['Regen', 'Rasen', 'Rosen', 'Reisen'], ['Kirche', 'Kirsche', 'Kiste', 'Küche'], ['Blume', 'Blase', 'Blüte', 'Bluse'],
  ['Schule', 'Schale', 'Schuhe', 'Spule'], ['Straße', 'Strafe', 'Strähne', 'Strauß'], ['Garten', 'Karten', 'Gärten', 'warten'],
  ['Fenster', 'finster', 'Felsen', 'Förster'], ['Zucker', 'Zacken', 'Zecke', 'Zunge'], ['Leiter', 'leiser', 'leider', 'Lieder'],
  ['Wiese', 'Riese', 'Weise', 'Wiege'], ['Kuchen', 'Küche', 'Kugel', 'Kachel'], ['Ende', 'Ente', 'Erde', 'Ecke'],
  ['Bauer', 'Mauer', 'Bauch', 'Dauer'], ['Tiger', 'Tiere', 'Ziege', 'Tinte'], ['Drache', 'Rache', 'Sprache', 'Drama'],
  ['Bücherei', 'Bäckerei', 'Malerei', 'Bücher'], ['Schokolade', 'Schublade', 'Schaukel', 'Schokoriegel'],
  ['Krokodil', 'Kokosnuss', 'Krokus', 'Kronkorken'], ['Schwimmbad', 'Schwamm', 'Schwan', 'schwimmen'],
  ['Geburtstag', 'Geschenk', 'Gebirge', 'Gespenst'], ['Taschenlampe', 'Taschengeld', 'Tannenzapfen', 'Tischlampe']
];

// Silben-Baumeister: Wörter mit Silbengrenzen (|)
window.SILBEN = [
  'Ba|na|ne', 'Scho|ko|la|de', 'Kro|ko|dil', 'Te|le|fon', 'Ka|nin|chen', 'Dra|chen', 'Pa|pa|gei', 'Fuß|ball',
  'Kin|der|gar|ten', 'E|le|fant', 'Gi|raf|fe', 'Schmet|ter|ling', 'Ap|fel', 'Fens|ter', 'Lö|wen|zahn', 'A|ben|teu|er',
  'Raum|schiff', 'Ge|burts|tag', 'Re|gen|bo|gen', 'Ma|the|ma|tik', 'Com|pu|ter', 'Bü|che|rei', 'Pi|ra|ten|schiff',
  'Spa|ghet|ti', 'Zi|tro|ne', 'Him|bee|re', 'Schild|krö|te', 'Pin|gu|in', 'Me|lo|ne', 'Ka|rot|te', 'Ka|pi|tän',
  'Ra|ke|te', 'Ro|bo|ter', 'Zau|be|rer', 'Ta|schen|lam|pe', 'Was|ser|fall', 'O|ze|an', 'Py|ra|mi|de', 'Ok|to|pus',
  'Vul|kan', 'Fe|der|ball', 'Ham|bur|ger', 'Ka|rus|sell', 'Dschun|gel', 'Gei|ge', 'Tram|po|lin', 'Ach|ter|bahn'
];

// Stolpersätze: In jedem Satz steckt ein Wort, das nicht hineinpasst.
window.STOLPER = [
  ['Am Morgen putze ich mir die Zähne Wolke gründlich.', 'Wolke'],
  ['Der Hund Gabel bellt den Briefträger an.', 'Gabel'],
  ['Wir fahren im Sommer Kissen an das Meer.', 'Kissen'],
  ['Meine Oma backt einen leckeren Schraube Apfelkuchen.', 'Schraube'],
  ['Die Katze schläft Rakete auf dem Sofa.', 'Rakete'],
  ['Im Winter fällt oft Banane Schnee vom Himmel.', 'Banane'],
  ['Nach der Schule mache ich Pinguin meine Hausaufgaben.', 'Pinguin'],
  ['Der Bäcker verkauft frische Lampe Brötchen und Brezeln.', 'Lampe'],
  ['Im Zoo sehen wir Giraffen Kühlschrank und Zebras.', 'Kühlschrank'],
  ['Mein Bruder spielt am Nachmittag Gurke Gitarre.', 'Gurke'],
  ['Die Lehrerin schreibt Tomate an die Tafel.', 'Tomate'],
  ['Wir essen heute Nudeln Schuh mit Tomatensoße.', 'Schuh'],
  ['Der Vogel baut ein Nest Teppich im Baum.', 'Teppich'],
  ['Am Wochenende gehen wir Hammer ins Kino.', 'Hammer'],
  ['Lena liest ein spannendes Buch Würstchen über Piraten.', 'Würstchen'],
  ['Das Flugzeug landet Kaktus pünktlich am Flughafen.', 'Kaktus'],
  ['Im Herbst fallen die bunten Pfanne Blätter von den Bäumen.', 'Pfanne'],
  ['Papa repariert das kaputte Erdbeere Fahrrad im Keller.', 'Erdbeere'],
  ['Die Kinder bauen Sofa einen großen Schneemann.', 'Sofa'],
  ['Mein Hamster rennt in Laterne seinem Laufrad.', 'Laterne'],
  ['Wir gehen jeden Dienstag Ananas zum Schwimmtraining.', 'Ananas'],
  ['Der Mond leuchtet hell Socke am Nachthimmel.', 'Socke'],
  ['Oma trinkt ihren Kaffee Bleistift mit viel Milch.', 'Bleistift'],
  ['Die Feuerwehr Kuchen löscht das brennende Haus.', 'Kuchen'],
  ['Im Sommer essen wir gern Regenschirm Eis am See.', 'Regenschirm'],
  ['Die Fische schwimmen Koffer im klaren Wasser.', 'Koffer'],
  ['Mein Freund hat heute Schaufel Geburtstag und feiert eine Party.', 'Schaufel'],
  ['Der Bus hält Elefant direkt vor unserer Schule.', 'Elefant'],
  ['Der Rabe sitzt Gitarre oben auf dem Dach.', 'Gitarre'],
  ['Can trinkt ein Glas Zahnbürste kalten Orangensaft.', 'Zahnbürste']
];

// Stimmt oder Quatsch? [Satz, wahr?, Stufe]
window.WAHR = [
  ['Fische leben im Wasser.', true, 1], ['Im Winter ist es meistens kalt.', true, 1], ['Eine Woche hat sieben Tage.', true, 1],
  ['Bananen sind gelb.', true, 1], ['Vögel haben Federn.', true, 1], ['Mit einer Schere kann man schneiden.', true, 1],
  ['Die Sonne geht am Morgen auf.', true, 1], ['Ein Jahr hat zwölf Monate.', true, 1], ['Kühe geben Milch.', true, 1],
  ['Ein Fußball ist rund.', true, 1], ['Mit den Ohren kann man hören.', true, 1], ['Frischer Schnee ist weiß.', true, 1],
  ['Eine Giraffe hat einen langen Hals.', true, 1], ['Bienen machen Honig.', true, 1], ['Nachts sieht man oft Sterne.', true, 1],
  ['Ein Dreieck hat drei Ecken.', true, 1], ['Im Kühlschrank ist es kalt.', true, 1], ['Pinguine können nicht fliegen.', true, 1],
  ['Äpfel wachsen an Bäumen.', true, 1], ['Ein Pferd hat vier Beine.', true, 1], ['Feuer ist heiß.', true, 1],
  ['Nach dem Sonntag kommt der Montag.', true, 1], ['Ein Schiff fährt auf dem Wasser.', true, 1],
  ['Ein Auto hat zwanzig Räder.', false, 1], ['Elefanten sind kleiner als Mäuse.', false, 1], ['Eine Katze kann bellen.', false, 1],
  ['Fische klettern gern auf Bäume.', false, 1], ['Man isst Suppe mit einer Gabel.', false, 1], ['Der Mond ist aus Käse.', false, 1],
  ['Schweine können fliegen.', false, 1], ['Eine Stunde hat zehn Minuten.', false, 1], ['Mit der Nase kann man hören.', false, 1],
  ['Hunde legen Eier.', false, 1], ['Ein Kreis hat vier Ecken.', false, 1], ['Schnecken sind schneller als Autos.', false, 1],
  ['Kühe leben im Meer.', false, 1], ['Ein Tisch kann laufen.', false, 1], ['Eis ist heiß.', false, 1],
  ['Ein Baby ist älter als seine Oma.', false, 1], ['Bananen wachsen im Kühlschrank.', false, 1],
  ['Wenn es regnet, wird die Straße nass.', true, 2], ['Eine Brille hilft manchen Menschen, besser zu sehen.', true, 2],
  ['Wer im Winter draußen spielt, sollte eine warme Jacke anziehen.', true, 2], ['Wenn man Wasser einfriert, wird daraus Eis.', true, 2],
  ['Ein Oktopus hat acht Arme und lebt im Meer.', true, 2], ['Bevor man über die Straße geht, sollte man nach links und rechts schauen.', true, 2],
  ['Weil Pinguine Hitze lieben, leben sie in der Wüste.', false, 2], ['Wenn man eine Pflanze nie gießt, wächst sie besonders gut.', false, 2],
  ['Ein Fahrrad fährt am schnellsten, wenn die Reifen platt sind.', false, 2], ['Am Nordpol ist es so heiß, dass niemand Schuhe braucht.', false, 2],
  ['Wer sich die Zähne nie putzt, bekommt davon besonders weiße Zähne.', false, 2], ['Wenn die Sonne untergeht, beginnt der Morgen.', false, 2]
];

// Wörter-Trenner: Sätze ohne Leerzeichen
window.TRENNER = [
  'Der Hund bellt laut.', 'Mia liest ein Buch.', 'Die Sonne scheint hell.', 'Wir spielen im Garten.', 'Der Ball rollt ins Tor.',
  'Opa trinkt gern Tee.', 'Die Katze jagt eine Maus.', 'Ich esse einen Apfel.', 'Im Wald wohnt ein Fuchs.', 'Can fährt mit dem Rad.',
  'Heute ist das Wetter schön.', 'Der Rabe sitzt auf dem Dach.', 'Wir backen einen Kuchen.', 'Das Schiff fährt aufs Meer.',
  'Der Igel schläft im Laub.', 'Lena malt ein Bild.', 'Am Abend leuchten die Sterne.', 'Mein Bruder spielt Fußball.',
  'Die Kinder lachen laut.', 'Der Zug kommt gleich an.'
];

// Sammel-Wesen für das Ei-System
window.CREATURES = [
  { id: 'c1', e: '🐉', n: 'Silbo', r: 1 }, { id: 'c2', e: '🦊', n: 'Flinki', r: 1 }, { id: 'c3', e: '🐼', n: 'Bambus', r: 1 },
  { id: 'c4', e: '🦉', n: 'Professor Uhu', r: 1 }, { id: 'c5', e: '🐙', n: 'Tinti', r: 1 }, { id: 'c6', e: '🐢', n: 'Turbo', r: 1 },
  { id: 'c7', e: '🦋', n: 'Flatter', r: 1 }, { id: 'c8', e: '🐬', n: 'Delfina', r: 1 }, { id: 'c9', e: '🐧', n: 'Pingo', r: 1 },
  { id: 'c10', e: '🦔', n: 'Stachel', r: 1 }, { id: 'c11', e: '🐸', n: 'Quaki', r: 1 }, { id: 'c12', e: '🐝', n: 'Summsi', r: 1 },
  { id: 'c13', e: '🦁', n: 'Leo Brüll', r: 2 }, { id: 'c14', e: '🦜', n: 'Plappi', r: 2 }, { id: 'c15', e: '🐨', n: 'Koko', r: 2 },
  { id: 'c16', e: '🦦', n: 'Otto Otter', r: 2 }, { id: 'c17', e: '🦩', n: 'Rosalie', r: 2 }, { id: 'c18', e: '🐳', n: 'Blubb', r: 2 },
  { id: 'c19', e: '🦖', n: 'Rexi', r: 2 }, { id: 'c20', e: '🦄', n: 'Glitzer', r: 3 }, { id: 'c21', e: '🐲', n: 'Wortdrache', r: 3 },
  { id: 'c22', e: '👾', n: 'Pixel', r: 3 }, { id: 'c23', e: '🤖', n: 'Herbert', r: 3 }, { id: 'c24', e: '🐦', n: 'Kolja', r: 3 }
];

window.PAUSE_IDEAS = [
  'Steh auf und mach 10 Hampelmänner!', 'Streck dich ganz groß wie eine Giraffe.', 'Kreise 5-mal deine Schultern nach hinten.',
  'Hüpfe 10-mal auf einem Bein.', 'Schau 20 Sekunden aus dem Fenster in die Ferne.', 'Atme 5-mal tief ein und langsam wieder aus.',
  'Klatsche deinen Namen in Silben.', 'Mach dich ganz klein wie eine Maus und dann ganz groß.'
];
