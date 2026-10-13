import { Link } from 'react-router-dom';
import { BookOpen, ListChecks, RotateCcw, Trophy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { categories } from '../data/categories';
import { lessons } from '../data/lessons';
import { vocabulary } from '../data/vocabulary';
import { quizMetas, getQuizQuestions } from '../data/quizzes';
import { activities } from '../data/activities';

function StatCard({
  icon,
  label,
  value,
  total,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  total: number;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <span className="text-2xl" aria-hidden="true">
          {icon}
        </span>
        <p className="text-sm font-semibold text-ink-soft">{label}</p>
      </div>
      <p className="mt-3 text-3xl font-bold text-forest-dark">
        {value} <span className="text-lg font-medium text-ink-muted">/ {total}</span>
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full rounded-full bg-saffron transition-all duration-500"
          style={{ width: `${total > 0 ? (value / total) * 100 : 0}%` }}
        />
      </div>
    </div>
  );
}

export function ProgressPage() {
  const { t, pick } = useLanguage();
  const { progress, resetProgress } = useProgress();

  const overallTotal = lessons.length + vocabulary.length + quizMetas.length + activities.length;
  const overallDone =
    progress.completedLessons.length +
    progress.learnedVocabulary.length +
    new Set(progress.quizAttempts.map((attempt) => attempt.quizId)).size +
    progress.completedActivities.length;

  const lastLesson = lessons.find((lesson) => lesson.id === progress.lastVisitedLesson?.lessonId);

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.progress')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('progress.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('progress.intro')}</p>

      {/* Overall */}
      <div className="paper-panel mt-8">
        <p className="text-sm font-semibold text-ink-soft">{t('progress.percent')}</p>
        <p className="mt-2 text-5xl font-bold text-forest-dark">
          {overallTotal > 0 ? Math.round((overallDone / overallTotal) * 100) : 0} %
        </p>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold via-saffron to-forest transition-all duration-700"
            style={{ width: `${overallTotal > 0 ? (overallDone / overallTotal) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<BookOpen />}
          label={t('progress.lessons')}
          value={progress.completedLessons.length}
          total={lessons.length}
        />
        <StatCard
          icon={<span aria-hidden="true">🗣️</span>}
          label={t('progress.vocabulary')}
          value={progress.learnedVocabulary.length}
          total={vocabulary.length}
        />
        <StatCard
          icon={<Trophy />}
          label={t('progress.quizzes')}
          value={new Set(progress.quizAttempts.map((attempt) => attempt.quizId)).size}
          total={quizMetas.length}
        />
        <StatCard
          icon={<ListChecks />}
          label={t('progress.activities')}
          value={progress.completedActivities.length}
          total={activities.length}
        />
      </div>

      {/* Continue */}
      {lastLesson && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{t('progress.lastLesson')}</h2>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 card p-5">
            <div>
              <p className="font-semibold">{pick(lastLesson.title)}</p>
              <p className="text-sm text-ink-muted">
                {t('learn.step')} {(progress.lastVisitedLesson?.stepIndex ?? 0) + 1}
              </p>
            </div>
            <Link to={`/learn/${lastLesson.category}`} className="btn-saffron">
              {t('progress.continue')}
            </Link>
          </div>
        </section>
      )}

      {/* By category */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{t('progress.byCategory')}</h2>
        <div className="mt-4 space-y-3">
          {categories.map((category) => {
            const catLessons = lessons.filter((lesson) => lesson.category === category.id);
            const catVocab = vocabulary.filter((entry) => entry.category === category.id);
            const doneLessons = catLessons.filter((lesson) =>
              progress.completedLessons.includes(lesson.id),
            ).length;
            const doneVocab = catVocab.filter((entry) =>
              progress.learnedVocabulary.includes(entry.id),
            ).length;
            const total = catLessons.length + catVocab.length;
            const done = doneLessons + doneVocab;
            const percent = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <div key={category.id} className="card p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{pick(category.name)}</span>
                  <span className="text-ink-muted">
                    {done} / {total} ({percent} %)
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10">
                  <div
                    className="h-full rounded-full bg-forest transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quiz scores */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{t('progress.quizPerformance')}</h2>
        {progress.quizAttempts.length === 0 ? (
          <p className="mt-3 text-ink-soft">{t('progress.noQuizzes')}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {progress.quizAttempts
              .slice()
              .reverse()
              .slice(0, 10)
              .map((attempt, index) => {
                const meta = quizMetas.find((item) => item.id === attempt.quizId);
                const questions = getQuizQuestions(attempt.quizId).length;
                return (
                  <li key={`${attempt.quizId}-${attempt.completedAt}-${index}`} className="card flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
                    <span className="font-semibold">
                      {meta ? pick(meta.title) : attempt.quizId}
                    </span>
                    <span className="text-ink-soft">
                      {attempt.correct} {t('common.of')} {attempt.total || questions} · {attempt.score} %
                    </span>
                    <span className="text-xs text-ink-muted">
                      {new Date(attempt.completedAt).toLocaleDateString()}
                    </span>
                  </li>
                );
              })}
          </ul>
        )}
      </section>

      {/* Reset */}
      <div className="mt-12 border-t border-ink/10 pt-6">
        <button
          type="button"
          onClick={() => {
            if (window.confirm(t('progress.resetConfirm'))) resetProgress();
          }}
          className="btn-secondary text-clay"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {t('progress.reset')}
        </button>
      </div>
    </div>
  );
}
