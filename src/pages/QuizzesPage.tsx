import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { quizMetas, getQuizQuestions } from '../data/quizzes';
import { CategoryIcon } from '../components/CategoryIcon';
import type { CategoryId } from '../types';

export function QuizzesPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();

  const bestScore = (quizId: string): number | null => {
    const attempts = progress.quizAttempts.filter((attempt) => attempt.quizId === quizId);
    if (attempts.length === 0) return null;
    return Math.max(...attempts.map((attempt) => attempt.score));
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.quizzes')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('quiz.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('quiz.intro')}</p>

      <h2 className="mt-10 font-display text-2xl font-semibold">{t('quiz.categoriesTitle')}</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {quizMetas
          .filter((meta) => meta.category !== 'general')
          .map((meta) => {
            const questions = getQuizQuestions(meta.id);
            const best = bestScore(meta.id);
            return (
              <Link
                key={meta.id}
                to={`/quizzes/${meta.id}`}
                className="card-hover group flex flex-col p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <CategoryIcon id={meta.category as CategoryId} className="h-6 w-6 text-saffron" />
                  {best !== null && (
                    <span className="chip bg-forest/10 text-forest-dark">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      {best} %
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{pick(meta.title)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                  {pick(meta.description)}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink-muted">
                    {questions.length} {t('quiz.question')}
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold text-saffron-dark group-hover:underline">
                    {t('quiz.start')}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
}
