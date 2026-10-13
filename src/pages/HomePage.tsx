import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { categories } from '../data/categories';
import { vocabulary } from '../data/vocabulary';
import { CategoryIcon } from '../components/CategoryIcon';

const HOW_STEPS = [
  { icon: '🔍', titleKey: 'home.howDiscover', textKey: 'home.howDiscoverText' },
  { icon: '⚖️', titleKey: 'home.howCompare', textKey: 'home.howCompareText' },
  { icon: '📖', titleKey: 'home.howLearn', textKey: 'home.howLearnText' },
  { icon: '✏️', titleKey: 'home.howPractice', textKey: 'home.howPracticeText' },
] as const;

/** One word per category for the homepage strip. */
const FEATURED_WORDS = ['vocab-food-02', 'vocab-festivals-04', 'vocab-family-01', 'vocab-etiquette-10'];

export function HomePage() {
  const { t, pick } = useLanguage();
  const featured = FEATURED_WORDS.map((id) => vocabulary.find((entry) => entry.id === id)).filter(
    (entry) => entry !== undefined,
  );

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/8 bg-gradient-to-b from-ivory-100 to-ivory-50">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="label-eyebrow">Deutsch lernen durch Kultur</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Kulturbrücke
            </h1>
            <p className="mt-4 font-display text-xl text-saffron-dark md:text-2xl">
              {t('home.heroTagline')}
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">{t('home.heroText')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/learn" className="btn-primary">
                {t('home.startLearning')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/explore" className="btn-secondary">
                {t('home.exploreCultures')}
              </Link>
            </div>
          </div>
          <div className="relative hidden md:block" aria-hidden="true">
            <div className="paper-panel rotate-1 shadow-lift">
              <p className="font-display text-5xl">🍛</p>
              <p className="mt-2 font-semibold">Indien</p>
              <p className="text-sm text-ink-soft">Reis, Gewürze, Gemeinschaft</p>
            </div>
            <div className="paper-panel absolute -bottom-6 -left-6 -rotate-2 shadow-lift">
              <p className="font-display text-5xl">🥨</p>
              <p className="mt-2 font-semibold">Deutschland</p>
              <p className="text-sm text-ink-soft">Brot, Struktur, Pünktlichkeit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured topics */}
      <section className="container-page py-14">
        <p className="label-eyebrow">{t('home.topicsTitle')}</p>
        <h2 className="mt-2 text-3xl font-semibold">{t('home.topicsTitle')}</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">{t('home.topicsText')}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/explore/germany/${category.id}`}
              className="card-hover group p-5"
            >
              <CategoryIcon
                id={category.id}
                className="h-7 w-7 text-saffron transition-transform group-hover:scale-110"
              />
              <h3 className="mt-3 text-lg font-semibold">{pick(category.name)}</h3>
              <p className="mt-1 text-sm text-ink-soft">{pick(category.tagline)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-ink/8 bg-ivory-100/60 py-14">
        <div className="container-page">
          <h2 className="text-3xl font-semibold">{t('home.howTitle')}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_STEPS.map((step, index) => (
              <div key={step.titleKey} className="relative">
                <span className="text-3xl" aria-hidden="true">
                  {step.icon}
                </span>
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-ink-muted">
                  {index + 1}
                </p>
                <h3 className="text-lg font-semibold">{t(step.titleKey)}</h3>
                <p className="mt-1 text-sm text-ink-soft">{t(step.textKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Germany × India bridge */}
      <section className="container-page py-14">
        <div className="paper-panel relative overflow-hidden">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
            <div className="text-center md:text-right">
              <p className="font-display text-6xl" aria-hidden="true">
                🇩🇪
              </p>
              <p className="mt-2 text-xl font-semibold">{t('compare.germany')}</p>
            </div>
            <div className="hidden h-40 w-px bg-gradient-to-b from-transparent via-gold to-transparent md:block" />
            <div className="text-center md:text-left">
              <p className="font-display text-6xl" aria-hidden="true">
                🇮🇳
              </p>
              <p className="mt-2 text-xl font-semibold">{t('compare.india')}</p>
            </div>
          </div>
          <h2 className="mt-8 text-center font-display text-3xl">{t('home.bridgeTitle')}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-ink-soft">
            {t('home.bridgeText')}
          </p>
          <div className="mt-6 text-center">
            <Link to="/compare" className="btn-saffron">
              {t('home.bridgeCta')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured vocabulary */}
      <section className="border-y border-ink/8 bg-ivory-100/60 py-14">
        <div className="container-page">
          <p className="label-eyebrow">{t('home.vocabTitle')}</p>
          <h2 className="mt-2 text-3xl font-semibold">{t('home.vocabTitle')}</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">{t('home.vocabText')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((entry) => (
              <div key={entry.id} className="card p-5">
                <p className="font-display text-xl font-semibold text-forest-dark">
                  {entry.article ? `${entry.article} ` : ''}
                  {entry.germanWord}
                </p>
                <p className="mt-1 text-sm font-medium text-saffron-dark">{entry.englishMeaning}</p>
                <p className="mt-3 text-sm italic leading-relaxed text-ink-soft">
                  „{entry.exampleGerman}“
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link to="/vocabulary" className="btn-secondary">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {t('home.vocabAll')}
            </Link>
          </div>
        </div>
      </section>

      {/* Start journey */}
      <section className="container-page py-16 text-center">
        <h2 className="font-display text-3xl font-semibold">{t('home.journeyTitle')}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-ink-soft">{t('home.journeyText')}</p>
        <div className="mt-8">
          <Link to="/learn" className="btn-primary">
            {t('home.journeyCta')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
