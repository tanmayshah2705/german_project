import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { searchContent } from '../services/searchService';

const TYPE_LABEL_KEYS: Record<string, string> = {
  vocabulary: 'search.type.vocabulary',
  culturalTopic: 'search.type.culturalTopic',
  lesson: 'search.type.lesson',
  comparison: 'search.type.comparison',
  activity: 'search.type.activity',
  quiz: 'search.type.quiz',
  category: 'search.type.category',
};

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();
  const initial = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initial);

  useEffect(() => {
    setQuery(initial);
  }, [initial]);

  const results = useMemo(() => searchContent(query), [query]);

  const submit = (value: string) => {
    setQuery(value);
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('search.title')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('search.title')}</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">{t('search.hint')}</p>

      <label className="relative mt-8 block max-w-xl">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => submit(event.target.value)}
          placeholder={t('search.placeholder')}
          className="w-full rounded-2xl border border-ink/12 bg-white py-4 pl-12 pr-4 text-base shadow-card focus:border-saffron focus:outline-none"
          autoFocus
        />
      </label>

      {query.trim() !== '' && (
        <p className="mt-6 text-sm text-ink-muted">
          {t('search.results')}: {results.length}
        </p>
      )}

      {query.trim() !== '' && results.length === 0 && (
        <div className="mt-8 paper-panel max-w-xl">
          <p className="font-semibold">{t('search.empty')}</p>
          <p className="mt-1 text-sm text-ink-soft">{t('search.tryAnother')}</p>
        </div>
      )}

      <ul className="mt-6 max-w-3xl space-y-3">
        {results.map((result) => (
          <li key={`${result.type}-${result.id}`}>
            <Link
              to={result.path}
              className="card-hover block p-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="chip bg-forest/10 text-forest-dark">
                  {t(TYPE_LABEL_KEYS[result.type] ?? 'search.title')}
                </span>
                <h2 className="font-display text-lg font-semibold">{result.title}</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{result.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
