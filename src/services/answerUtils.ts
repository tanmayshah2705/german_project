import type { GermanChallenge } from '../types';

/**
 * Folds a typed answer into a comparable form.
 *
 * Deliberate, documented rules — no more, no less:
 *  - surrounding and repeated whitespace is ignored,
 *  - capitalisation is ignored (German nouns are capitalised; learners
 *    frequently are not, and that is not a comprehension error),
 *  - trailing punctuation is ignored,
 *  - the German letters are accepted in their ASCII transcriptions used on
 *    non-German keyboards: ü/ue, ö/oe, ä/ae, ß/ss.
 *
 * It does NOT accept arbitrary text: any other difference is still wrong.
 */
export function normalizeGermanAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.!?,;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss');
}

/** True when a typed answer matches any accepted form. */
export function matchesAccepted(value: string, accepted: readonly string[]): boolean {
  const given = normalizeGermanAnswer(value);
  return accepted.some((candidate) => normalizeGermanAnswer(candidate) === given);
}

export type ChallengeAnswer = number | string | string[];

/** Evaluates one challenge. The single evaluator used by every game. */
export function checkChallenge(challenge: GermanChallenge, answer: ChallengeAnswer): boolean {
  if (challenge.tokens) {
    if (!Array.isArray(answer)) return false;
    return (
      normalizeGermanAnswer(answer.join(' ')) === normalizeGermanAnswer(challenge.tokens.join(' '))
    );
  }
  if (typeof challenge.correctAnswer === 'number') {
    return typeof answer === 'number' && answer === challenge.correctAnswer;
  }
  if (Array.isArray(answer)) return false;
  return normalizeGermanAnswer(String(answer)) === normalizeGermanAnswer(challenge.correctAnswer);
}

/** The accepted answer in a form the learner can read. */
export function describeCorrectAnswer(challenge: GermanChallenge): string {
  if (challenge.tokens) return challenge.tokens.join(' ');
  if (typeof challenge.correctAnswer === 'number') {
    return challenge.options?.[challenge.correctAnswer] ?? String(challenge.correctAnswer);
  }
  return String(challenge.correctAnswer);
}

/**
 * Partial credit: a correct first attempt earns full points, a correct answer
 * after a retry earns half, and a challenge that never worked earns none.
 */
export function scoreChallenge(firstTryCorrect: boolean, solved: boolean, maxPoints = 10): number {
  if (firstTryCorrect) return maxPoints;
  if (solved) return Math.round(maxPoints / 2);
  return 0;
}
