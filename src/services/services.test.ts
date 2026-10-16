// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  MASTERY_STREAK,
  STORAGE_KEYS,
  awardBadge,
  awardXpOnce,
  completeActivity,
  completeLesson,
  createDefaultProgress,
  loadProgress,
  normaliseProgress,
  recordGameUnit,
  recordQuizAttempt,
  recordVocabularyPractice,
  resetProgress,
  resetServiceCache,
  setVocabularyLearned,
} from './progressService';
import { XP_VALUES, isEventRewarded, sumAwardedXp, syncBadges, trackEvent } from './rewardService';
import { checkChallenge, matchesAccepted, normalizeGermanAnswer, scoreChallenge } from './answerUtils';
import { badgeDefinitions, evaluateBadges, masteredVocabularyIds } from '../data/achievements';
import type { GermanChallenge } from '../types';

beforeEach(() => {
  resetServiceCache();
  window.localStorage.clear();
});

describe('progress storage and migration', () => {
  it('starts from a complete default record', () => {
    const fresh = loadProgress();
    expect(fresh.completedLessons).toEqual([]);
    expect(fresh.xp).toBe(0);
    expect(fresh.games).toEqual([]);
    expect(fresh.vocabularyPractice).toEqual([]);
  });

  it('adopts a Phase 1 record without losing any of it', () => {
    const legacy = {
      version: 1,
      completedLessons: ['lesson-food', 'lesson-work'],
      learnedVocabulary: ['vocab-food-01'],
      quizAttempts: [{ quizId: 'quiz-food', score: 80, correct: 4, total: 5, completedAt: 1 }],
      completedActivities: ['act-food-1'],
      lastVisitedLesson: { lessonId: 'lesson-work', stepIndex: 3 },
      preferredLang: 'en',
      updatedAt: 12345,
    };
    window.localStorage.setItem(STORAGE_KEYS.legacy, JSON.stringify(legacy));

    const migrated = loadProgress();

    // Nothing from the old record is dropped.
    expect(migrated.completedLessons).toEqual(['lesson-food', 'lesson-work']);
    expect(migrated.learnedVocabulary).toEqual(['vocab-food-01']);
    expect(migrated.quizAttempts).toHaveLength(1);
    expect(migrated.completedActivities).toEqual(['act-food-1']);
    expect(migrated.lastVisitedLesson).toEqual({ lessonId: 'lesson-work', stepIndex: 3 });
    expect(migrated.preferredLang).toBe('en');

    // The Phase 2 collections exist with safe defaults.
    expect(migrated.version).toBe(2);
    expect(migrated.xp).toBe(0);
    expect(migrated.earnedBadges).toEqual([]);

    // The migration is written once and the legacy key is left untouched.
    expect(window.localStorage.getItem(STORAGE_KEYS.current)).toBeTruthy();
    expect(window.localStorage.getItem(STORAGE_KEYS.legacy)).toBeTruthy();

    // A second load does not duplicate anything.
    resetServiceCache();
    expect(loadProgress().completedLessons).toEqual(['lesson-food', 'lesson-work']);
  });

  it('repairs malformed records instead of failing', () => {
    window.localStorage.setItem(STORAGE_KEYS.current, '{ not json');
    expect(() => loadProgress()).not.toThrow();
    expect(loadProgress().completedLessons).toEqual([]);

    window.localStorage.setItem(
      STORAGE_KEYS.current,
      JSON.stringify({
        completedLessons: 'not-an-array',
        quizAttempts: [null, { quizId: 'x' }, { quizId: 'y', score: 50, total: 5 }],
        xp: -500,
        earnedBadges: ['not-a-badge', 42, 'kulturkenner'],
        lastVisitedLesson: { stepIndex: 9 },
      }),
    );
    resetServiceCache();
    const repaired = loadProgress();
    expect(repaired.completedLessons).toEqual([]);
    expect(repaired.quizAttempts).toHaveLength(1);
    // XP can never be negative, even from hand-edited storage.
    expect(repaired.xp).toBe(0);
    // An unknown badge id is dropped; a real one survives.
    expect(repaired.earnedBadges).toEqual(['kulturkenner']);
    expect(repaired.lastVisitedLesson).toBeNull();
  });

  it('normalises a record that only contains some fields', () => {
    const partial = normaliseProgress({ completedLessons: ['a', 'a'], preferredLang: 'de' });
    expect(partial.completedLessons).toEqual(['a']);
    expect(partial.games).toEqual([]);
    expect(partial.challengeResults).toEqual([]);
  });
});

describe('learning progress', () => {
  it('records lessons, activities and vocab exactly once', () => {
    completeLesson('lesson-food');
    completeLesson('lesson-food');
    expect(loadProgress().completedLessons).toEqual(['lesson-food']);

    completeActivity('act-food-1');
    completeActivity('act-food-1');
    expect(loadProgress().completedActivities).toEqual(['act-food-1']);

    setVocabularyLearned('vocab-food-01', true);
    setVocabularyLearned('vocab-food-01', true);
    expect(loadProgress().learnedVocabulary).toEqual(['vocab-food-01']);
    setVocabularyLearned('vocab-food-01', false);
    expect(loadProgress().learnedVocabulary).toEqual([]);
  });

  it('only masters a word after repeated correct retrieval', () => {
    recordVocabularyPractice('vocab-food-02', true);
    expect(loadProgress().learnedVocabulary).not.toContain('vocab-food-02');

    recordVocabularyPractice('vocab-food-02', true);
    expect(loadProgress().learnedVocabulary).toContain('vocab-food-02');

    // A wrong answer resets the streak.
    recordVocabularyPractice('vocab-food-02', false);
    const practice = loadProgress().vocabularyPractice.find((entry) => entry.vocabId === 'vocab-food-02');
    expect(practice?.streak).toBe(0);
    expect(practice?.seen).toBe(3);
    expect(masteredVocabularyIds(loadProgress())).not.toContain('vocab-food-02');

    for (let i = 0; i < MASTERY_STREAK; i += 1) recordVocabularyPractice('vocab-food-02', true);
    expect(masteredVocabularyIds(loadProgress())).toContain('vocab-food-02');
  });

  it('keeps each game record separate', () => {
    recordGameUnit('kultur-kampf', 'kampf-match', 70, true);
    recordGameUnit('escape-deutschland', 'escape-bahnhof', 40, false);

    const progress = loadProgress();
    expect(progress.games).toHaveLength(2);
    expect(progress.games.find((game) => game.gameId === 'kultur-kampf')?.units[0].bestScore).toBe(70);
    const escape = progress.games.find((game) => game.gameId === 'escape-deutschland')?.units[0];
    expect(escape?.completed).toBe(false);
    expect(escape?.resumable).toBe(true);

    // Replaying keeps the best score and counts the attempt.
    recordGameUnit('kultur-kampf', 'kampf-match', 30, true);
    const kampf = loadProgress().games.find((game) => game.gameId === 'kultur-kampf')?.units[0];
    expect(kampf?.bestScore).toBe(70);
    expect(kampf?.attempts).toBe(2);
  });

  it('never loses a quiz attempt and resets cleanly', () => {
    recordQuizAttempt({ quizId: 'quiz-food', score: 100, correct: 5, total: 5, completedAt: 1 });
    recordQuizAttempt({ quizId: 'quiz-food', score: 60, correct: 3, total: 5, completedAt: 2 });
    expect(loadProgress().quizAttempts).toHaveLength(2);

    resetProgress();
    expect(loadProgress().quizAttempts).toEqual([]);
    expect(loadProgress()).toEqual(expect.objectContaining({ xp: 0, earnedBadges: [] }));
  });
});

describe('rewards', () => {
  it('awards XP once per event key, even after a reload', () => {
    const first = awardXpOnce('lesson:lesson-food', XP_VALUES.lesson);
    expect(first.awarded).toBe(true);
    expect(first.xp).toBe(10);

    const second = awardXpOnce('lesson:lesson-food', XP_VALUES.lesson);
    expect(second.awarded).toBe(false);
    expect(second.xp).toBe(10);

    // A reload (cache cleared, storage kept) must not reset the guard.
    resetServiceCache();
    expect(awardXpOnce('lesson:lesson-food', XP_VALUES.lesson).awarded).toBe(false);
    expect(loadProgress().xp).toBe(10);
  });

  it('never lets XP go negative and keeps the total consistent with its awards', () => {
    awardXpOnce('a', 10);
    awardXpOnce('b', -999);
    const progress = loadProgress();
    expect(progress.xp).toBe(10);
    expect(sumAwardedXp(progress)).toBe(progress.xp);
  });

  it('grants badges exactly once and only when the criterion is met', () => {
    expect(awardBadge('german-explorer')).toBe(true);
    expect(awardBadge('german-explorer')).toBe(false);
    expect(loadProgress().earnedBadges).toEqual(['german-explorer']);
  });

  it('evaluates the documented badge criteria from real progress', () => {
    const progress = createDefaultProgress();
    expect(evaluateBadges(progress)).toEqual([]);

    // German Explorer: five completed learning activities.
    const activities = {
      ...progress,
      completedLessons: ['lesson-food'],
      completedActivities: ['act-food-1', 'act-food-2'],
      quizAttempts: [
        { quizId: 'quiz-food', score: 100, correct: 5, total: 5, completedAt: 1 },
        { quizId: 'quiz-work', score: 100, correct: 5, total: 5, completedAt: 2 },
      ],
    };
    expect(evaluateBadges(activities)).toContain('german-explorer');

    // Deutschland-Entdecker: all five Escape levels.
    const escape = {
      ...progress,
      games: [
        {
          gameId: 'escape-deutschland' as const,
          lastPlayedAt: 0,
          units: ['escape-bahnhof', 'escape-baeckerei', 'escape-cafe', 'escape-universitaet', 'escape-wechsel'].map(
            (unitId) => ({
              unitId,
              bestScore: 50,
              attempts: 1,
              completed: true,
              resumable: false,
              updatedAt: 0,
            }),
          ),
        },
      ],
    };
    expect(evaluateBadges(escape)).toContain('deutschland-entdecker');
  });

  it('grants badge and XP together through the single reward entry point', () => {
    const outcome = trackEvent({ kind: 'gameLevel', id: 'escape-bahnhof' });
    expect(outcome.xpAwarded).toBe(XP_VALUES.gameLevel);
    expect(isEventRewarded('gameLevel', 'escape-bahnhof')).toBe(true);

    // Failing a level awards nothing.
    const failed = trackEvent({ kind: 'gameLevel', id: 'escape-cafe', completed: false });
    expect(failed.xpAwarded).toBe(0);

    // Every badge in the catalogue has a working progress function.
    for (const badge of badgeDefinitions) {
      const { value, target } = badge.progress(loadProgress());
      expect(Number.isFinite(value)).toBe(true);
      expect(target).toBeGreaterThan(0);
    }
  });

  it('syncs badges earned by real play', () => {
    completeLesson('lesson-food');
    completeActivity('act-food-1');
    completeActivity('act-food-2');
    completeActivity('act-food-3');
    completeActivity('act-food-4');
    const earned = syncBadges();
    expect(earned).toContain('german-explorer');
  });
});

describe('answer evaluation', () => {
  it('folds case, whitespace, punctuation and ASCII umlauts only', () => {
    expect(normalizeGermanAnswer('  Ich   Möchte ')).toBe('ich moechte');
    expect(normalizeGermanAnswer('Straße.')).toBe('strasse');
    expect(normalizeGermanAnswer('ueber')).toBe('ueber');
    expect(normalizeGermanAnswer('über')).toBe('ueber');
    // It must not start accepting unrelated text.
    expect(normalizeGermanAnswer('uebrig')).not.toBe('ueber');
  });

  it('accepts typed answers with reasonable variation but not arbitrary ones', () => {
    expect(matchesAccepted('gruesse', ['grüße'])).toBe(true);
    expect(matchesAccepted('Grüße!', ['grüße'])).toBe(true);
    expect(matchesAccepted('gruessen', ['grüße'])).toBe(false);
    expect(matchesAccepted('gruß', ['grüße'])).toBe(false);
  });

  it('evaluates every challenge type through one function', () => {
    const multipleChoice: GermanChallenge = {
      id: 'c1',
      skill: 'vocabulary',
      difficulty: 'A1',
      prompt: 'p',
      options: ['a', 'b'],
      correctAnswer: 1,
      explanation: 'e',
      vocabularyIds: [],
    };
    expect(checkChallenge(multipleChoice, 1)).toBe(true);
    expect(checkChallenge(multipleChoice, 0)).toBe(false);
    expect(checkChallenge(multipleChoice, '1')).toBe(false);

    const typed: GermanChallenge = { ...multipleChoice, options: undefined, correctAnswer: 'der Bahnhof' };
    expect(checkChallenge(typed, 'der bahnhof')).toBe(true);
    expect(checkChallenge(typed, 'der Bahnsteig')).toBe(false);

    const tokens: GermanChallenge = {
      ...multipleChoice,
      options: undefined,
      tokens: ['Ich', 'möchte', 'einen', 'Kaffee'],
      correctAnswer: 'Ich möchte einen Kaffee',
    };
    expect(checkChallenge(tokens, ['Ich', 'möchte', 'einen', 'Kaffee'])).toBe(true);
    expect(checkChallenge(tokens, ['Kaffee', 'möchte', 'einen', 'Ich'])).toBe(false);
  });

  it('gives full points on a first try, half after a retry and none when unsolved', () => {
    expect(scoreChallenge(true, true)).toBe(10);
    expect(scoreChallenge(false, true)).toBe(5);
    expect(scoreChallenge(false, false)).toBe(0);
  });
});
