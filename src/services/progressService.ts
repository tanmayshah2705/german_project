import type { QuizAttempt, StudentProgress } from '../types';

const STORAGE_KEY = 'kulturbruecke.progress.v1';
const VERSION = 1;

export function createDefaultProgress(): StudentProgress {
  return {
    version: VERSION,
    completedLessons: [],
    learnedVocabulary: [],
    quizAttempts: [],
    completedActivities: [],
    lastVisitedLesson: null,
    preferredLang: 'de',
    updatedAt: Date.now(),
  };
}

type Listener = (progress: StudentProgress) => void;

const listeners = new Set<Listener>();
let cache: StudentProgress | null = null;

/** Injectable storage so tests can run without a browser. */
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const memoryStore = new Map<string, string>();
const fallbackStore: KeyValueStore = {
  getItem: (key) => memoryStore.get(key) ?? null,
  setItem: (key, value) => void memoryStore.set(key, value),
};

function storage(): KeyValueStore {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.getItem(STORAGE_KEY); // probe availability
      return window.localStorage;
    }
  } catch {
    /* private mode or disabled storage */
  }
  return fallbackStore;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

/** Repairs partial/corrupted data instead of failing. */
export function normaliseProgress(raw: unknown): StudentProgress {
  const base = createDefaultProgress();
  if (typeof raw !== 'object' || raw === null) return base;
  const input = raw as Record<string, unknown>;

  const completedLessons = isStringArray(input.completedLessons) ? input.completedLessons : [];
  const learnedVocabulary = isStringArray(input.learnedVocabulary) ? input.learnedVocabulary : [];
  const completedActivities = isStringArray(input.completedActivities)
    ? input.completedActivities
    : [];

  let quizAttempts: QuizAttempt[] = [];
  if (Array.isArray(input.quizAttempts)) {
    quizAttempts = input.quizAttempts.filter(
      (item): item is QuizAttempt =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as QuizAttempt).quizId === 'string' &&
        typeof (item as QuizAttempt).score === 'number' &&
        typeof (item as QuizAttempt).total === 'number',
    );
  }

  let lastVisitedLesson: StudentProgress['lastVisitedLesson'] = null;
  const candidate = input.lastVisitedLesson as { lessonId?: unknown; stepIndex?: unknown } | null;
  if (candidate && typeof candidate.lessonId === 'string') {
    lastVisitedLesson = {
      lessonId: candidate.lessonId,
      stepIndex: typeof candidate.stepIndex === 'number' ? candidate.stepIndex : 0,
    };
  }

  return {
    version: VERSION,
    completedLessons: [...new Set(completedLessons)],
    learnedVocabulary: [...new Set(learnedVocabulary)],
    quizAttempts,
    completedActivities: [...new Set(completedActivities)],
    lastVisitedLesson,
    preferredLang: input.preferredLang === 'en' ? 'en' : 'de',
    updatedAt: typeof input.updatedAt === 'number' ? input.updatedAt : Date.now(),
  };
}

function notify(): void {
  const current = cache as StudentProgress;
  listeners.forEach((listener) => listener(current));
}

function persist(progress: StudentProgress): StudentProgress {
  cache = progress;
  try {
    storage().setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* quota exceeded — keep the in-memory state */
  }
  notify();
  return cache;
}

export function loadProgress(): StudentProgress {
  if (cache) return cache;
  let parsed: unknown = null;
  try {
    const raw = storage().getItem(STORAGE_KEY);
    parsed = raw ? JSON.parse(raw) : null;
  } catch {
    parsed = null;
  }
  cache = normaliseProgress(parsed);
  return cache;
}

export function saveProgress(next: StudentProgress): StudentProgress {
  return persist({ ...next, updatedAt: Date.now() });
}

export function subscribeProgress(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/* ------------------------------- mutations ------------------------------- */

export function completeLesson(lessonId: string): void {
  const progress = loadProgress();
  if (progress.completedLessons.includes(lessonId)) return;
  persist({ ...progress, completedLessons: [...progress.completedLessons, lessonId] });
}

export function setVocabularyLearned(vocabId: string, learned: boolean): void {
  const progress = loadProgress();
  const has = progress.learnedVocabulary.includes(vocabId);
  if (has === learned) return;
  persist({
    ...progress,
    learnedVocabulary: learned
      ? [...progress.learnedVocabulary, vocabId]
      : progress.learnedVocabulary.filter((id) => id !== vocabId),
  });
}

export function recordQuizAttempt(attempt: QuizAttempt): void {
  const progress = loadProgress();
  persist({ ...progress, quizAttempts: [...progress.quizAttempts, attempt] });
}

export function completeActivity(activityId: string): void {
  const progress = loadProgress();
  if (progress.completedActivities.includes(activityId)) return;
  persist({
    ...progress,
    completedActivities: [...progress.completedActivities, activityId],
  });
}

export function setLastVisitedLesson(lessonId: string, stepIndex: number): void {
  const progress = loadProgress();
  if (
    progress.lastVisitedLesson?.lessonId === lessonId &&
    progress.lastVisitedLesson.stepIndex === stepIndex
  ) {
    return;
  }
  persist({ ...progress, lastVisitedLesson: { lessonId, stepIndex } });
}

export function resetProgress(): void {
  persist(createDefaultProgress());
}

/** Clears the in-memory cache — used by tests. */
export function resetServiceCache(): void {
  cache = null;
}
