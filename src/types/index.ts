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

export interface StudentProgress {
  version: number;
  completedLessons: string[];
  learnedVocabulary: string[];
  quizAttempts: QuizAttempt[];
  completedActivities: string[];
  lastVisitedLesson: { lessonId: string; stepIndex: number } | null;
  preferredLang: Lang;
  updatedAt: number;
}

/* ------------------------------------------------------------------ search */

export type SearchResultType =
  | 'vocabulary'
  | 'culturalTopic'
  | 'lesson'
  | 'comparison'
  | 'activity'
  | 'quiz'
  | 'category';

export interface SearchResult {
  type: SearchResultType;
  id: string;
  title: string;
  description: string;
  path: string;
}
