import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { QuizAttempt, StudentProgress } from '../types';
import * as progressService from '../services/progressService';

interface ProgressValue {
  progress: StudentProgress;
  completeLesson: (lessonId: string) => void;
  setVocabularyLearned: (vocabId: string, learned: boolean) => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  completeActivity: (activityId: string) => void;
  setLastVisitedLesson: (lessonId: string, stepIndex: number) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StudentProgress>(() => progressService.loadProgress());

  useEffect(() => progressService.subscribeProgress(setProgress), []);

  const value = useMemo<ProgressValue>(
    () => ({
      progress,
      completeLesson: progressService.completeLesson,
      setVocabularyLearned: progressService.setVocabularyLearned,
      recordQuizAttempt: progressService.recordQuizAttempt,
      completeActivity: progressService.completeActivity,
      setLastVisitedLesson: progressService.setLastVisitedLesson,
      resetProgress: progressService.resetProgress,
    }),
    [progress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
