import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Lightbulb, MapPin, ScrollText } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTopicByCountryAndSlug } from '../data/cultures';
import { getVocabularyByIds } from '../data/vocabulary';
import { getActivityById } from '../data/activities';
import { getLessonById } from '../data/lessons';
import { NotFoundPage } from './NotFoundPage';

export function TopicPage() {
  const { country, slug } = useParams();
  const { t, pick } = useLanguage();

  const topic =
    country === 'germany' || country === 'india'
      ? getTopicByCountryAndSlug(country, slug ?? '')
      : undefined;

  if (!topic) return <NotFoundPage />;

  const vocab = getVocabularyByIds(topic.relatedVocabularyIds);
  const activity = getActivityById(topic.relatedActivityIds[0]);
  const lesson = getLessonById(topic.relatedLessonId);

  return (
    <article className="animate-fade-up">
      <div className="container-page py-10">
        <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
          <Link to="/explore" className="hover:text-saffron-dark">
            {t('explore.title')}
          </Link>
          {' / '}
          <Link
            to={`/explore/${topic.country}`}
            className="hover:text-saffron-dark"
          >
            {topic.country === 'germany' ? t('nav.germany') : t('nav.india')}
          </Link>
          {' / '}
          <span className="text-ink-soft">{pick(topic.title)}</span>
        </nav>

        <h1 className="mt-4 text-4xl font-semibold">
          {topic.country === 'germany' ? '🇩🇪' : '🇮🇳'} {pick(topic.title)}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">
          {pick(topic.introduction)}
        </p>

        {topic.images[0] && (
          <figure className="mt-8 overflow-hidden rounded-2xl border border-ink/10 shadow-card">
            <img
              src={topic.images[0].src}
              alt={pick(topic.images[0].alt)}
              className="max-h-96 w-full object-cover"
            />
            {topic.images[0].attribution && (
              <figcaption className="bg-ivory-100 px-4 py-2 text-xs text-ink-muted">
                {topic.images[0].attribution}
              </figcaption>
            )}
          </figure>
        )}

        {/* Content sections */}
        <div className="mt-10 space-y-8">
          {topic.sections.map((section) => (
            <section key={section.heading.de} className="paper-panel">
              <h2 className="font-display text-2xl font-semibold">{pick(section.heading)}</h2>
              {section.kind === 'list' ? (
                <ul className="mt-4 space-y-3">
                  {section.body.de
                    .split(/(?<=\.)\s+(?=[A-ZÄÖÜ])/)
                    .map((sentence, index) => (
                      <li key={index} className="flex gap-3 leading-relaxed text-ink-soft">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                        <span>
                          {pick({ de: sentence, en: section.body.en.split(/(?<=\.)\s+/)[index] ?? sentence })}
                        </span>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="mt-4 leading-relaxed text-ink-soft">{pick(section.body)}</p>
              )}
            </section>
          ))}
        </div>

        {/* Facts */}
        <section className="mt-10">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
            <Lightbulb className="h-6 w-6 text-gold" aria-hidden="true" />
            {t('explore.facts')}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {topic.facts.map((fact) => (
              <li key={fact.de} className="card p-4 text-sm leading-relaxed text-ink-soft">
                {pick(fact)}
              </li>
            ))}
          </ul>
        </section>

        {/* Traditions */}
        <section className="mt-10">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
            <ScrollText className="h-6 w-6 text-forest" aria-hidden="true" />
            {t('explore.traditions')}
          </h2>
          <ul className="mt-4 space-y-3">
            {topic.traditions.map((tradition) => (
              <li key={tradition.de} className="flex gap-3 leading-relaxed text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                {pick(tradition)}
              </li>
            ))}
          </ul>
        </section>

        {/* Regions */}
        {topic.regions && topic.regions.length > 0 && (
          <section className="mt-10">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
              <MapPin className="h-6 w-6 text-clay" aria-hidden="true" />
              {t('explore.regions')}
            </h2>
            <ul className="mt-4 space-y-3">
              {topic.regions.map((region) => (
                <li key={region.de} className="leading-relaxed text-ink-soft">
                  {pick(region)}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Vocabulary */}
        {vocab.length > 0 && (
          <section className="mt-10">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
              <BookOpen className="h-6 w-6 text-saffron" aria-hidden="true" />
              {t('explore.vocabulary')}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {vocab.map((entry) => (
                <div key={entry.id} className="card p-4">
                  <p className="font-semibold text-forest-dark">
                    {entry.article ? `${entry.article} ` : ''}
                    {entry.germanWord}
                  </p>
                  <p className="text-sm text-saffron-dark">{entry.englishMeaning}</p>
                  <p className="mt-2 text-sm italic text-ink-soft">„{entry.exampleGerman}“</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Links to lesson / comparison / activity */}
        <nav className="mt-12 flex flex-wrap gap-3" aria-label={t('common.details')}>
          {lesson && (
            <Link to={`/learn/${topic.category}`} className="btn-primary">
              {t('explore.lesson')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <Link to={`/compare?category=${topic.category}`} className="btn-secondary">
            {t('explore.gotoComparison')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {activity && (
            <Link to={`/activities/${topic.category}`} className="btn-secondary">
              {t('explore.gotoActivity')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
