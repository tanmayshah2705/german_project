// @vitest-environment jsdom
/**
 * Wiederholungsreise — selection and exercise generation.
 *
 * The contract: review order must follow recorded answers (a word answered
 * wrongly comes back before a word answered correctly), mastered words stay
 * out of the round, and every generated exercise must carry an answer that
 * exists in the stored vocabulary data.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { vocabulary } from '../data/vocabulary';
import { MASTERY_STREAK, recordVocabularyPractice, resetServiceCache } from './progressService';
import {
  buildReviewChallenge,
  masteryOf,
  reviewAwardId,
  reviewSummary,
  selectForReview,
} from './reviewService';

beforeEach(() => {
  resetServiceCache();
  window.localStorage.clear();
});

describe('masteryOf', () => {
  it('stays at zero without recorded answers', () => {
    expect(masteryOf(null)).toBe(0);
    expect(masteryOf({ vocabId: 'x', seen: 0, correct: 0, wrong: 0, streak: 0, lastPracticedAt: 0 })).toBe(0);
  });

  it('rises with correct answers and a streak, and never exceeds 1', () => {
    const practice = {
      vocabId: 'x',
      seen: 6,
      correct: 6,
      wrong: 0,
      streak: MASTERY_STREAK,
      lastPracticedAt: Date.now(),
    };
    expect(masteryOf(practice)).toBe(1);
    const shaky = { ...practice, correct: 3, seen: 6, streak: 0 };
    expect(masteryOf(shaky)).toBeGreaterThan(0);
    expect(masteryOf(shaky)).toBeLessThan(1);
  });

  it('cannot go negative', () => {
    expect(masteryOf({ vocabId: 'x', seen: 4, correct: 0, wrong: 4, streak: 0, lastPracticedAt: 0 })).toBeGreaterThanOrEqual(0);
  });
});

describe('selectForReview', () => {
  it('returns one candidate per requested slot when content allows', () => {
    const picked = selectForReview(6, Date.now());
    expect(picked.length).toBe(6);
    const ids = picked.map((candidate) => candidate.entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('brings a wrongly answered word back before a cleanly answered one', () => {
    const [hard, easy] = vocabulary;
    for (let count = 0; count < 3; count += 1) recordVocabularyPractice(hard.id, false);
    for (let count = 0; count < MASTERY_STREAK; count += 1) recordVocabularyPractice(easy.id, true);

    const picked = selectForReview(8, Date.now());
    const ids = picked.map((candidate) => candidate.entry.id);
    expect(ids).toContain(hard.id);
    expect(ids.indexOf(hard.id)).toBe(0);
    expect(picked[0].reason).toBe('wrong');
    // A clean streak is mastered, so it has nothing to revise.
    expect(ids).not.toContain(easy.id);
  });

  it('marks never-practised words as new material instead of inventing stats', () => {
    const picked = selectForReview(4, Date.now());
    for (const candidate of picked) {
      expect(candidate.practice).toBeNull();
      expect(candidate.reason).toBe('new');
      expect(candidate.priority).toBe(0);
    }
  });

  it('is deterministic for a fixed clock', () => {
    const now = Date.now();
    const first = selectForReview(8, now).map((candidate) => candidate.entry.id);
    const second = selectForReview(8, now).map((candidate) => candidate.entry.id);
    expect(first).toEqual(second);
  });
});

describe('reviewSummary', () => {
  it('counts practised, mastered and learned words separately', () => {
    const before = reviewSummary(Date.now());
    recordVocabularyPractice(vocabulary[0].id, true);
    recordVocabularyPractice(vocabulary[0].id, true);
    const after = reviewSummary(Date.now());
    expect(after.practised).toBe(before.practised + 1);
    expect(after.learned).toBe(before.learned + 1);
    expect(after.mastered).toBe(before.mastered + 1);
  });
});

describe('buildReviewChallenge', () => {
  const candidateFor = (index: number) => ({
    entry: vocabulary[index],
    practice: null,
    priority: 0,
    reason: 'new' as const,
  });

  it('produces a valid exercise for every word in every seed', () => {
    vocabulary.forEach((_, index) => {
      for (let seed = 0; seed < 4; seed += 1) {
        const challenge = buildReviewChallenge(candidateFor(index), seed);
        expect(challenge.prompt.length).toBeGreaterThan(5);
        expect(challenge.explanation.length).toBeGreaterThan(10);
        expect(challenge.vocabularyIds).toEqual([vocabulary[index].id]);

        if (challenge.options) {
          expect(challenge.options).toHaveLength(3);
          expect(new Set(challenge.options).size).toBe(3);
          const correct = challenge.correctAnswer as number;
          expect(Number.isInteger(correct)).toBe(true);
          expect(correct).toBeGreaterThanOrEqual(0);
          expect(correct).toBeLessThan(3);
          // The correct option is always a value stored for this word.
          const value = challenge.options[correct];
          const entry = vocabulary[index];
          expect([entry.englishMeaning, entry.exampleGerman, entry.article]).toContain(value);
        } else {
          // Typed fallback: still the stored meaning, never a generated one.
          expect(challenge.correctAnswer).toBe(vocabulary[index].englishMeaning);
        }
      }
    });
  });

  it('asks only about the article when the word has one', () => {
    vocabulary.forEach((entry) => {
      const challenge = buildReviewChallenge(candidateFor(vocabulary.indexOf(entry)), 1);
      const options = challenge.options;
      const isArticleSet =
        options?.length === 3 && options.every((option) => ['der', 'die', 'das'].includes(option));
      if (isArticleSet) {
        expect(entry.article).toBeTruthy();
        expect(options![challenge.correctAnswer as number]).toBe(entry.article);
      }
    });
  });

  it('varies the distractors between rounds', () => {
    const index = vocabulary.findIndex((entry) => entry.exampleGerman.length > 30);
    expect(index).toBeGreaterThanOrEqual(0);
    const lists = [0, 1, 2, 3].map((seed) =>
      JSON.stringify(buildReviewChallenge(candidateFor(index), seed).options ?? null),
    );
    // Four seeds must not collapse to the same option list: a review round
    // that always shows the same three options is not a review round.
    expect(new Set(lists).size).toBeGreaterThan(1);
  });
});

describe('reviewAwardId', () => {
  it('is stable within a day so rewards cannot be farmed', () => {
    const morning = Date.parse('2026-10-16T08:00:00Z');
    const evening = Date.parse('2026-10-16T20:00:00Z');
    const tomorrow = Date.parse('2026-10-17T08:00:00Z');
    expect(reviewAwardId(morning)).toBe(reviewAwardId(evening));
    expect(reviewAwardId(morning)).not.toBe(reviewAwardId(tomorrow));
  });
});
