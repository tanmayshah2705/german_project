import type { DetectiveCase } from './cases';

/**
 * Investigation rules, kept separate from the UI.
 *
 * The rules encode the learning design:
 *  - a clue becomes "evidence" only once the learner has opened it,
 *  - the question about a clue is only offered after that clue is discovered,
 *    so clicking through every character never solves the case,
 *  - hints are graduated and tracked (three levels per clue),
 *  - the final deduction is a single choice evaluated against the case data.
 */

export interface InvestigationState {
  discoveredClueIds: string[];
  answeredQuestionIds: string[];
  /** clueId → highest hint level opened (0 = none, max 3). */
  hintLevels: Record<string, number>;
  deductionAttempts: number;
  solved: boolean;
}

export function createInvestigation(): InvestigationState {
  return {
    discoveredClueIds: [],
    answeredQuestionIds: [],
    hintLevels: {},
    deductionAttempts: 0,
    solved: false,
  };
}

export function discoverClue(state: InvestigationState, clueId: string): InvestigationState {
  if (state.discoveredClueIds.includes(clueId)) return state;
  return { ...state, discoveredClueIds: [...state.discoveredClueIds, clueId] };
}

export function openHint(state: InvestigationState, clueId: string): InvestigationState {
  const current = state.hintLevels[clueId] ?? 0;
  if (current >= 3) return state;
  return { ...state, hintLevels: { ...state.hintLevels, [clueId]: current + 1 } };
}

/** The hint text to show for a clue at its current level, or null. */
export function currentHint(hints: [string, string, string], level: number): string | null {
  if (level <= 0) return null;
  return hints[Math.min(level, 3) - 1] ?? null;
}

export function answerQuestion(state: InvestigationState, questionId: string): InvestigationState {
  if (state.answeredQuestionIds.includes(questionId)) return state;
  return { ...state, answeredQuestionIds: [...state.answeredQuestionIds, questionId] };
}

/** Questions the learner may attempt: their prerequisite clues are discovered. */
export function availableQuestions(
  caseData: DetectiveCase,
  state: InvestigationState,
): DetectiveCase['questions'] {
  return caseData.questions.filter((question) =>
    question.requiresClueIds.every((clueId) => state.discoveredClueIds.includes(clueId)),
  );
}

/** The final deduction unlocks once every clue has been found. */
export function isDeductionUnlocked(caseData: DetectiveCase, state: InvestigationState): boolean {
  return caseData.clues.every((clue) => state.discoveredClueIds.includes(clue.id));
}

/** 0..1 — how far the investigation has progressed. */
export function investigationProgress(
  caseData: DetectiveCase,
  state: InvestigationState,
): { value: number; total: number } {
  const steps = caseData.clues.length + caseData.questions.length + 1; // + final deduction
  const done =
    state.discoveredClueIds.length +
    state.answeredQuestionIds.length +
    (state.solved ? 1 : 0);
  return { value: Math.min(done, steps), total: steps };
}

export function evaluateDeduction(caseData: DetectiveCase, optionIndex: number): boolean {
  return optionIndex === caseData.deduction.correctAnswer;
}

/** Applies a deduction attempt and returns the new state. */
export function submitDeduction(
  state: InvestigationState,
  correct: boolean,
): InvestigationState {
  return {
    ...state,
    deductionAttempts: state.deductionAttempts + 1,
    solved: state.solved || correct,
  };
}

export function totalHintsUsed(state: InvestigationState): number {
  return Object.values(state.hintLevels).reduce((total, level) => total + level, 0);
}

/** Vocabulary ids the learner has actually met through discovered clues. */
export function practisedVocabulary(caseData: DetectiveCase, state: InvestigationState): string[] {
  const ids = caseData.clues
    .filter((clue) => state.discoveredClueIds.includes(clue.id))
    .flatMap((clue) => clue.vocabularyIds);
  return [...new Set(ids)];
}
