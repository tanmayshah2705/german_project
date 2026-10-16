import { BADGE_IDS } from '../types';
import type {
  BadgeId,
  ChallengeResult,
  GameId,
  GameRecord,
  GameUnitRecord,
  PronunciationPractice,
  QuizAttempt,
  ScenarioRecord,
  StudentProgress,
  VocabularyPractice,
} from '../types';

/** Current storage key. */
const STORAGE_KEY = 'kulturbruecke.progress.v2';
/**
 * Key used by the Phase 1 build. It is read once and then left untouched, so
 * existing learners keep every lesson, word and quiz they had already
 * completed and an older build can still be opened without losing data.
 */
const LEGACY_STORAGE_KEY = 'kulturbruecke.progress.v1';
const VERSION = 2;

/** Consecutive correct retrievals required before a word counts as mastered. */
export const MASTERY_STREAK = 2;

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
    xp: 0,
    xpAwards: [],
    earnedBadges: [],
    vocabularyPractice: [],
    games: [],
    pronunciation: [],
    scenarios: [],
    visitedRegions: [],
    completedExplorations: [],
    answeredMyths: [],
    challengeResults: [],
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function numberOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function normalisePractice(items: unknown): VocabularyPractice[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item): item is Record<string, unknown> => isRecord(item) && typeof item.vocabId === 'string')
    .map((item) => ({
      vocabId: item.vocabId as string,
      seen: numberOr(item.seen, 0),
      correct: numberOr(item.correct, 0),
      wrong: numberOr(item.wrong, 0),
      streak: numberOr(item.streak, 0),
      lastPracticedAt: numberOr(item.lastPracticedAt, 0),
    }));
}

function normaliseGames(items: unknown): GameRecord[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item): item is Record<string, unknown> => isRecord(item) && typeof item.gameId === 'string')
    .map((item) => ({
      gameId: item.gameId as GameId,
      lastPlayedAt: numberOr(item.lastPlayedAt, 0),
      units: Array.isArray(item.units)
        ? item.units
            .filter(
              (unit): unit is Record<string, unknown> =>
                isRecord(unit) && typeof unit.unitId === 'string',
            )
            .map<GameUnitRecord>((unit) => ({
              unitId: unit.unitId as string,
              bestScore: numberOr(unit.bestScore, 0),
              attempts: numberOr(unit.attempts, 0),
              completed: unit.completed === true,
              resumable: unit.resumable === true,
              updatedAt: numberOr(unit.updatedAt, 0),
            }))
        : [],
    }));
}

/**
 * Repairs partial, corrupted or older data instead of failing.
 *
 * Version 1 records simply lack the Phase 2 collections; every one of them is
 * filled with an empty default here, which is the whole migration. Nothing from
 * the old record is dropped.
 */
export function normaliseProgress(raw: unknown): StudentProgress {
  const base = createDefaultProgress();
  if (!isRecord(raw)) return base;

  const completedLessons = isStringArray(raw.completedLessons) ? raw.completedLessons : [];
  const learnedVocabulary = isStringArray(raw.learnedVocabulary) ? raw.learnedVocabulary : [];
  const completedActivities = isStringArray(raw.completedActivities)
    ? raw.completedActivities
    : [];

  let quizAttempts: QuizAttempt[] = [];
  if (Array.isArray(raw.quizAttempts)) {
    quizAttempts = raw.quizAttempts.filter(
      (item): item is QuizAttempt =>
        isRecord(item) &&
        typeof item.quizId === 'string' &&
        typeof item.score === 'number' &&
        typeof item.total === 'number',
    );
  }

  let lastVisitedLesson: StudentProgress['lastVisitedLesson'] = null;
  const candidate = raw.lastVisitedLesson;
  if (isRecord(candidate) && typeof candidate.lessonId === 'string') {
    lastVisitedLesson = {
      lessonId: candidate.lessonId,
      stepIndex: numberOr(candidate.stepIndex, 0),
    };
  }

  const xpAwards = Array.isArray(raw.xpAwards)
    ? raw.xpAwards
        .filter((item): item is Record<string, unknown> => isRecord(item) && typeof item.eventId === 'string')
        .map((item) => ({
          eventId: item.eventId as string,
          amount: numberOr(item.amount, 0),
          awardedAt: numberOr(item.awardedAt, 0),
        }))
    : [];

  const challengeResults = Array.isArray(raw.challengeResults)
    ? (raw.challengeResults.filter(
        (item): item is ChallengeResult =>
          isRecord(item) && typeof item.score === 'number' && Array.isArray(item.skills),
      ) as ChallengeResult[])
    : [];

  const pronunciation = Array.isArray(raw.pronunciation)
    ? raw.pronunciation
        .filter((item): item is Record<string, unknown> => isRecord(item) && typeof item.soundId === 'string')
        .map<PronunciationPractice>((item) => ({
          soundId: item.soundId as string,
          exercisesDone: numberOr(item.exercisesDone, 0),
          correct: numberOr(item.correct, 0),
          total: numberOr(item.total, 0),
          lastPracticedAt: numberOr(item.lastPracticedAt, 0),
        }))
    : [];

  const scenarios = Array.isArray(raw.scenarios)
    ? raw.scenarios
        .filter(
          (item): item is Record<string, unknown> =>
            isRecord(item) && typeof item.scenarioId === 'string',
        )
        .map<ScenarioRecord>((item) => ({
          scenarioId: item.scenarioId as string,
          completed: item.completed === true,
          bestScore: numberOr(item.bestScore, 0),
          attempts: numberOr(item.attempts, 0),
          updatedAt: numberOr(item.updatedAt, 0),
        }))
    : [];

  // XP and badges are validated rather than trusted: a malformed value can
  // never make the total negative or introduce an unknown badge id.
  const xp = Math.max(0, Math.floor(numberOr(raw.xp, 0)));
  // Validated item by item, so one junk entry cannot discard the badges the
  // learner really earned.
  const earnedBadges: BadgeId[] = Array.isArray(raw.earnedBadges)
    ? [
        ...new Set(
          raw.earnedBadges.filter((id): id is string => typeof id === 'string'),
        ),
      ].filter((id): id is BadgeId => (BADGE_IDS as readonly string[]).includes(id))
    : [];

  return {
    version: VERSION,
    completedLessons: [...new Set(completedLessons)],
    learnedVocabulary: [...new Set(learnedVocabulary)],
    quizAttempts,
    completedActivities: [...new Set(completedActivities)],
    lastVisitedLesson,
    preferredLang: raw.preferredLang === 'en' ? 'en' : 'de',
    updatedAt: numberOr(raw.updatedAt, Date.now()),
    xp,
    xpAwards,
    earnedBadges,
    vocabularyPractice: normalisePractice(raw.vocabularyPractice),
    games: normaliseGames(raw.games),
    pronunciation,
    scenarios,
    visitedRegions: isStringArray(raw.visitedRegions) ? [...new Set(raw.visitedRegions)] : [],
    completedExplorations: isStringArray(raw.completedExplorations)
      ? [...new Set(raw.completedExplorations)]
      : [],
    answeredMyths: isStringArray(raw.answeredMyths) ? [...new Set(raw.answeredMyths)] : [],
    challengeResults,
  };
}

function notify(): void {
  const current = cache as StudentProgress;
  listeners.forEach((listener) => listener(current));
}

function persist(progress: StudentProgress): StudentProgress {
  cache = { ...progress, updatedAt: Date.now() };
  try {
    storage().setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    /* quota exceeded — keep the in-memory state */
  }
  notify();
  return cache;
}

function readJson(key: string): unknown {
  try {
    const raw = storage().getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loadProgress(): StudentProgress {
  if (cache) return cache;

  const current = readJson(STORAGE_KEY);
  if (current !== null) {
    cache = normaliseProgress(current);
    return cache;
  }

  // First run after the upgrade: adopt the Phase 1 record if there is one.
  const legacy = readJson(LEGACY_STORAGE_KEY);
  cache = normaliseProgress(legacy);
  try {
    storage().setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    /* storage unavailable — the in-memory record still works */
  }
  return cache;
}

export function saveProgress(next: StudentProgress): StudentProgress {
  return persist(next);
}

export function subscribeProgress(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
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

/**
 * Records one vocabulary retrieval.
 *
 * A word becomes "learned" only after `MASTERY_STREAK` consecutive correct
 * answers, so simply seeing a card does not mark it as mastered.
 */
export function recordVocabularyPractice(vocabId: string, correct: boolean): void {
  const progress = loadProgress();
  const existing = progress.vocabularyPractice.find((item) => item.vocabId === vocabId);
  const next: VocabularyPractice = existing
    ? {
        ...existing,
        seen: existing.seen + 1,
        correct: existing.correct + (correct ? 1 : 0),
        wrong: existing.wrong + (correct ? 0 : 1),
        streak: correct ? existing.streak + 1 : 0,
        lastPracticedAt: Date.now(),
      }
    : {
        vocabId,
        seen: 1,
        correct: correct ? 1 : 0,
        wrong: correct ? 0 : 1,
        streak: correct ? 1 : 0,
        lastPracticedAt: Date.now(),
      };

  const vocabularyPractice = existing
    ? progress.vocabularyPractice.map((item) => (item.vocabId === vocabId ? next : item))
    : [...progress.vocabularyPractice, next];

  const mastered = next.streak >= MASTERY_STREAK;
  const alreadyLearned = progress.learnedVocabulary.includes(vocabId);
  const learnedVocabulary =
    mastered && !alreadyLearned
      ? [...progress.learnedVocabulary, vocabId]
      : progress.learnedVocabulary;

  persist({ ...progress, vocabularyPractice, learnedVocabulary });
}

/**
 * Awards XP for a stable event key.
 *
 * The key is stored with the award, so replaying the same level, completing the
 * same activity twice or reloading the page can never grant the points twice.
 */
export function awardXpOnce(eventId: string, amount: number): { awarded: boolean; xp: number } {
  const progress = loadProgress();
  if (progress.xpAwards.some((award) => award.eventId === eventId)) {
    return { awarded: false, xp: progress.xp };
  }
  const safeAmount = Math.max(0, Math.floor(amount));
  const next = persist({
    ...progress,
    xp: progress.xp + safeAmount,
    xpAwards: [...progress.xpAwards, { eventId, amount: safeAmount, awardedAt: Date.now() }],
  });
  return { awarded: true, xp: next.xp };
}

export function hasXpAward(eventId: string): boolean {
  return loadProgress().xpAwards.some((award) => award.eventId === eventId);
}

/** Grants a badge once. Returns true when it was newly earned. */
export function awardBadge(badgeId: BadgeId): boolean {
  const progress = loadProgress();
  if (progress.earnedBadges.includes(badgeId)) return false;
  persist({ ...progress, earnedBadges: [...progress.earnedBadges, badgeId] });
  return true;
}

export function getGameRecord(progress: StudentProgress, gameId: GameId): GameRecord | undefined {
  return progress.games.find((game) => game.gameId === gameId);
}

export function recordGameUnit(
  gameId: GameId,
  unitId: string,
  score: number,
  completed: boolean,
): void {
  const progress = loadProgress();
  const existingGame = progress.games.find((game) => game.gameId === gameId);
  const existingUnit = existingGame?.units.find((unit) => unit.unitId === unitId);
  const safeScore = Math.max(0, Math.floor(score));

  const nextUnit: GameUnitRecord = existingUnit
    ? {
        ...existingUnit,
        bestScore: Math.max(existingUnit.bestScore, safeScore),
        attempts: existingUnit.attempts + 1,
        completed: existingUnit.completed || completed,
        resumable: !completed,
        updatedAt: Date.now(),
      }
    : {
        unitId,
        bestScore: safeScore,
        attempts: 1,
        completed,
        resumable: !completed,
        updatedAt: Date.now(),
      };

  const units = existingUnit
    ? existingGame!.units.map((unit) => (unit.unitId === unitId ? nextUnit : unit))
    : [...(existingGame?.units ?? []), nextUnit];

  const games = existingGame
    ? progress.games.map((game) => (game.gameId === gameId ? { ...game, units, lastPlayedAt: Date.now() } : game))
    : [...progress.games, { gameId, units, lastPlayedAt: Date.now() }];

  persist({ ...progress, games });
}

export function recordPronunciation(soundId: string, correct: number, total: number): void {
  const progress = loadProgress();
  const existing = progress.pronunciation.find((item) => item.soundId === soundId);
  const next: PronunciationPractice = existing
    ? {
        ...existing,
        exercisesDone: existing.exercisesDone + 1,
        correct: existing.correct + correct,
        total: existing.total + total,
        lastPracticedAt: Date.now(),
      }
    : {
        soundId,
        exercisesDone: 1,
        correct,
        total,
        lastPracticedAt: Date.now(),
      };
  persist({
    ...progress,
    pronunciation: existing
      ? progress.pronunciation.map((item) => (item.soundId === soundId ? next : item))
      : [...progress.pronunciation, next],
  });
}

export function recordScenario(scenarioId: string, score: number): void {
  const progress = loadProgress();
  const existing = progress.scenarios.find((item) => item.scenarioId === scenarioId);
  const next: ScenarioRecord = existing
    ? {
        ...existing,
        completed: true,
        bestScore: Math.max(existing.bestScore, score),
        attempts: existing.attempts + 1,
        updatedAt: Date.now(),
      }
    : { scenarioId, completed: true, bestScore: score, attempts: 1, updatedAt: Date.now() };
  persist({
    ...progress,
    scenarios: existing
      ? progress.scenarios.map((item) => (item.scenarioId === scenarioId ? next : item))
      : [...progress.scenarios, next],
  });
}

export function recordRegionVisit(regionId: string): void {
  const progress = loadProgress();
  if (progress.visitedRegions.includes(regionId)) return;
  persist({ ...progress, visitedRegions: [...progress.visitedRegions, regionId] });
}

export function completeExploration(explorationId: string): void {
  const progress = loadProgress();
  if (progress.completedExplorations.includes(explorationId)) return;
  persist({
    ...progress,
    completedExplorations: [...progress.completedExplorations, explorationId],
  });
}

export function recordMythAnswer(statementId: string): void {
  const progress = loadProgress();
  if (progress.answeredMyths.includes(statementId)) return;
  persist({ ...progress, answeredMyths: [...progress.answeredMyths, statementId] });
}

export function recordChallengeResult(result: ChallengeResult): void {
  const progress = loadProgress();
  persist({ ...progress, challengeResults: [...progress.challengeResults, result] });
}

export function resetProgress(): void {
  persist(createDefaultProgress());
}

/** Clears the in-memory cache — used by tests. */
export function resetServiceCache(): void {
  cache = null;
}

/** Storage keys, exported so tests can prepare legacy records. */
export const STORAGE_KEYS = { current: STORAGE_KEY, legacy: LEGACY_STORAGE_KEY } as const;
