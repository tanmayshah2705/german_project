import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Flag } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTopicsByCountry } from '../data/cultures';
import type { CountryCode } from '../types';
import { CategoryIcon } from '../components/CategoryIcon';

function isCountry(value: string | undefined): value is CountryCode {
  return value === 'germany' || value === 'india';
}

const COUNTRY_META: Record<CountryCode, { flag: string; nameKey: string; switchKey: string }> = {
  germany: { flag: '🇩🇪', nameKey: 'nav.germany', switchKey: 'explore.switchToIndia' },
  india: { flag: '🇮🇳', nameKey: 'nav.india', switchKey: 'explore.switchToGermany' },
};

export function ExplorePage() {
  const { country } = useParams();
  const { t, pick } = useLanguage();
  const active: CountryCode = isCountry(country) ? country : 'germany';
  const topics = getTopicsByCountry(active);
  const meta = COUNTRY_META[active];
  const other: CountryCode = active === 'germany' ? 'india' : 'germany';

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('explore.title')}</p>
      <h1 className="mt-2 text-4xl font-semibold">
        {meta.flag} {t(meta.nameKey)}
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('explore.intro')}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to={`/explore/${active}`}
          className="chip bg-forest/10 text-forest-dark"
          aria-current="page"
        >
          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
          {t(meta.nameKey)}
        </Link>
        <Link to={`/explore/${other}`} className="chip bg-ink/5 text-ink-soft hover:bg-saffron/10">
          {t(meta.switchKey)}
        </Link>
        <Link to="/compare" className="chip bg-gold/15 text-ink-soft hover:bg-gold/25">
          {t('nav.compare')} →
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {topics.map((topic) => (
          <article key={topic.id} className="card-hover flex flex-col overflow-hidden">
            {topic.images[0] && (
              <img
                src={topic.images[0].src}
                alt={pick(topic.images[0].alt)}
                className="h-48 w-full object-cover"
                loading="lazy"
              />
            )}
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2">
                <CategoryIcon id={topic.category} className="h-5 w-5 text-saffron" />
                <span className="text-xs font-bold uppercase tracking-widest text-ink-muted">
                  {pick(
                    topic.category === 'food'
                      ? { de: 'Essen', en: 'Food' }
                      : topic.category === 'festivals'
                        ? { de: 'Feste', en: 'Festivals' }
                        : topic.category === 'family'
                          ? { de: 'Familie', en: 'Family' }
                          : topic.category === 'education'
                            ? { de: 'Bildung', en: 'Education' }
                            : topic.category === 'work'
                              ? { de: 'Arbeit', en: 'Work' }
                              : topic.category === 'etiquette'
                                ? { de: 'Etikette', en: 'Etiquette' }
                                : { de: 'Alltag', en: 'Everyday' },
                  )}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold">{pick(topic.title)}</h2>
              <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{pick(topic.description)}</p>
              <div className="mt-5">
                <Link
                  to={`/explore/${topic.country}/${topic.slug}`}
                  className="inline-flex items-center gap-2 font-semibold text-saffron-dark hover:underline"
                >
                  {t('common.details')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
