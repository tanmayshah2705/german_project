import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { getRegionsByCountry, mapRegions } from '../data/regions';
import { getVocabularyByIds } from '../data/vocabulary';
import { getActivityById } from '../data/activities';
import { recordRegionVisit } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import type { CountryCode } from '../types';

/**
 * Cultural map.
 *
 * The visualisation is explicitly a *locator diagram*: regions are markers at
 * approximate positions, no borders are drawn, and the labels state this. The
 * list of regions is the primary, keyboard- and screen-reader-friendly way to
 * navigate — the diagram is an addition, not the only route.
 */
export function MapsPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();
  const [country, setCountry] = useState<CountryCode>('germany');
  const [selected, setSelected] = useState<string | null>(null);

  const regions = getRegionsByCountry(country);
  const region = mapRegions.find((entry) => entry.id === selected) ?? regions[0];
  const vocabulary = getVocabularyByIds(region?.vocabularyIds ?? []);
  const activity = region?.activityId ? getActivityById(region.activityId) : undefined;

  const visit = (regionId: string) => {
    setSelected(regionId);
    if (!progress.visitedRegions.includes(regionId)) {
      recordRegionVisit(regionId);
      trackEvent({ kind: 'exploration', id: `region-${regionId}`, amount: 5 });
    }
  };

  const highlight = progress.visitedRegions;

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.maps')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('maps.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{pick({ de: 'Diese Ansicht ist eine Orientierungskarte mit Markierungen — keine maßstabsgetreue Landkarte. Grenzen werden bewusst nicht gezeichnet, weil eine vereinfachte Grenze eine Aussage wäre, die dieses Projekt nicht belegen kann.', en: 'This view is a locator diagram with markers — not a map to scale. Borders are deliberately not drawn, because a simplified border would make a claim this project cannot support.' })}</p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t('maps.title')}>
        {(['germany', 'india'] as CountryCode[]).map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={country === code}
            onClick={() => {
              setCountry(code);
              setSelected(null);
            }}
            className={`chip ${country === code ? 'bg-forest text-ivory-50' : 'bg-ink/5 text-ink-soft'}`}
          >
            {code === 'germany' ? t('nav.germany') : t('nav.india')}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="card p-5">
          <h2 className="font-display text-lg font-semibold">{t('maps.regionList')}</h2>
          <p className="mt-1 text-xs text-ink-muted">
            {pick({ de: 'Alle Regionen als Liste — mit Tastatur bedienbar.', en: 'Every region as a list — operable with the keyboard.' })}
          </p>

          {/* Locator diagram: markers only, no borders. */}
          <div className="relative mt-4 h-64 overflow-hidden rounded-2xl border border-ink/10 bg-ivory-100">
            {regions.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => visit(entry.id)}
                aria-pressed={region?.id === entry.id}
                aria-label={pick(entry.name)}
                title={pick(entry.name)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-xs font-semibold shadow-card transition-transform hover:scale-110 ${
                  region?.id === entry.id
                    ? 'bg-forest text-ivory-50'
                    : highlight.includes(entry.id)
                      ? 'bg-saffron/80 text-white'
                      : 'bg-white text-ink-soft'
                }`}
                style={{ left: `${entry.x}%`, top: `${entry.y}%` }}
              >
                {pick(entry.name)}
              </button>
            ))}
          </div>

          <ul className="mt-4 space-y-1">
            {regions.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => visit(entry.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                    region?.id === entry.id ? 'bg-forest/10 font-semibold text-forest-dark' : 'text-ink-soft hover:bg-ink/5'
                  }`}
                >
                  {pick(entry.name)}
                  {highlight.includes(entry.id) && ' · besucht'}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {region && (
          <section className="card p-6">
            <p className="label-eyebrow">
              {region.country === 'germany' ? t('nav.germany') : t('nav.india')}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold">{pick(region.name)}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{pick(region.context)}</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="paper-panel">
                <p className="label-eyebrow">{t('maps.foods')}</p>
                <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                  {region.foods.map((food) => (
                    <li key={food.de}>• {pick(food)}</li>
                  ))}
                </ul>
              </div>
              <div className="paper-panel">
                <p className="label-eyebrow">{t('maps.festivals')}</p>
                <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                  {region.festivals.map((festival) => (
                    <li key={festival.de}>• {pick(festival)}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 paper-panel">
              <p className="label-eyebrow">{t('maps.language')}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(region.languageNotes)}</p>
            </div>

            {vocabulary.length > 0 && (
              <div className="mt-4">
                <p className="label-eyebrow">{t('common.vocabulary')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {vocabulary.map((entry) => (
                    <Link
                      key={entry.id}
                      to={`/vocabulary?q=${encodeURIComponent(entry.germanWord)}`}
                      className="chip bg-forest/10 text-forest-dark"
                    >
                      {entry.article ? `${entry.article} ` : ''}
                      {entry.germanWord} — {entry.englishMeaning}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {(activity || region.activityId) && (
              <Link
                to={activity ? `/activities/${activity.category}?id=${activity.id}` : `/activities/${region.country === 'germany' ? 'everyday' : 'food'}`}
                className="btn-secondary mt-5"
              >
                {t('maps.related')}
              </Link>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
