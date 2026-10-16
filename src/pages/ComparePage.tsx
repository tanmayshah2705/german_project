import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useQueryState } from '../hooks/useQueryState';
import { categories } from '../data/categories';
import { getComparisonByCategory } from '../data/comparisons';
import { getQuizMetaByCategory } from '../data/quizzes';
import { getVocabularyByIds } from '../data/vocabulary';
import { CategoryIcon } from '../components/CategoryIcon';
import type { CategoryId } from '../types';

function isCategoryId(value: string): value is CategoryId {
  return categories.some((category) => category.id === value);
}

export function ComparePage() {
  const { t, pick } = useLanguage();
  // The URL holds the selected category, so this picker has exactly one
  // source of truth and cannot drift out of sync with a second copy.
  const [categoryParam, setCategoryParam] = useQueryState('category', 'food');
  const selected: CategoryId = isCategoryId(categoryParam) ? categoryParam : 'food';
  const [openInsight, setOpenInsight] = useState<number | null>(null);

  const selectCategory = (next: CategoryId) => {
    setCategoryParam(next);
    setOpenInsight(null);
  };

  const comparison = getComparisonByCategory(selected);
  const vocab = getVocabularyByIds(comparison?.vocabularyIds ?? []);
  const quizId = getQuizMetaByCategory(selected)?.id;

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.compare')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('compare.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('compare.intro')}</p>

      {/* Category picker */}
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t('nav.compare')}>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === selected}
            onClick={() => selectCategory(item.id)}
            className={`chip transition-colors ${
              item.id === selected
                ? 'bg-forest text-ivory-50'
                : 'bg-ink/5 text-ink-soft hover:bg-saffron/10'
            }`}
          >
            <CategoryIcon id={item.id} className="h-3.5 w-3.5" />
            {pick(item.name)}
          </button>
        ))}
      </div>

      {comparison && (
        <>
          {/* Two columns */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="card overflow-hidden">
              <header className="flex items-center gap-3 border-b border-ink/8 bg-ivory-100 px-6 py-4">
                <span className="text-2xl" aria-hidden="true">
                  🇩🇪
                </span>
                <h2 className="font-display text-xl font-semibold">
                  {pick(comparison.germanPerspective.heading)}
                </h2>
              </header>
              <ul className="space-y-3 p-6">
                {comparison.germanPerspective.points.map((point) => (
                  <li key={point.de} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                    {pick(point)}
                  </li>
                ))}
              </ul>
            </section>

            <section className="card overflow-hidden">
              <header className="flex items-center gap-3 border-b border-ink/8 bg-ivory-100 px-6 py-4">
                <span className="text-2xl" aria-hidden="true">
                  🇮🇳
                </span>
                <h2 className="font-display text-xl font-semibold">
                  {pick(comparison.indianPerspective.heading)}
                </h2>
              </header>
              <ul className="space-y-3 p-6">
                {comparison.indianPerspective.points.map((point) => (
                  <li key={point.de} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                    {pick(point)}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Similarities & differences */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="paper-panel">
              <h2 className="font-display text-xl font-semibold text-forest-dark">
                {t('common.similarities')}
              </h2>
              <ul className="mt-4 space-y-3">
                {comparison.similarities.map((item) => (
                  <li key={item.de} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <span aria-hidden="true">🤝</span>
                    {pick(item)}
                  </li>
                ))}
              </ul>
            </section>
            <section className="paper-panel">
              <h2 className="font-display text-xl font-semibold text-clay">
                {t('common.differences')}
              </h2>
              <ul className="mt-4 space-y-3">
                {comparison.differences.map((item) => (
                  <li key={item.de} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <span aria-hidden="true">⚖️</span>
                    {pick(item)}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Expandable observations */}
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold">{t('compare.observations')}</h2>
            <div className="mt-4 space-y-3">
              {comparison.observations.map((insight, index) => {
                const open = openInsight === index;
                return (
                  <div key={insight.title.de} className="card">
                    <button
                      type="button"
                      onClick={() => setOpenInsight(open ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={open}
                    >
                      <span className="font-semibold">{pick(insight.title)}</span>
                      {open ? (
                        <ChevronUp className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
                      )}
                    </button>
                    {open && (
                      <p className="animate-fade-in border-t border-ink/8 px-5 py-4 text-sm leading-relaxed text-ink-soft">
                        {pick(insight.detail)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Vocabulary */}
          {vocab.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-2xl font-semibold">{t('compare.learnWords')}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {vocab.map((entry) => (
                  <div key={entry.id} className="card p-4">
                    <p className="font-semibold text-forest-dark">
                      {entry.article ? `${entry.article} ` : ''}
                      {entry.germanWord}
                    </p>
                    <p className="text-sm text-saffron-dark">{entry.englishMeaning}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CTA links */}
          <nav className="mt-10 flex flex-wrap gap-3" aria-label={t('common.details')}>
            <Link to={`/vocabulary?category=${selected}`} className="btn-secondary">
              {t('compare.practiceVocab')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {quizId && (
              <Link to={`/quizzes/${quizId}`} className="btn-primary">
                {t('compare.takeQuiz')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </>
      )}
    </div>
  );
}
