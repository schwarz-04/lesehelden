// Zauberlehrling – Fächer der Zauberschule
// Jedes Fach ist ein eigener Turm mit eigener Geschichte und eigenen Kapiteln.
// Neues Fach: Kapitel im gleichen Format wie CHAPTERS in story.js anlegen (eigene, eindeutige Kapitel-IDs,
// z. B. 'en1', 'en2' …), Generatoren in GEN ergänzen und hier ready: true setzen.
window.SUBJECTS = [
  { id: 'mathe', n: 'Mathe', e: '🔢', tower: 'Rechenturm', topic: 'Rechengesetze', bg: ['#4b2f8f', '#7d4fc9'],
    d: 'Kommutativ- und Assoziativgesetz, Klammern setzen, geschickt rechnen',
    ready: true, chapters: window.CHAPTERS, prolog: window.PROLOG, epilog: window.EPILOG,
    crystal: 'Zahlenkristall', cert: { title: 'Zaubermeister der Rechengesetze', line: 'Kommutativgesetz · Assoziativgesetz · Klammern setzen · geschickt rechnen' } },
  { id: 'englisch', n: 'Englisch', e: '🇬🇧', tower: 'Sprachenwüste', topic: 'Vokabeln, Grammatik und Lesen', bg: ['#b8823e', '#e0b25c'],
    d: 'In der Sprachenwüste sind die englischen Wörter im Sand verweht. Vokabeln, Grammatik und Lesen, Unit für Unit.',
    ready: true, chapters: window.EN_CHAPTERS, areas: window.EN_AREAS, prolog: window.EN_PROLOG, epilog: [],
    crystal: 'Sprachkristall', cert: { title: 'Sprachmeister', line: 'Vokabeln · Grammatik · Lesen' } },
  { id: 'deutsch', n: 'Deutsch', e: '📜', tower: 'Wörterturm', topic: 'Bald verfügbar', bg: ['#5a2f2f', '#9a4f3f'],
    d: 'Im Wörterturm sind die Buchstaben durcheinander geraten. Rechtschreibung, Wortarten und Sätze.', ready: false },
  { id: 'nut', n: 'Natur und Technik', e: '🔬', tower: 'Kräuterlabor', topic: 'Bald verfügbar', bg: ['#1f5b45', '#2f8f63'],
    d: 'Im Kräuterlabor wachsen magische Pflanzen. Lebewesen, Körper, Stoffe und Strom.', ready: false }
];
