import { Link } from 'react-router-dom';
import {
  BookMarked,
  Compass,
  Globe,
  Handshake,
  MapPin,
  Mic,
  PartyPopper,
  Scale,
  Search,
  Swords,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { badgeDefinitions, masteredVocabularyIds } from '../data/achievements';
import { XP_VALUES } from '../services/rewardService';

const ICONS: Record<string, LucideIcon> = {
  Compass,
  BookMarked,
  Handshake,
  Search,
  MapPin,
  Mic,
  PartyPopper,
  Globe,
  Scale,
  Swords,
  Trophy,
};

/** Where a not-yet-earned badge can be worked on. */
const NEXT_STEP: Record<string, { de: string; en: string; to: string }> = {
  'german-explorer': { de: 'Lektionen und Aktivitäten', en: 'Lessons and activities', to: '/learn' },
  'wortschatz-profi': { de: 'Wortschatz-Training', en: 'Vocabulary training', to: '/mini-games/wortschatz-sprint' },
  kulturbruecke: { de: 'Vergleiche lesen', en: 'Read comparisons', to: '/compare' },
  sprachdetektiv: { de: 'Fälle im Kulturdetektiv', en: 'Kulturdetektiv cases', to: '/games/kulturdetektiv' },
  'deutschland-entdecker': { de: 'Escape Deutschland', en: 'Escape Deutschland', to: '/games/escape-deutschland' },
  'aussprache-entdecker': { de: 'Aussprache üben', en: 'Practise pronunciation', to: '/pronunciation' },
  'feste-kenner': { de: 'Feste erkunden', en: 'Explore festivals', to: '/festivals' },
  'karten-entdecker': { de: 'Karten erkunden', en: 'Explore the map', to: '/maps' },
  'myth-buster': { de: 'Klischees prüfen', en: 'Check the myths', to: '/myths' },
  'strategie-profi': { de: 'Kultur-Kampf spielen', en: 'Play Kultur-Kampf', to: '/games/kultur-kampf' },
  kulturkenner: { de: 'Abschluss-Challenge', en: 'Final challenge', to: '/challenge' },
};

export function AchievementsPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();

  const earned = progress.earnedBadges;
  const mastered = masteredVocabularyIds(progress).length;
  const awardedXp = progress.xpAwards.reduce((sum, award) => sum + award.amount, 0);
  const activitiesDone =
    progress.completedLessons.length +
    progress.completedActivities.length +
    progress.quizAttempts.length +
    progress.scenarios.filter((scenario) => scenario.completed).length +
    progress.completedExplorations.length;

  const nextBadges = badgeDefinitions.filter((badge) => !earned.includes(badge.id)).slice(0, 3);

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.achievements')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('ach.title')}</h1>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <p className="label-eyebrow">{t('reward.xp')}</p>
          <p className="mt-1 font-display text-3xl font-semibold text-forest-dark">{progress.xp}</p>
          <p className="mt-1 text-xs text-ink-muted">
            {pick({ de: `${awardedXp} Punkte aus ${progress.xpAwards.length} Ereignissen`, en: `${awardedXp} points from ${progress.xpAwards.length} events` })}
          </p>
        </div>
        <div className="card p-5">
          <p className="label-eyebrow">{t('ach.earned')}</p>
          <p className="mt-1 font-display text-3xl font-semibold text-forest-dark">
            {earned.length} / {badgeDefinitions.length}
          </p>
        </div>
        <div className="card p-5">
          <p className="label-eyebrow">{t('progress.vocabulary')}</p>
          <p className="mt-1 font-display text-3xl font-semibold text-forest-dark">{mastered}</p>
          <p className="mt-1 text-xs text-ink-muted">
            {pick({ de: 'Wörter mit 2× richtiger Antwort in Folge', en: 'Words retrieved correctly twice in a row' })}
          </p>
        </div>
        <div className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Aktivitäten', en: 'Activities' })}</p>
          <p className="mt-1 font-display text-3xl font-semibold text-forest-dark">{activitiesDone}</p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{pick({ de: 'Alle Abzeichen', en: 'All badges' })}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {badgeDefinitions.map((badge) => {
            const Icon = ICONS[badge.icon] ?? Trophy;
            const isEarned = earned.includes(badge.id);
            const { value, target } = badge.progress(progress);
            const ratio = target > 0 ? Math.min(1, value / target) : 0;
            return (
              <article
                key={badge.id}
                className={`card p-5 ${isEarned ? 'border-forest/40 bg-forest/5' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isEarned ? 'bg-forest text-ivory-50' : 'bg-ink/5 text-ink-muted'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{pick(badge.title)}</h3>
                    <p className="text-xs uppercase tracking-wider text-ink-muted">
                      {isEarned ? t('ach.earned') : t('ach.locked')}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{pick(badge.description)}</p>

                <p className="mt-3 text-xs text-ink-muted">
                  <span className="font-semibold">{t('ach.criterion')}:</span> {pick(badge.criterion)}
                </p>

                <div className="mt-3">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10">
                    <div
                      className={`h-full rounded-full transition-all ${isEarned ? 'bg-forest' : 'bg-saffron'}`}
                      style={{ width: `${ratio * 100}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    {Math.min(value, target)} / {target}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {nextBadges.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{t('ach.nextSteps')}</h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-soft">
            {pick({
              de: 'Diese Abzeichen sind am nächsten. Ein Klick führt direkt zur passenden Aktivität.',
              en: 'These badges are closest. One click takes you straight to the right activity.',
            })}
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {nextBadges.map((badge) => {
              const step = NEXT_STEP[badge.id];
              return (
                <Link key={badge.id} to={step?.to ?? '/games'} className="card-hover p-4">
                  <p className="font-semibold">{pick(badge.title)}</p>
                  <p className="mt-1 text-sm text-ink-soft">{step ? pick(step) : ''}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="card mt-10 max-w-3xl p-6">
        <p className="label-eyebrow">{pick({ de: 'Wie Punkte vergeben werden', en: 'How points are awarded' })}</p>
        <ul className="mt-2 space-y-1 text-sm text-ink-soft">
          <li>• {pick({ de: 'Lektion abschließen', en: 'Complete a lesson' })}: {XP_VALUES.lesson} XP</li>
          <li>• {pick({ de: 'Vokabelübung', en: 'Vocabulary exercise' })}: {XP_VALUES.vocabularyExercise} XP</li>
          <li>• {pick({ de: 'Quiz abschließen', en: 'Complete a quiz' })}: {XP_VALUES.quiz} XP</li>
          <li>• {pick({ de: 'Spiel-Etappe', en: 'Game stage' })}: {XP_VALUES.gameLevel} XP</li>
          <li>• {pick({ de: 'Ausspracheübung', en: 'Pronunciation exercise' })}: {XP_VALUES.pronunciationExercise} XP</li>
          <li>• {pick({ de: 'Situation oder Kultur-Aufgabe', en: 'Scenario or cultural task' })}: {XP_VALUES.scenario} XP</li>
        </ul>
        <p className="mt-3 text-xs text-ink-muted">
          {pick({
            de: 'Jedes Ereignis hat einen festen Schlüssel. Dieselbe Lektion zweimal abzuschließen gibt die Punkte nicht doppelt — auch nicht nach einem Neuladen.',
            en: 'Every event has a stable key. Completing the same lesson twice does not grant the points twice — not even after a reload.',
          })}
        </p>
      </section>
    </div>
  );
}
