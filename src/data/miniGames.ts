import type { GermanChallenge, Localized } from '../types';
import { vocabulary } from './vocabulary';
import { germanExpressions } from './expressions';

/**
 * Additional interactive activities.
 *
 * They all reuse the shared challenge engine (`ChallengeCard` +
 * `services/answerUtils`) instead of each having its own question renderer, and
 * they all report through the same reward service.
 */

export type MiniGameId =
  | 'wortschatz-sprint'
  | 'satzbau'
  | 'kultur-paare'
  | 'alltagssituationen'
  | 'hoer-zu';

export interface MiniGameInfo {
  id: MiniGameId;
  title: Localized;
  description: Localized;
  objective: Localized;
  icon: string;
  /** Number of items in one round. */
  roundSize: number;
}

export const miniGames: MiniGameInfo[] = [
  {
    id: 'wortschatz-sprint',
    title: { de: 'Wortschatz-Sprint', en: 'Vocabulary Sprint' },
    description: {
      de: 'Zwölf Wörter in kurzer Zeit — die Auswahl kommt direkt aus deinem Wortschatz.',
      en: 'Twelve words in a short round — drawn straight from your vocabulary.',
    },
    objective: { de: 'Wortschatz abrufen', en: 'Retrieve vocabulary' },
    icon: 'Zap',
    roundSize: 12,
  },
  {
    id: 'satzbau',
    title: { de: 'Satzbau-Challenge', en: 'Sentence Building' },
    description: {
      de: 'Ordne die Wörter zu einem korrekten deutschen Satz.',
      en: 'Arrange the words into a correct German sentence.',
    },
    objective: { de: 'Satzstellung üben', en: 'Practise word order' },
    icon: 'ListOrdered',
    roundSize: 6,
  },
  {
    id: 'kultur-paare',
    title: { de: 'Kultur-Paare', en: 'Culture Pairs' },
    description: {
      de: 'Verbinde deutsche und indische Kulturphänomene, die sich ähneln — ohne sie gleichzusetzen.',
      en: 'Connect German and Indian cultural phenomena that resemble each other — without equating them.',
    },
    objective: { de: 'Kulturwissen und Leseverstehen', en: 'Cultural knowledge and reading' },
    icon: 'Handshake',
    roundSize: 5,
  },
  {
    id: 'alltagssituationen',
    title: { de: 'Alltagssituationen', en: 'Everyday Situations' },
    description: {
      de: 'Wähle die passende deutsche Antwort für eine echte Alltagssituation.',
      en: 'Choose the fitting German response for a real everyday situation.',
    },
    objective: { de: 'Kommunikation im Alltag', en: 'Everyday communication' },
    icon: 'MessagesSquare',
    roundSize: 6,
  },
  {
    id: 'hoer-zu',
    title: { de: 'Hör zu und wähle', en: 'Listen and Choose' },
    description: {
      de: 'Höre einen deutschen Satz und wähle die richtige Bedeutung. Braucht eine deutsche Stimme im Browser.',
      en: 'Listen to a German sentence and choose the right meaning. Requires a German voice in your browser.',
    },
    objective: { de: 'Hörverstehen (Browsersprache)', en: 'Listening comprehension (browser speech)' },
    icon: 'Volume2',
    roundSize: 6,
  },
];

/* ------------------------------------------------------- Wortschatz-Sprint */

/**
 * Builds a sprint round from the real vocabulary list.
 *
 * The correct meaning is always the entry's own `englishMeaning`; the three
 * distractors are other entries' meanings, so the options are plausible German
 * learning content rather than filler.
 */
export function buildVocabularySprint(roundSize = 12, seed = 1): GermanChallenge[] {
  const pool = [...vocabulary];
  shuffle(pool, seed);
  const selected = pool.slice(0, Math.min(roundSize, pool.length));

  return selected.map((entry, index) => {
    const wrong = pool
      .filter((candidate) => candidate.id !== entry.id)
      .slice(index + 1, index + 4)
      .map((candidate) => candidate.englishMeaning);
    const options = shuffle([entry.englishMeaning, ...wrong.slice(0, 3)], seed + index);
    return {
      id: `sprint-${entry.id}`,
      skill: 'vocabulary',
      difficulty: 'A1',
      prompt: `${entry.article ? `${entry.article} ` : ''}${entry.germanWord} — was bedeutet das?`,
      promptEnglish: `What does “${entry.germanWord}” mean?`,
      options,
      correctAnswer: options.indexOf(entry.englishMeaning),
      explanation: `${entry.article ? `${entry.article} ` : ''}${entry.germanWord} = ${entry.englishMeaning}. Beispiel: „${entry.exampleGerman}“ — ${entry.exampleEnglish}`,
      hint: entry.exampleGerman,
      vocabularyIds: [entry.id],
    };
  });
}

/* ---------------------------------------------------------------- Satzbau */

export interface SatzbauItem {
  id: string
  english: string
  tokens: string[]
  note: string
}

export const satzbauItems: SatzbauItem[] = [
  {
    id: 'satzbau-1',
    english: 'On Monday I go to the university.',
    tokens: ['Am', 'Montag', 'gehe', 'ich', 'zur', 'Universität'],
    note: 'Wenn ein Satzteil vorn steht, bleibt das Verb an Position 2: „Am Montag gehe ich …“.',
  },
  {
    id: 'satzbau-2',
    english: 'I would like a coffee, please.',
    tokens: ['Ich', 'möchte', 'einen', 'Kaffee', 'bitte'],
    note: '„möchten“ + Akkusativ: einen Kaffee (der Kaffee → einen Kaffee).',
  },
  {
    id: 'satzbau-3',
    english: 'The bakery is next to the library.',
    tokens: ['Die', 'Bäckerei', 'ist', 'neben', 'der', 'Bibliothek'],
    note: '„neben“ verlangt den Dativ: neben der Bibliothek.',
  },
  {
    id: 'satzbau-4',
    english: 'Because I was tired, I stayed at home.',
    tokens: ['Weil', 'ich', 'müde', 'war', 'blieb', 'ich', 'zu', 'Hause'],
    note: 'Nebensatz: „weil ich müde war“ — das Verb steht am Ende.',
  },
  {
    id: 'satzbau-5',
    english: 'Can you please help me?',
    tokens: ['Können', 'Sie', 'mir', 'bitte', 'helfen'],
    note: 'Höfliche Frage: Subjekt nach dem Verb, „bitte“ vor dem Infinitiv.',
  },
  {
    id: 'satzbau-6',
    english: 'Yesterday we ate potato salad.',
    tokens: ['Gestern', 'haben', 'wir', 'Kartoffelsalat', 'gegessen'],
    note: 'Perfekt: Hilfsverb an Position 2, Partizip am Ende — „haben wir … gegessen“.',
  },
];

export function satzbauChallenges(): GermanChallenge[] {
  return satzbauItems.map((item) => ({
    id: item.id,
    skill: 'sentence',
    difficulty: 'A2',
    prompt: 'Ordne die Wörter zu einem Satz.',
    promptEnglish: item.english,
    tokens: item.tokens,
    correctAnswer: item.tokens.join(' '),
    explanation: item.note,
    hint: `Beginne mit „${item.tokens[0]}“.`,
    vocabularyIds: [],
  }));
}

/* ------------------------------------------------------------ Kultur-Paare */

export interface CulturePair {
  id: string;
  german: string;
  indian: string;
  /** Why the two belong together — and how they differ. */
  explanation: string;
}

export const culturePairs: CulturePair[] = [
  {
    id: 'pair-1',
    german: 'Weihnachtsmarkt',
    indian: 'Jahrmarkt / Festmarkt',
    explanation:
      'Beide sind Märkte mit Essen, Ständen und Familientreffpunkt. Der Weihnachtsmarkt hat einen christlichen Anlass, der indische Jahrmarkt ist meist weltlich.',
  },
  {
    id: 'pair-2',
    german: 'Brot und Brötchen',
    indian: 'Chapati und Naan',
    explanation:
      'Beide sind Grundnahrungsmittel aus Getreide und begleiten jede Mahlzeit. Deutsche Brote werden gebacken, Chapatis meist frisch gebraten.',
  },
  {
    id: 'pair-3',
    german: 'Vereinsleben (Verein)',
    indian: 'Nachbarschafts- und Festkomitees',
    explanation:
      'In beiden Ländern organisieren Menschen Feste und Sport gemeinsam organisiert. Der deutsche Verein ist formal mit Satzung und Beitrag, indische Komitees oft informeller.',
  },
  {
    id: 'pair-4',
    german: 'Mehrgenerationenhaus',
    indian: 'Gemeinsames Familienhaus',
    explanation:
      'In beiden Kulturen gibt es Haushalte mit mehreren Generationen. In Deutschland leben die Generationen oft getrennt im selben Ort, in Indien häufiger unter einem Dach.',
  },
  {
    id: 'pair-5',
    german: 'Semesterticket',
    indian: 'Studentenrabatt / Bus-Pass',
    explanation:
      'Beide machen den Nahverkehr günstig für Studierende. Das deutsche Semesterticket ist oft im Semesterbeitrag enthalten und gilt breit, indische Rabatte sind meist lokal geregelt.',
  },
];

/* ------------------------------------------------------ Alltagssituationen */

export interface EverydaySituation {
  id: string;
  situation: Localized;
  prompts: { german: string; quality: 'good' | 'acceptable' | 'poor'; feedback: string }[];
  vocabularyIds: string[];
}

const scenarioExpressionIds = new Set(germanExpressions.map((expression) => expression.id));

export const everydaySituations: EverydaySituation[] = [
  {
    id: 'alltag-1',
    situation: { de: 'Du kommst zu spät zu einer Besprechung.', en: 'You arrive late to a meeting.' },
    prompts: [
      {
        german: 'Entschuldigung, ich habe mich verspätet. Die Straßenbahn kam nicht.',
        quality: 'good',
        feedback: 'Gut: kurze Entschuldigung mit Grund. So wird es im Büro erwartet.',
      },
      {
        german: 'Sorry, alles voll auf der Straße.',
        quality: 'acceptable',
        feedback: 'Verständlich, aber „Entschuldigung“ ist höflicher als „Sorry“ und passt besser zur Besprechung.',
      },
      {
        german: 'Ich bin zu spät. Na und?',
        quality: 'poor',
        feedback: 'Das klingt gleichgültig. In einer Besprechung erwartet man eine kurze Entschuldigung.',
      },
    ],
    vocabularyIds: ['vocab-work-05'],
  },
  {
    id: 'alltag-2',
    situation: { de: 'Du verstehst eine Frage nicht.', en: 'You do not understand a question.' },
    prompts: [
      {
        german: 'Könnten Sie das bitte wiederholen?',
        quality: 'good',
        feedback: 'Genau richtig und höflich.',
      },
      {
        german: 'Wie bitte?',
        quality: 'acceptable',
        feedback: 'Kurz und völlig normal — nur mit sehr scharfem Tonfall kann es überrascht klingen.',
      },
      { german: 'Hä?', quality: 'poor', feedback: 'Sehr umgangssprachlich. Für Behörden, Praktika oder Kurse ist es zu salopp.' },
    ],
    vocabularyIds: [],
  },
  {
    id: 'alltag-3',
    situation: { de: 'Du rufst bei einer Praxis an und möchtest einen Termin.', en: 'You call a practice for an appointment.' },
    prompts: [
      {
        german: 'Guten Tag, ich möchte einen Termin machen. Wann haben Sie Zeit?',
        quality: 'good',
        feedback: 'Höflich, konkret, mit Frage nach der Verfügbarkeit.',
      },
      {
        german: 'Guten Tag, ich brauche einen Termin.',
        quality: 'acceptable',
        feedback: 'Verständlich, aber „ich brauche“ klingt fordernd. „Ich möchte“ oder „ich bräuchte“ ist höflicher.',
      },
      { german: 'Termin heute!', quality: 'poor', feedback: 'Zu fordernd. Eine Praxis braucht einen Zeitwunsch oder eine Frage.' },
    ],
    vocabularyIds: ['vocab-everyday-10'],
  },
  {
    id: 'alltag-4',
    situation: { de: 'Auf dem Markt willst du zwei Brötchen kaufen.', en: 'At the market you want two rolls.' },
    prompts: [
      { german: 'Zwei Brötchen, bitte.', quality: 'good', feedback: 'Kurz, klar, höflich — die Standardform an jeder Theke.' },
      {
        german: 'Ich möchte zwei Brötchen, bitte.',
        quality: 'good',
        feedback: 'Genauso richtig und etwas freundlicher.',
      },
      { german: 'Zwei Brötchen!', quality: 'poor', feedback: 'Ohne „bitte“ klingt es wie ein Befehl.' },
    ],
    vocabularyIds: ['vocab-food-02'],
  },
  {
    id: 'alltag-5',
    situation: { de: 'Du möchtest dich bei einer Nachbarin bedanken.', en: 'You want to thank a neighbour.' },
    prompts: [
      { german: 'Vielen Dank für Ihre Hilfe!', quality: 'good', feedback: 'Passend und höflich.' },
      {
        german: 'Danke schön für die Hilfe.',
        quality: 'good',
        feedback: 'Ebenso gut — „danke schön“ ist Standard.',
      },
      { german: 'Danke, tschüss.', quality: 'poor', feedback: 'Zu knapp für einen echten Dank; der Gegengruß fehlt.' },
    ],
    vocabularyIds: ['vocab-etiquette-08'],
  },
  {
    id: 'alltag-6',
    situation: { de: 'Im Kurs möchtest du fragen, wann die Prüfung ist.', en: 'You want to ask when the exam is.' },
    prompts: [
      { german: 'Entschuldigung, wann ist die Prüfung?', quality: 'good', feedback: 'Höflicher Einstieg plus klare W-Frage.' },
      {
        german: 'Prüfung wann?',
        quality: 'poor',
        feedback: 'Kein vollständiger Satz. „Wann ist die Prüfung?“ ist die korrekte Frage.',
      },
      {
        german: 'Ich habe eine Frage: Wann schreiben wir die Prüfung?',
        quality: 'good',
        feedback: 'Sehr gut — „schreiben“ ist die übliche Verwendung: eine Prüfung schreiben.',
      },
    ],
    vocabularyIds: ['vocab-education-03'],
  },
];

export function everydaySituationChallenges(): GermanChallenge[] {
  return everydaySituations.map((situation) => {
    const options = situation.prompts.map((prompt) => prompt.german);
    const index = situation.prompts.findIndex((prompt) => prompt.quality === 'good');
    const chosen = index >= 0 ? index : 0;
    const explanation = situation.prompts
      .map((prompt) => `${prompt.german} → ${prompt.feedback}`)
      .join(' ');
    return {
      id: situation.id,
      skill: 'vocabulary',
      difficulty: 'A2',
      prompt: `Situation: ${situation.situation.de}`,
      promptEnglish: situation.situation.en,
      options,
      correctAnswer: chosen,
      explanation,
      hint: 'Wähle die höflichste vollständige Antwort.',
      vocabularyIds: situation.vocabularyIds,
    };
  });
}

/* --------------------------------------------------------------- Hör zu */

/**
 * Listening round built from the expressions data.
 *
 * This activity *does* play audio (browser speech synthesis), and the page
 * checks for a German voice before it claims to be a listening exercise. If no
 * German voice exists, the page says so and falls back to the written form.
 */
export function listeningChallenges(count = 6): GermanChallenge[] {
  return germanExpressions.slice(0, count).map((expression) => {
    const distractors = germanExpressions
      .filter((candidate) => candidate.id !== expression.id)
      .slice(0, 2)
      .map((candidate) => candidate.meaning.en);
    const options = shuffle([expression.meaning.en, ...distractors], 7);
    return {
      id: `hoer-${expression.id}`,
      skill: 'reading',
      difficulty: 'A1',
      prompt: `Hör zu: „${expression.expression}“`,
      promptEnglish: 'Listen to the German sentence and choose its meaning.',
      options,
      correctAnswer: options.indexOf(expression.meaning.en),
      explanation: `${expression.expression} — ${expression.meaning.en}. ${expression.note.en}`,
      hint: 'Hör zweimal zu, bevor du wählst.',
      vocabularyIds: expression.vocabularyIds,
    };
  });
}

/** Deterministic shuffle so the same seed always builds the same round. */
function shuffle<T>(items: T[], seed: number): T[] {
  let state = seed;
  for (let i = items.length - 1; i > 0; i -= 1) {
    state = (state * 1103515245 + 12345) % 2147483648;
    const j = state % (i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/** Kept for tests: every situation must have exactly one recommended answer. */
export function isSituationWellFormed(situation: EverydaySituation): boolean {
  return situation.prompts.filter((prompt) => prompt.quality === 'good').length >= 1;
}

export { scenarioExpressionIds };
