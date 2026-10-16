import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, RotateCcw, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { useQueryState } from '../hooks/useQueryState';
import { Select } from '../components/Select';
import { vocabulary } from '../data/vocabulary';
import { categories } from '../data/categories';
import type { CategoryId } from '../types';

type ViewMode = 'flashcards' | 'browse';
type LearnedFilter = 'all' | 'learned' | 'unlearned';

function isCategoryId(value: string): value is CategoryId {
  return categories.some((category) => category.id === value);
}

export function VocabularyPage() {
  const { t, pick } = useLanguage();
  const { progress, setVocabularyLearned } = useProgress();

  const [view, setView] = useState<ViewMode>('flashcards');
  // Search text lives in the URL so a link such as
  // /vocabulary?category=food&q=Brot arrives with the box already filled in.
  const [query, setQuery] = useQueryState('q', '');
  const [filter, setFilter] = useState<LearnedFilter>('all');
  // Category lives in the URL only — one source of truth for one control.
  const [categoryParam, setCategoryParam] = useQueryState('category', 'all');
  const categoryFilter: CategoryId | 'all' = isCategoryId(categoryParam) ? categoryParam : 'all';
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const selectCategory = (next: string) => {
    setCategoryParam(next);
    setCardIndex(0);
  };

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return vocabulary.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
      const learned = progress.learnedVocabulary.includes(entry.id);
      if (filter === 'learned' && !learned) return false;
      if (filter === 'unlearned' && learned) return false;
      if (!needle) return true;
      return (
        entry.germanWord.toLowerCase().includes(needle) ||
        entry.englishMeaning.toLowerCase().includes(needle) ||
        entry.exampleGerman.toLowerCase().includes(needle)
      );
    });
  }, [query, filter, categoryFilter, progress.learnedVocabulary]);

  const current = filtered[Math.min(cardIndex, Math.max(0, filtered.length - 1))];
  const learnedCount = progress.learnedVocabulary.length;

  const goCard = (direction: 1 | -1) => {
    setFlipped(false);
    setCardIndex((index) => {
      const next = index + direction;
      if (next < 0) return filtered.length - 1;
      if (next >= filtered.length) return 0;
      return next;
    });
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.vocabulary')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('vocab.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('vocab.intro')}</p>

      {/* Progress bar */}
      <div className="mt-6">
        <p className="text-sm font-semibold text-ink-soft">
          {t('vocab.progress')}: {learnedCount} / {vocabulary.length}
        </p>
        <div className="mt-2 h-2 w-full max-w-md overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-forest transition-all duration-500"
            style={{ width: `${(learnedCount / vocabulary.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex rounded-xl border border-ink/12 bg-white p-1">
          <button
            type="button"
            onClick={() => setView('flashcards')}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              view === 'flashcards' ? 'bg-forest text-ivory-50' : 'text-ink-soft'
            }`}
          >
            {t('vocab.flashcards')}
          </button>
          <button
            type="button"
            onClick={() => setView('browse')}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              view === 'browse' ? 'bg-forest text-ivory-50' : 'text-ink-soft'
            }`}
          >
            {t('vocab.browse')}
          </button>
        </div>

        <label className="relative flex-1 min-w-52">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCardIndex(0);
              setFlipped(false);
            }}
            placeholder={t('vocab.searchPlaceholder')}
            className="w-full rounded-xl border border-ink/12 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-saffron focus:outline-none"
          />
        </label>

        <Select
          controlId="vocab-filter-learned"
          label={t('vocab.filterByProgress')}
          hideLabel
          value={filter}
          onChange={(next) => {
            setFilter(next as LearnedFilter);
            setCardIndex(0);
          }}
          options={[
            { value: 'all', label: t('vocab.filterAll') },
            { value: 'unlearned', label: t('vocab.filterUnlearned') },
            { value: 'learned', label: t('vocab.filterLearned') },
          ]}
        />

        <Select
          controlId="vocab-filter-category"
          label={t('vocab.filterByCategory')}
          hideLabel
          value={categoryFilter}
          onChange={selectCategory}
          options={[
            { value: 'all', label: t('vocab.filterAllCategories') },
            ...categories.map((category) => ({
              value: category.id as string,
              label: pick(category.name),
            })),
          ]}
        />
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-ink-soft">{t('vocab.noResults')}</p>
      )}

      {/* Flashcards */}
      {view === 'flashcards' && filtered.length > 0 && current && (
        <div className="mt-10">
          <div className="mx-auto max-w-xl">
            <button
              type="button"
              onClick={() => setFlipped((value) => !value)}
              className="flip-card block w-full text-left"
              aria-label={t('vocab.flip')}
            >
              <div className={`flip-3d relative h-72 ${flipped ? 'is-flipped' : ''}`}>
                {/* Front */}
                <div className="flip-face card absolute inset-0 flex flex-col items-center justify-center bg-white p-8">
                  <p className="font-display text-4xl font-semibold text-forest-dark">
                    {current.article ? `${current.article} ` : ''}
                    {current.germanWord}
                  </p>
                  {current.plural && (
                    <p className="mt-2 text-sm text-ink-muted">
                      {t('vocab.plural')}: {current.plural}
                    </p>
                  )}
                  <p className="mt-6 text-sm text-saffron-dark">{t('vocab.flip')} →</p>
                </div>
                {/* Back */}
                <div className="flip-face flip-face-back card absolute inset-0 flex flex-col items-center justify-center bg-ivory-100 p-8">
                  <p className="font-display text-2xl font-semibold">{current.englishMeaning}</p>
                  <p className="mt-4 text-center italic text-ink-soft">„{current.exampleGerman}“</p>
                  <p className="mt-2 text-center text-sm text-ink-muted">{current.exampleEnglish}</p>
                </div>
              </div>
            </button>

            <div className="mt-6 flex items-center justify-between">
              <button type="button" onClick={() => goCard(-1)} className="btn-secondary">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {t('common.previous')}
              </button>
              <span className="text-sm text-ink-muted">
                {cardIndex + 1} / {filtered.length}
              </span>
              <button type="button" onClick={() => goCard(1)} className="btn-secondary">
                {t('common.next')}
              </button>
            </div>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setVocabularyLearned(current.id, !progress.learnedVocabulary.includes(current.id))}
                className={
                  progress.learnedVocabulary.includes(current.id) ? 'btn-primary' : 'btn-saffron'
                }
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {progress.learnedVocabulary.includes(current.id)
                  ? t('vocab.unmarkLearned')
                  : t('vocab.markLearned')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Browse table */}
      {view === 'browse' && filtered.length > 0 && (
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {filtered.map((entry) => {
            const learned = progress.learnedVocabulary.includes(entry.id);
            return (
              <div key={entry.id} className="card p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-semibold text-forest-dark">
                      {entry.article ? `${entry.article} ` : ''}
                      {entry.germanWord}
                    </p>
                    <p className="text-sm text-saffron-dark">{entry.englishMeaning}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVocabularyLearned(entry.id, !learned)}
                    className={`chip shrink-0 ${
                      learned ? 'bg-forest text-ivory-50' : 'bg-ink/5 text-ink-soft'
                    }`}
                    aria-pressed={learned}
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {learned ? t('vocab.learned') : t('vocab.markLearned')}
                  </button>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold">{t('vocab.example')}:</span> „{entry.exampleGerman}“ —{' '}
                  {entry.exampleEnglish}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {pick(entry.culturalContext)}
                </p>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10">
        <Link to="/quizzes" className="btn-secondary">
          {t('nav.quizzes')} →
        </Link>
      </div>
    </div>
  );
}
