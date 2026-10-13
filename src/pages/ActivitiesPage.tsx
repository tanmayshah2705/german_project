import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { categories } from '../data/categories';
import { getActivitiesByCategory } from '../data/activities';
import { CategoryIcon } from '../components/CategoryIcon';

export function ActivitiesPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.activities')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('activity.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('activity.intro')}</p>

      <div className="mt-10 space-y-10">
        {categories.map((category) => {
          const acts = getActivitiesByCategory(category.id);
          if (acts.length === 0) return null;
          return (
            <section key={category.id}>
              <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
                <CategoryIcon id={category.id} className="h-6 w-6 text-saffron" />
                {pick(category.name)}
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {acts.map((activity) => {
                  const done = progress.completedActivities.includes(activity.id);
                  const typeLabel =
                    activity.type === 'situation'
                      ? t('activity.situation')
                      : activity.type === 'matching'
                        ? t('activity.matching')
                        : t('activity.sentence');
                  return (
                    <Link
                      key={activity.id}
                      to={`/activities/${category.id}?id=${activity.id}`}
                      className="card-hover group flex flex-col p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="chip bg-gold/15 text-ink-soft">{typeLabel}</span>
                        {done && (
                          <CheckCircle2 className="h-5 w-5 text-forest" aria-label={t('activity.completed')} />
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold">
                        {pick(activity.title)}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                        {pick(activity.instructions)}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-saffron-dark group-hover:underline">
                        {t('activity.start')}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
