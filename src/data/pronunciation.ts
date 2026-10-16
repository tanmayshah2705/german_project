import type { PronunciationSound } from '../types';

/**
 * German sounds that cause the most trouble for learners whose first language
 * is not German. Every example is a common A1–A2 word and is spelled correctly;
 * the explanations describe the *sound*, not a spelling rule the learner has to
 * memorise first.
 *
 * `distractors` deliberately do NOT contain the sound — they are used for
 * "which word has the sound?" discrimination tasks.
 */
export const pronunciationSounds: PronunciationSound[] = [
  {
    id: 'sound-ae',
    symbol: 'ä',
    title: { de: 'Der Umlaut ä', en: 'The umlaut ä' },
    explanation: {
      de: 'ä klingt ähnlich wie das deutsche „e“ in „Bett“ — kurz und offen in „Männer“, lang und hell in „Käse“. Es ist nicht das englische „a“ in „cat“.',
      en: 'The German ä sounds like the e in “bed” — short and open in “Männer”, long and bright in “Käse”. It is not the English a in “cat”.',
    },
    examples: [
      { word: 'Mädchen', english: 'girl' },
      { word: 'Käse', english: 'cheese' },
      { word: 'spät', english: 'late' },
      { word: 'Bär', english: 'bear' },
      { word: 'zählen', english: 'to count' },
    ],
    distractors: [
      { word: 'Mutter', english: 'mother' },
      { word: 'Kuchen', english: 'cake' },
      { word: 'Buch', english: 'book' },
    ],
  },
  {
    id: 'sound-oe',
    symbol: 'ö',
    title: { de: 'Der Umlaut ö', en: 'The umlaut ö' },
    explanation: {
      de: 'Für ö sagst du „e“ und rundest gleichzeitig die Lippen. Kein englischer Laut trifft es genau; französisch „deux“ kommt nah heran.',
      en: 'For ö, say “e” and round your lips at the same time. No English sound matches exactly; French “deux” comes close.',
    },
    examples: [
      { word: 'schön', english: 'beautiful' },
      { word: 'möchten', english: 'would like' },
      { word: 'hören', english: 'to hear' },
      { word: 'Köln', english: 'Cologne' },
      { word: 'größer', english: 'bigger' },
    ],
    distractors: [
      { word: 'schon', english: 'already' },
      { word: 'Boot', english: 'boat' },
      { word: 'Konto', english: 'account' },
    ],
  },
  {
    id: 'sound-ue',
    symbol: 'ü',
    title: { de: 'Der Umlaut ü', en: 'The umlaut ü' },
    explanation: {
      de: 'ü ist ein „i“ mit gerundeten Lippen. In „über“ und „fünf“ ist es kurz und gespannt — nicht das englische „u“ in „cup“.',
      en: 'ü is an “i” made with rounded lips. In “über” and “fünf” it is short and tense — not the English u in “cup”.',
    },
    examples: [
      { word: 'über', english: 'over / about' },
      { word: 'fünf', english: 'five' },
      { word: 'müde', english: 'tired' },
      { word: 'Bücher', english: 'books' },
      { word: 'grün', english: 'green' },
    ],
    distractors: [
      { word: 'unter', english: 'under' },
      { word: 'Pullover', english: 'sweater' },
      { word: 'Mutter', english: 'mother' },
    ],
  },
  {
    id: 'sound-ch-ich',
    symbol: 'ch (ich)',
    title: { de: 'ch nach i und e', en: 'ch after i and e' },
    explanation: {
      de: 'Nach i, e, ä, ö, ü und nach Konsonanten klingt ch weich — wie ein leises Zischen vorn im Mund: „ich“, „nicht“, „Milch“. Es ist nicht das englische „ch“ in „cheese“.',
      en: 'After i, e, ä, ö, ü and after consonants, ch is soft — a quiet hiss made far forward: “ich”, “nicht”, “Milch”. It is not the English ch of “cheese”.',
    },
    examples: [
      { word: 'ich', english: 'I' },
      { word: 'nicht', english: 'not' },
      { word: 'Milch', english: 'milk' },
      { word: 'Kirche', english: 'church' },
      { word: 'euch', english: 'you (plural)' },
    ],
    distractors: [
      { word: 'kalt', english: 'cold' },
      { word: 'Kind', english: 'child' },
      { word: 'gut', english: 'good' },
    ],
  },
  {
    id: 'sound-ch-ach',
    symbol: 'ch (ach)',
    title: { de: 'ch nach a, o und u', en: 'ch after a, o and u' },
    explanation: {
      de: 'Nach a, o und u wird ch hinten im Rachen gebildet — rauer, wie ein Räuspern: „ach“, „Buch“, „Nacht“.',
      en: 'After a, o and u, ch is made at the back of the throat — rougher, like a gentle clearing of the throat: “ach”, “Buch”, “Nacht”.',
    },
    examples: [
      { word: 'Buch', english: 'book' },
      { word: 'Nacht', english: 'night' },
      { word: 'machen', english: 'to make / do' },
      { word: 'Kuchen', english: 'cake' },
      { word: 'auch', english: 'also' },
    ],
    distractors: [
      { word: 'ich', english: 'I' },
      { word: 'Milch', english: 'milk' },
      { word: 'Kirche', english: 'church' },
    ],
  },
  {
    id: 'sound-sch',
    symbol: 'sch',
    title: { de: 'Das sch', en: 'The sch sound' },
    explanation: {
      de: 'sch klingt wie das englische „sh“ in „ship“: „Schule“, „Fisch“, „Tisch“.',
      en: 'sch sounds like the English sh in “ship”: “Schule”, “Fisch”, “Tisch”.',
    },
    examples: [
      { word: 'Schule', english: 'school' },
      { word: 'Fisch', english: 'fish' },
      { word: 'Tisch', english: 'table' },
      { word: 'schön', english: 'beautiful' },
      { word: 'Schwester', english: 'sister' },
    ],
    distractors: [
      { word: 'sagen', english: 'to say' },
      { word: 'Sohn', english: 'son' },
      { word: 'sitzen', english: 'to sit' },
    ],
  },
  {
    id: 'sound-r',
    symbol: 'r',
    title: { de: 'Das deutsche r', en: 'The German r' },
    explanation: {
      de: 'Im Deutschen wird r oft hinten gesprochen (wie ein leises Reiben), nicht gerollt wie im Spanischen. Nach einem Vokal wird r oft zu einem schwachen „a“: „Brot“ deutlich, „Uhr“ → „Ua“.',
      en: 'German r is often produced at the back of the mouth, not rolled as in Spanish. After a vowel it becomes a weak “a” sound: “Brot” keeps a clear r, while “Uhr” sounds like “ua”.',
    },
    examples: [
      { word: 'rot', english: 'red' },
      { word: 'Brot', english: 'bread' },
      { word: 'Straße', english: 'street' },
      { word: 'Lehrer', english: 'teacher' },
      { word: 'Uhr', english: 'clock / o’clock' },
    ],
    distractors: [
      { word: 'laut', english: 'loud' },
      { word: 'lassen', english: 'to leave' },
      { word: 'Licht', english: 'light' },
    ],
  },
  {
    id: 'sound-z',
    symbol: 'z',
    title: { de: 'Das z ist „ts“', en: 'z sounds like “ts”' },
    explanation: {
      de: 'Deutsches z wird immer als „ts“ gesprochen: „Zeit“ = „tsait“, „Zug“ = „tsuk“. Nicht wie das englische „z“ in „zoo“.',
      en: 'German z is always pronounced “ts”: “Zeit” = “tsait”, “Zug” = “tsook”. It is never the English z of “zoo”.',
    },
    examples: [
      { word: 'Zeit', english: 'time' },
      { word: 'Zug', english: 'train' },
      { word: 'zehn', english: 'ten' },
      { word: 'Zahl', english: 'number' },
      { word: 'sitzen', english: 'to sit' },
    ],
    distractors: [
      { word: 'Sonne', english: 'sun' },
      { word: 'Salz', english: 'salt' },
      { word: 'sagen', english: 'to say' },
    ],
  },
  {
    id: 'sound-ei',
    symbol: 'ei',
    title: { de: 'ei — ein Doppellaut', en: 'ei — a diphthong' },
    explanation: {
      de: 'ei wird wie „ai“ gesprochen: „Zeit“, „meine“, „drei“. Vorsicht: ie ist genau umgekehrt (langes i).',
      en: 'ei sounds like “ai”: “Zeit”, “meine”, “drei”. Careful: ie is the opposite — a long i.',
    },
    examples: [
      { word: 'Zeit', english: 'time' },
      { word: 'meine', english: 'my (feminine)' },
      { word: 'drei', english: 'three' },
      { word: 'Eis', english: 'ice cream' },
      { word: 'arbeiten', english: 'to work' },
    ],
    distractors: [
      { word: 'sieben', english: 'seven' },
      { word: 'Brief', english: 'letter' },
      { word: 'vier', english: 'four' },
    ],
  },
  {
    id: 'sound-ie',
    symbol: 'ie',
    title: { de: 'ie — ein langes i', en: 'ie — a long i' },
    explanation: {
      de: 'ie ist kein Doppellaut, sondern ein langes i: „sieben“ = „siiiben“, „Brief“ = „briif“. Verwechsle es nicht mit ei.',
      en: 'ie is not a diphthong but a long i: “sieben” = “zee-ben” with a long i, “Brief” = “breef”. Do not confuse it with ei.',
    },
    examples: [
      { word: 'sieben', english: 'seven' },
      { word: 'Brief', english: 'letter' },
      { word: 'liegen', english: 'to lie' },
      { word: 'viel', english: 'much' },
      { word: 'Spiel', english: 'game' },
    ],
    distractors: [
      { word: 'Zeit', english: 'time' },
      { word: 'meine', english: 'my (feminine)' },
      { word: 'Eis', english: 'ice cream' },
    ],
  },
];

const soundById = new Map(pronunciationSounds.map((sound) => [sound.id, sound]));

export function getPronunciationSound(id: string): PronunciationSound | undefined {
  return soundById.get(id);
}
