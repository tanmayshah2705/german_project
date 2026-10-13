import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { lessons } from '../data/lessons';
import { categoryById } from '../data/categories';
import { CategoryIcon } from '../components/CategoryIcon';

export function LearnPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();

  const completedCount = lessons.filter((lesson) =>
    progress.completedLessons.includes(lesson.id),
  ).length;

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.learn')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('learn.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('learn.intro')}</p>

      <p className="mt-6 chip bg-forest/10 text-forest-dark">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        {t('learn.completedLessons')}: {completedCount} / {lessons.length}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {lessons.map((lesson, index) => {
          const done = progress.completedLessons.includes(lesson.id);
          const category = categoryById(lesson.category);
          return (
            <Link
              key={lesson.id}
              to={`/learn/${lesson.category}`}
              className="card-hover group flex flex-col p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CategoryIcon id={lesson.category} className="h-6 w-6 text-saffron" />
                  <span className="text-xs font-bold uppercase tracking-widest text-ink-muted">
                    {t('learn.step')} {index + 1}
                  </span>
                </div>
                {done && (
                  <span className="chip bg-forest/10 text-forest-dark">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('common.completed')}
                  </span>
                )}
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold">{pick(lesson.title)}</h2>
              <p className="mt-1 text-sm font-medium text-saffron-dark">{pick(category.name)}</p>
              <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{pick(lesson.summary)}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="chip bg-gold/15 text-ink-soft">{lesson.difficulty}</span>
                <span className="inline-flex items-center gap-2 font-semibold text-saffron-dark group-hover:underline">
                  {done ? t('common.continue') : t('learn.startLesson')}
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
