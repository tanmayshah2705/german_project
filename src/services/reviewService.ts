/**
 * Wiederholungsreise — the platform's shared revision journey.
 *
 * What to review is chosen from what the learner actually recorded
 * (`vocabularyPractice`: seen / correct / wrong / streak / lastPracticedAt),
 * never from page views. The rules follow one simple policy:
 *
 *   - words that are answered wrongly often come back first;
 *   - words that have not been practised for a while come back next;
 *   - words that are not yet on a mastery streak come back after that;
 *   - when there is nothing to revise, new words are offered instead.
 *
 * Exercises are generated from the vocabulary data itself (meaning, article,
 * example sentence), so a review round can never invent a wrong "correct"
 * answer: every correct option is the stored value, and distractors are other
 * stored values of the same kind.
 */
import type { GermanChallenge, VocabularyEntry, VocabularyPractice } from '../types';
import { vocabulary } from '../data/vocabulary';
import { MASTERY_STREAK, loadProgress } from './progressService';
import { seededShuffle } from './contentSelection';

/** A word is due for review after this long without practice. */
const REVIEW_AFTER_MS = 14 * 24 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export type ReviewReason = 'wrong' | 'stale' | 'unstable' | 'new';

export interface ReviewCandidate {
  entry: VocabularyEntry;
  practice: VocabularyPractice | null;
  /** Higher = more urgent. */
  priority: number;
  reason: ReviewReason;
}

/**
 * An honest mastery estimate in `[0, 1]`.
 *
 * It only ever combines recorded answers and the consecutive-correct streak;
 * it never claims to measure long-term memory, and opening a card does not
 * move it.
 */
export function masteryOf(practice: VocabularyPractice | null | undefined): number {
  if (!practice || practice.seen === 0) return 0;
  const accuracy = practice.correct / practice.seen;
  const streakCredit = Math.min(1, practice.streak / MASTERY_STREAK);
  return Math.round((accuracy * 0.7 + streakCredit * 0.3) * 100) / 100;
}

/** Urgency of one practised word: weakness, staleness and instability. */
function priorityOf(practice: VocabularyPractice, now: number): number {
  const accuracy = practice.correct / practice.seen;
  const weakness = 1 - accuracy;
  const ageDays = Math.max(0, now - practice.lastPracticedAt) / DAY_MS;
  const staleness = Math.min(1, ageDays / (REVIEW_AFTER_MS / DAY_MS));
  const unstable = practice.streak >= MASTERY_STREAK ? 0 : 1;
  return weakness * 3 + staleness * 1.5 + unstable * 1;
}

/** Why a word came back — shown to the learner so the selection is explainable. */
export function reasonOf(candidate: ReviewCandidate): { de: string; en: string } {
  switch (candidate.reason) {
    case 'wrong':
      return { de: 'Oft falsch beantwortet', en: 'Often answered wrongly' };
    case 'stale':
      return { de: 'Lange nicht geübt', en: 'Not practised for a while' };
    case 'unstable':
      return { de: 'Noch kein sicherer Streak', en: 'No safe streak yet' };
    default:
      return { de: 'Neues Wort', en: 'New word' };
  }
}

export interface ReviewSummary {
  practised: number;
  mastered: number;
  needsRevision: number;
  learned: number;
}

/**
 * Picks the words for one review round.
 *
 * Practised-but-not-mastered words are ranked by urgency; when there are not
 * enough, unlearned words are appended as new material. `seed` varies which
 * new words a round opens with, so a beginner does not meet the same first six
 * words every time — while a fixed seed always gives the same round.
 */
export function selectForReview(limit = 8, now = Date.now(), seed = 0): ReviewCandidate[] {
  const progress = loadProgress();
  const practiceById = new Map(progress.vocabularyPractice.map((item) => [item.vocabId, item]));

  const practised: ReviewCandidate[] = [];
  const newWords: ReviewCandidate[] = [];

  for (const entry of vocabulary) {
    const practice = practiceById.get(entry.id) ?? null;
    if (!practice) {
      if (!progress.learnedVocabulary.includes(entry.id)) {
        newWords.push({ entry, practice: null, priority: 0, reason: 'new' });
      }
      continue;
    }
    const mastered = practice.streak >= MASTERY_STREAK && practice.wrong === 0;
    if (mastered) continue; // nothing to revise here
    const priority = priorityOf(practice, now);
    const reason: ReviewReason =
      practice.wrong > practice.correct ? 'wrong' : practice.wrong > 0 ? 'unstable' : 'stale';
    practised.push({ entry, practice, priority, reason });
  }

  practised.sort(
    (a, b) => b.priority - a.priority || a.entry.id.localeCompare(b.entry.id),
  );

  const selected = practised.slice(0, limit);
  if (selected.length < limit) {
    const filler = seededShuffle(newWords, seed).slice(0, limit - selected.length);
    selected.push(...filler);
  }
  return selected;
}

/** Aggregate counters for the review page's progress row. */
export function reviewSummary(now = Date.now()): ReviewSummary {
  const progress = loadProgress();
  const isMastered = (item: VocabularyPractice) =>
    item.streak >= MASTERY_STREAK && item.wrong === 0;
  const mastered = progress.vocabularyPractice.filter(isMastered).length;
  // Due means weak *or* stale: a mastered word nobody touched for two weeks
  // still deserves another look.
  const needsRevision = progress.vocabularyPractice.filter(
    (item) => !isMastered(item) || now - item.lastPracticedAt >= REVIEW_AFTER_MS,
  ).length;
  return {
    practised: progress.vocabularyPractice.length,
    mastered,
    needsRevision,
    learned: progress.learnedVocabulary.length,
  };
}

/* ------------------------------------------------------------- exercises */

/** Small stable string hash, so a word's format does not change per render. */
function hash(value: string): number {
  let result = 5381;
  for (let index = 0; index < value.length; index += 1) {
    result = ((result << 5) + result + value.charCodeAt(index)) >>> 0;
  }
  return result;
}

const label = (entry: VocabularyEntry): string =>
  entry.article ? `${entry.article} ${entry.germanWord}` : entry.germanWord;

/**
 * Builds one review exercise from stored vocabulary data.
 *
 * `seed` varies the distractors and the option order between rounds; the
 * correct answer is always the stored value, never a generated one.
 */
export function buildReviewChallenge(
  candidate: ReviewCandidate,
  seed = 0,
): GermanChallenge {
  const entry = candidate.entry;
  const roll = hash(`${entry.id}:${seed}`) % 3;
  // Same category first — those are the words a learner actually confuses —
  // then the rest of the vocabulary as a guaranteed source of distractors.
  const distractorOrder: VocabularyEntry[] = [
    ...seededShuffle(
      vocabulary.filter((item) => item.category === entry.category && item.id !== entry.id),
      hash(entry.id) + seed,
    ),
    ...seededShuffle(
      vocabulary.filter((item) => item.category !== entry.category),
      hash(entry.id) + seed + 1,
    ),
  ];

  const meaning = (): GermanChallenge => {
    const correct = entry.englishMeaning;
    const distract = distractorOrder.map((item) => item.englishMeaning);
    const options = [correct, ...distract.filter((value) => value !== correct).slice(0, 2)];
    if (options.length < 3) return sentenceChallenge(entry);
    const shuffled = seededShuffle(options, hash(`${entry.id}-m${seed}`));
    return {
      id: `review-${entry.id}-meaning-${seed}`,
      skill: 'vocabulary',
      difficulty: 'A1',
      prompt: `Was bedeutet „${label(entry)}“?`,
      promptEnglish: `What does “${entry.germanWord}” mean?`,
      options: shuffled,
      correctAnswer: shuffled.indexOf(correct),
      explanation: `„${label(entry)}“ = ${correct}. ${entry.exampleGerman} (${entry.exampleEnglish})`,
      hint: entry.exampleEnglish,
      vocabularyIds: [entry.id],
    };
  };

  const article = (): GermanChallenge => {
    if (!entry.article) return meaning();
    const options = seededShuffle(['der', 'die', 'das'], hash(`${entry.id}-a${seed}`));
    const explanation = entry.plural
      ? `${entry.article} ${entry.germanWord} — Plural: ${entry.plural}.`
      : `${entry.article} ${entry.germanWord} — der Artikel gehört fest zum Wort, lerne ihn mit.`;
    return {
      id: `review-${entry.id}-article-${seed}`,
      skill: 'vocabulary',
      difficulty: 'A1',
      prompt: `Welcher Artikel steht vor „${entry.germanWord}“?`,
      promptEnglish: `Which article goes with “${entry.germanWord}”?`,
      options,
      correctAnswer: options.indexOf(entry.article),
      explanation,
      hint: entry.exampleGerman,
      vocabularyIds: [entry.id],
    };
  };

  const example = (): GermanChallenge => {
    const correct = entry.exampleGerman;
    const distract = distractorOrder.map((item) => item.exampleGerman);
    const options = [correct, ...distract.filter((value) => value !== correct).slice(0, 2)];
    if (options.length < 3) return meaning();
    const shuffled = seededShuffle(options, hash(`${entry.id}-e${seed}`));
    return {
      id: `review-${entry.id}-example-${seed}`,
      skill: 'reading',
      difficulty: 'A1',
      prompt: `Welcher Satz passt zu „${label(entry)}“?`,
      promptEnglish: `Which sentence fits “${entry.germanWord}”?`,
      options: shuffled,
      correctAnswer: shuffled.indexOf(correct),
      explanation: `${correct} — ${entry.exampleEnglish}`,
      hint: entry.englishMeaning,
      vocabularyIds: [entry.id],
    };
  };

  if (roll === 0) return article();
  if (roll === 1) return example();
  return meaning();
}

/**
 * Fallback when the vocabulary cannot supply three distinct distractors.
 *
 * It asks for a typed answer instead of inventing filler options, so the
 * correct answer is still the stored value.
 */
function sentenceChallenge(entry: VocabularyEntry): GermanChallenge {
  return {
    id: `review-${entry.id}-fallback`,
    skill: 'vocabulary',
    difficulty: 'A1',
    prompt: `Was bedeutet „${label(entry)}“?`,
    promptEnglish: `What does “${entry.germanWord}” mean?`,
    correctAnswer: entry.englishMeaning,
    explanation: `„${label(entry)}“ = ${entry.englishMeaning}. ${entry.exampleGerman} (${entry.exampleEnglish})`,
    hint: entry.exampleEnglish,
    vocabularyIds: [entry.id],
  };
}

/** Stable, non-farmable XP key: one review award per calendar day. */
export function reviewAwardId(now = Date.now()): string {
  return `wiederholungsreise:${new Date(now).toISOString().slice(0, 10)}`;
}
