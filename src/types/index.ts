/**
 * Kulturbrücke — central data models.
 * Every content module (cultures, vocabulary, lessons, quizzes, activities)
 * and every service conforms to these types.
 */

export type Lang = 'de' | 'en';

/** Text that exists in both interface languages. */
export interface Localized {
  de: string;
  en: string;
}

/** The seven cultural categories that structure the whole platform. */
export type CategoryId =
  | 'food'
  | 'festivals'
  | 'family'
  | 'education'
  | 'work'
  | 'etiquette'
  | 'everyday';

export type CountryCode = 'germany' | 'india';

/** Meta information about a category (name, colors, ordering). */
export interface Category {
  id: CategoryId;
  name: Localized;
  tagline: Localized;
  icon: string; // lucide icon name resolved at render time
  accent: 'saffron' | 'forest' | 'gold' | 'clay';
  order: number;
}

/* ------------------------------------------------------------------ images */

export interface ImageAsset {
  src: string;
  alt: Localized;
  attribution?: string;
}

/* ----------------------------------------------------------------- culture */

export type SectionKind = 'prose' | 'list' | 'regions';

export interface ContentSection {
  kind: SectionKind;
  heading: Localized;
  /** For 'prose': paragraphs. For 'list': bullet items. */
  body: Localized;
}

export interface CulturalTopic {
  id: string;
  slug: string;
  category: CategoryId;
  country: CountryCode;
  title: Localized;
  description: Localized;
  introduction: Localized;
  sections: ContentSection[];
  facts: Localized[];
  traditions: Localized[];
  regions?: Localized[];
  images: ImageAsset[];
  relatedVocabularyIds: string[];
  relatedLessonId: string;
  relatedActivityIds: string[];
  relatedComparisonId: string;
}

/* ------------------------------------------------------------- comparison */

export interface ComparisonSide {
  heading: Localized;
  points: Localized[];
}

export interface ExpandableInsight {
  title: Localized;
  detail: Localized;
}

export interface CulturalComparison {
  id: string;
  category: CategoryId;
  germanPerspective: ComparisonSide;
  indianPerspective: ComparisonSide;
  similarities: Localized[];
  differences: Localized[];
  observations: ExpandableInsight[];
  vocabularyIds: string[];
}

/* -------------------------------------------------------------- vocabulary */

export interface VocabularyEntry {
  id: string;
  germanWord: string;
  article?: 'der' | 'die' | 'das' | null;
  plural?: string | null;
  englishMeaning: string;
  exampleGerman: string;
  exampleEnglish: string;
  culturalContext: Localized;
  category: CategoryId;
}

/* ----------------------------------------------------------------- lessons */

export type LessonStepKind =
  | 'discover'
  | 'understand'
  | 'compare'
  | 'learnGerman'
  | 'practice'
  | 'complete';

export interface LessonStep {
  kind: LessonStepKind;
  heading: Localized;
  body: Localized;
}

export interface Lesson {
  id: string;
  category: CategoryId;
  title: Localized;
  summary: Localized;
  difficulty: 'A1' | 'A2';
  steps: LessonStep[];
  relatedVocabularyIds: string[];
  relatedQuizIds: string[];
  relatedActivityIds: string[];
}

/* ------------------------------------------------------------------ quizzes */

export type QuizQuestionType = 'multipleChoice' | 'trueFalse' | 'fillBlank' | 'matching';

export type Difficulty = 'A1' | 'A2' | 'B1';

export interface QuizQuestion {
  id: string;
  quizId: string;           // groups questions into a quiz per category
  category: CategoryId | 'general';
  type: QuizQuestionType;
  difficulty: Difficulty;
  /** Always German — the learning target language. */
  questionGerman: string;
  /** Optional English hint / translation of the question. */
  questionEnglish?: string;
  /** For multipleChoice and trueFalse. */
  options?: string[];
  /** For multipleChoice: index into options. For trueFalse: boolean-ish 'wahr'|'falsch'. */
  correctAnswer?: string | number;
  /** For fillBlank: the missing word(s). */
  expectedAnswer?: string;
  /** For matching: pairs of german↔english. */
  pairs?: { german: string; english: string }[];
  explanation: string;       // English explanation of the correct answer
  explanationDe?: string;
  relatedTopicId?: string;
}

export interface QuizMeta {
  id: string;
  category: CategoryId | 'general';
  title: Localized;
  description: Localized;
}

/* -------------------------------------------------------------- activities */

export type ActivityType = 'situation' | 'matching' | 'sentenceCompletion';

export interface SituationOption {
  text: string;
  appropriate: boolean;
  feedback: string;
}

export interface SituationActivity {
  kind: 'situation';
  scenario: Localized;
  prompt: string; // German question
  options: SituationOption[];
}

export interface MatchingActivity {
  kind: 'matching';
  pairs: { german: string; english: string }[];
}

export interface SentenceCompletionActivity {
  kind: 'sentenceCompletion';
  sentence: string;   // German sentence with a blank "____"
  acceptedAnswers: string[];
}

export type ActivityContent =
  | SituationActivity
  | MatchingActivity
  | SentenceCompletionActivity;

export interface Activity {
  id: string;
  category: CategoryId;
  type: ActivityType;
  title: Localized;
  instructions: Localized;
  content: ActivityContent;
  explanation: Localized;
}

/* ----------------------------------------------------------------- progress */

export interface QuizAttempt {
  quizId: string;
  score: number;      // 0..100
  correct: number;
  total: number;
  completedAt: number; // epoch ms
}

/* -------------------------------------------------------- vocabulary drill */

/**
 * Per-word practice evidence. A word is only "mastered" after repeated
 * successful retrieval — appearing on screen proves nothing.
 */
export interface VocabularyPractice {
  vocabId: string;
  seen: number;
  correct: number;
  wrong: number;
  /** Consecutive correct retrievals, reset by a wrong answer. */
  streak: number;
  lastPracticedAt: number;
}

/* ---------------------------------------------------------------- games */

export type GameId =
  | 'kultur-kampf'
  | 'kulturdetektiv'
  | 'escape-deutschland'
  | 'wortschatz-sprint'
  | 'satzbau'
  | 'kultur-paare'
  | 'alltagssituationen'
  | 'hoer-zu';

/** One playable unit inside a game: a match, a case, a level, a round. */
export interface GameUnitRecord {
  unitId: string;
  bestScore: number;
  attempts: number;
  completed: boolean;
  /** Units the learner may still replay; used for continue/resume. */
  resumable: boolean;
  updatedAt: number;
}

export interface GameRecord {
  gameId: GameId;
  units: GameUnitRecord[];
  lastPlayedAt: number;
}

/* ------------------------------------------------------- pronunciation */

export interface PronunciationPractice {
  soundId: string;
  exercisesDone: number;
  correct: number;
  total: number;
  lastPracticedAt: number;
}

/* ------------------------------------------------------------ scenarios */

export interface ScenarioRecord {
  scenarioId: string;
  completed: boolean;
  bestScore: number;
  attempts: number;
  updatedAt: number;
}

/* ------------------------------------------------------- final challenge */

export type ChallengeSkill =
  | 'vocabulary'
  | 'grammar'
  | 'reading'
  | 'communication'
  | 'culture';

export interface ChallengeSkillResult {
  skill: ChallengeSkill;
  correct: number;
  total: number;
}

export interface ChallengeResult {
  level: 'A1' | 'A2';
  score: number;
  correct: number;
  total: number;
  skills: ChallengeSkillResult[];
  completedAt: number;
}

/* ------------------------------------------------------------- rewards */

export interface XpAward {
  /** Stable event key; awarding the same key twice never grants XP twice. */
  eventId: string;
  amount: number;
  awardedAt: number;
}

/** Catalogue entry for a badge, shown on the achievements page. */
export interface Achievement {
  id: BadgeId;
  title: Localized;
  description: Localized;
  /** Human-readable criterion, e.g. "Complete 5 activities". */
  criterion: Localized;
  /** Icon name resolved at render time. */
  icon: string;
}

/**
 * The single source of truth for badge ids: the runtime list *is* the type, so
 * stored values can be validated against the same list the UI uses.
 */
export const BADGE_IDS = [
  'german-explorer',
  'wortschatz-profi',
  'kulturbruecke',
  'sprachdetektiv',
  'deutschland-entdecker',
  'aussprache-entdecker',
  'kulturkenner',
  'feste-kenner',
  'karten-entdecker',
  'myth-buster',
  'strategie-profi',
] as const;

export type BadgeId = (typeof BADGE_IDS)[number];

/**
 * Extends the original Phase 1 record. Every Phase 2 field was added with a
 * default in `normaliseProgress`, so progress stored by an older build keeps
 * working and is never discarded.
 */
export interface StudentProgress {
  version: number;
  completedLessons: string[];
  learnedVocabulary: string[];
  quizAttempts: QuizAttempt[];
  completedActivities: string[];
  lastVisitedLesson: { lessonId: string; stepIndex: number } | null;
  preferredLang: Lang;
  updatedAt: number;

  /* ---- phase 2 additions (optional when read from storage) ---- */
  /** Total experience points. Never decreases through ordinary play. */
  xp: number;
  /** Event keys that already granted XP — the duplicate-reward guard. */
  xpAwards: XpAward[];
  /** Earned badge ids. */
  earnedBadges: BadgeId[];
  /** Per-word practice evidence. */
  vocabularyPractice: VocabularyPractice[];
  /** One record per game. */
  games: GameRecord[];
  /** Pronunciation practice per sound. */
  pronunciation: PronunciationPractice[];
  /** Scenario simulations. */
  scenarios: ScenarioRecord[];
  /** Cultural map regions visited. */
  visitedRegions: string[];
  /** Festival and food explorer activities completed. */
  completedExplorations: string[];
  /** Myth-vs-reality statements answered. */
  answeredMyths: string[];
  /** Final challenge results, newest last. */
  challengeResults: ChallengeResult[];
}

/* ------------------------------------------------------------------ search */

export type SearchResultType =
  | 'vocabulary'
  | 'culturalTopic'
  | 'lesson'
  | 'comparison'
  | 'activity'
  | 'quiz'
  | 'category'
  | 'game'
  | 'festival'
  | 'food'
  | 'region'
  | 'expression'
  | 'pronunciation'
  | 'scenario';

/* ------------------------------------------------------------- festivals */

export type FestivalCulture = 'germany' | 'india';

export interface Festival {
  id: string;
  name: string;
  nameGerman: string;
  culture: FestivalCulture;
  /** Approximate period, e.g. "December". Never a fabricated exact date. */
  period: Localized;
  description: Localized;
  significance: Localized;
  traditions: Localized[];
  food: Localized;
  vocabularyIds: string[];
  /** Short German reading passage for comprehension practice. */
  readingGerman: string;
  readingEnglish: string;
  comparisonNote: Localized;
  /**
   * Only set when a correctly licensed photograph of *this* festival is
   * available. A photo of a different festival would mislead learners, so the
   * card falls back to a decorative panel instead.
   */
  image?: ImageAsset;
}

/* ---------------------------------------------------------- food explorer */

export interface FoodItem {
  id: string;
  name: string;
  /** German name where the dish has one; otherwise the local name. */
  germanName?: string;
  germanWord?: string;
  culture: FestivalCulture;
  /** Regional context — never presented as a definitive origin. */
  context: Localized;
  description: Localized;
  ingredients: string[];
  germanSentence: string;
  germanSentenceEnglish: string;
  vocabularyIds: string[];
  /** See Festival.image — omitted rather than showing a misleading photo. */
  image?: ImageAsset;
}

/* -------------------------------------------------------------- maps */

export interface MapRegion {
  id: string;
  country: CountryCode;
  name: Localized;
  /** Position on the simplified locator map, in percent. */
  x: number;
  y: number;
  context: Localized;
  foods: Localized[];
  festivals: Localized[];
  languageNotes: Localized;
  vocabularyIds: string[];
  /** A short activity attached to the region. */
  activityId?: string;
}

/* -------------------------------------------------- myths vs reality */

export type MythVerdict = 'reliable' | 'oversimplified' | 'contextDependent';

export interface MythStatement {
  id: string;
  statement: Localized;
  verdict: MythVerdict;
  explanation: Localized;
  germanExample: string;
  germanExampleEnglish: string;
  vocabularyIds: string[];
  topicId?: string;
}

/* ------------------------------------------------------- expressions */

export type FormalityLevel = 'informal' | 'neutral' | 'formal';

export interface GermanExpression {
  id: string;
  expression: string;
  meaning: Localized;
  formality: FormalityLevel;
  situation: Localized;
  dialogue: { speaker: string; line: string }[];
  note: Localized;
  category: ExpressionCategory;
  /** A neutral alternative where the expression is marked or regional. */
  alternative?: { expression: string; note: Localized };
  vocabularyIds: string[];
}

export type ExpressionCategory =
  | 'greetings'
  | 'introductions'
  | 'askingForHelp'
  | 'orderingFood'
  | 'shopping'
  | 'directions'
  | 'university'
  | 'work'
  | 'politeRequests'
  | 'informal'
  | 'reactions';

/* ---------------------------------------------------- pronunciation */

export interface PronunciationSound {
  id: string;
  /** The sound itself, e.g. "ü". */
  symbol: string;
  title: Localized;
  explanation: Localized;
  examples: { word: string; english: string }[];
  /** Words that do NOT contain the sound — used for discrimination tasks. */
  distractors: { word: string; english: string }[];
}

/* --------------------------------------------------------- scenarios */

export interface ScenarioStep {
  id: string;
  /** What the partner says, in German. */
  prompt: string;
  promptEnglish?: string;
  options: ScenarioOption[];
  vocabularyIds: string[];
}

export interface ScenarioOption {
  id: string;
  german: string;
  english: string;
  /** 'good' advances; 'acceptable' advances with a note; 'poor' explains and retries. */
  quality: 'good' | 'acceptable' | 'poor';
  feedback: string;
  nextStepId?: string;
}

export interface Scenario {
  id: string;
  title: Localized;
  context: Localized;
  partner: Localized;
  skills: Localized[];
  steps: ScenarioStep[];
  culturalNote: Localized;
  relatedLessonId: string;
}

/* ------------------------------------------------------------ games data */

export interface GermanChallenge {
  id: string;
  /** Skill practised, used for results and recommendations. */
  skill:
    | 'vocabulary'
    | 'grammar'
    | 'reading'
    | 'communication'
    | 'culture'
    | 'directions'
    | 'sentence';
  difficulty: Difficulty;
  prompt: string;
  promptEnglish?: string;
  options?: string[];
  correctAnswer: number | string;
  /** For sentence-building challenges: the words to arrange. */
  tokens?: string[];
  explanation: string;
  hint?: string;
  vocabularyIds: string[];
  relatedLessonId?: string;
}

export interface SearchResult {
  type: SearchResultType;
  id: string;
  title: string;
  description: string;
  path: string;
}
