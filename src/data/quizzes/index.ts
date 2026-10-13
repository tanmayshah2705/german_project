import type { QuizMeta, QuizQuestion } from '../../types';
import { foodQuizMeta, foodQuizQuestions } from './food';
import { festivalsQuizMeta, festivalsQuizQuestions } from './festivals';
import { familyQuizMeta, familyQuizQuestions } from './family';
import { educationQuizMeta, educationQuizQuestions } from './education';
import { workQuizMeta, workQuizQuestions } from './work';
import { etiquetteQuizMeta, etiquetteQuizQuestions } from './etiquette';
import { everydayQuizMeta, everydayQuizQuestions } from './everyday';

/** All quiz metadata, in category order. */
export const quizMetas: QuizMeta[] = [
  foodQuizMeta,
  festivalsQuizMeta,
  familyQuizMeta,
  educationQuizMeta,
  workQuizMeta,
  etiquetteQuizMeta,
  everydayQuizMeta,
];

/** All quiz questions grouped by quiz id. */
export const quizQuestionsByQuizId: Record<string, QuizQuestion[]> = {
  [foodQuizMeta.id]: foodQuizQuestions,
  [festivalsQuizMeta.id]: festivalsQuizQuestions,
  [familyQuizMeta.id]: familyQuizQuestions,
  [educationQuizMeta.id]: educationQuizQuestions,
  [workQuizMeta.id]: workQuizQuestions,
  [etiquetteQuizMeta.id]: etiquetteQuizQuestions,
  [everydayQuizMeta.id]: everydayQuizQuestions,
};

const metasById = new Map(quizMetas.map((meta) => [meta.id, meta]));

export function getQuizMetaById(id: string): QuizMeta | undefined {
  return metasById.get(id);
}

export function getQuizQuestions(quizId: string): QuizQuestion[] {
  return quizQuestionsByQuizId[quizId] ?? [];
}

export function getQuizMetaByCategory(category: QuizMeta['category']): QuizMeta | undefined {
  return quizMetas.find((meta) => meta.category === category);
}

/* ------------------------------------------------------------- scoring */

/** Normalises a user answer for comparison: lowercase, trim, collapse spaces. */
export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Checks a single answer against a question.
 * - multipleChoice / trueFalse: compare against the correct option index.
 * - fillBlank: compare normalized strings (all accepted answers count).
 * - matching: compare the full sorted german↔english mapping.
 */
export function checkAnswer(question: QuizQuestion, answer: string | number | boolean): boolean {
  switch (question.type) {
    case 'multipleChoice':
    case 'trueFalse': {
      const index =
        typeof answer === 'number'
          ? answer
          : typeof answer === 'boolean'
            ? answer
              ? 0
              : 1
            : Number(answer);
      return index === question.correctAnswer;
    }
    case 'fillBlank': {
      const expected = question.expectedAnswer ?? '';
      return normalizeAnswer(expected) === normalizeAnswer(String(answer));
    }
    case 'matching': {
      if (!question.pairs) return false;
      try {
        const given: unknown = typeof answer === 'string' ? JSON.parse(answer) : answer;
        if (!Array.isArray(given)) return false;
        const canonical = (entries: { german: string; english: string }[]) =>
          entries
            .map((pair) => `${normalizeAnswer(pair.german)}=${normalizeAnswer(pair.english)}`)
            .sort()
            .join('|');
        return canonical(given as { german: string; english: string }[]) === canonical(question.pairs);
      } catch {
        return false;
      }
    }
    default:
      return false;
  }
}

/** Computes score (0–100) and correct count for a quiz submission. */
export function scoreQuiz(
  quizId: string,
  answers: Record<string, string | number | boolean>,
): { score: number; correct: number; total: number } {
  const questions = getQuizQuestions(quizId);
  const total = questions.length;
  if (total === 0) return { score: 0, correct: 0, total: 0 };
  const correct = questions.filter((question) => {
    const answer = answers[question.id];
    if (answer === undefined || answer === '') return false;
    return checkAnswer(question, answer);
  }).length;
  return { score: Math.round((correct / total) * 100), correct, total };
}
