import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import {
  buildVocabularySprint,
  culturePairs,
  everydaySituations,
  everydaySituationChallenges,
  listeningChallenges,
  miniGames,
  satzbauChallenges,
} from '../data/miniGames';
import type { MiniGameId } from '../data/miniGames';
import { recordGameUnit } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import { NotFoundPage } from './NotFoundPage';

const VALID_IDS: MiniGameId[] = [
  'wortschatz-sprint',
  'satzbau',
  'kultur-paare',
  'alltagssituationen',
  'hoer-zu',
];

function isMiniGameId(value: string | undefined): value is MiniGameId {
  return VALID_IDS.includes(value as MiniGameId);
}

/** Speech synthesis availability, checked before calling this a listening task. */
function useSpeechAvailable() {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const check = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailable(voices.some((voice) => voice.lang.toLowerCase().startsWith('de')));
    };
    check();
    window.speechSynthesis.addEventListener('voiceschanged', check);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', check);
  }, []);
  return available;
}

export function MiniGamesPage() {
  const { gameId } = useParams();
  const { t, pick } = useLanguage();
  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);
  const speechAvailable = useSpeechAvailable();

  const info = miniGames.find((game) => game.id === gameId);

  const challenges = useMemo(() => {
    if (!isMiniGameId(gameId)) return [];
    switch (gameId) {
      case 'wortschatz-sprint':
        return buildVocabularySprint(info?.roundSize ?? 12, round + 1);
      case 'satzbau':
        return satzbauChallenges();
      case 'alltagssituationen':
        return everydaySituationChallenges();
      case 'hoer-zu':
        return listeningChallenges(info?.roundSize ?? 6);
      case 'kultur-paare':
        return [];
    }
  }, [gameId, info, round]);

  if (!isMiniGameId(gameId) || !info) return <NotFoundPage />;

  const taskCount = challenges.length;
  const solvedCount = Object.values(solved).filter(Boolean).length;
  const finished = taskCount > 0 && solvedCount === taskCount;

  const finish = (challengeId: string, result: ChallengeResult) => {
    if (!result.correct) return;
    setSolved((previous) => {
      const next = { ...previous, [challengeId]: true };
      if (Object.values(next).filter(Boolean).length === taskCount && !saved) {
        setSaved(true);
        recordGameUnit(gameId, `${gameId}-round`, Math.round((taskCount / taskCount) * 100), true);
        trackEvent({ kind: 'vocabularyExercise', id: `${gameId}-round` });
      }
      return next;
    });
  };

  const restart = () => {
    setRound((current) => current + 1);
    setSolved({});
    setSaved(false);
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <Link to="/games" className="text-sm text-ink-muted hover:text-saffron-dark">
        <ArrowLeft className="mr-1 inline h-4 w-4" aria-hidden="true" />
        {t('nav.games')}
      </Link>

      <header className="mt-4">
        <p className="label-eyebrow">{t('nav.miniGames')}</p>
        <h1 className="mt-2 text-4xl font-semibold">{pick(info.title)}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{pick(info.description)}</p>
        <p className="mt-2 text-sm text-ink-muted">
          {t('games.objectives')}: {pick(info.objective)}
        </p>
      </header>

      {/* --- Hör zu: honest labelling --- */}
      {gameId === 'hoer-zu' && !speechAvailable && (
        <p className="mt-4 max-w-2xl rounded-xl border border-gold/40 bg-gold-light/20 px-4 py-3 text-sm text-ink-soft" role="status">
          {pick({
            de: 'Keine deutsche Browserstimme gefunden. Diese Runde läuft deshalb ohne Audio — sie ist dann eine Leseübung, keine Hörübung.',
            en: 'No German browser voice found. This round therefore runs without audio — it is then a reading exercise, not a listening one.',
          })}
        </p>
      )}

      {/* --- Kultur-Paare: its own interaction --- */}
      {gameId === 'kultur-paare' ? (
        <section className="mt-8 space-y-4">
          {culturePairs.map((pair) => (
            <article key={pair.id} className="card p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="paper-panel">
                  <p className="label-eyebrow">{t('nav.germany')}</p>
                  <p className="mt-1 font-semibold text-forest-dark">{pair.german}</p>
                </div>
                <div className="paper-panel">
                  <p className="label-eyebrow">{t('nav.india')}</p>
                  <p className="mt-1 font-semibold text-saffron-dark">{pair.indian}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{pair.explanation}</p>
            </article>
          ))}
          <p className="text-sm text-ink-muted">
            {pick({
              de: 'Diese Paare zeigen Ähnlichkeiten in der Form — nicht Gleichheit. Genau dieser Unterschied ist die Lektion.',
              en: 'These pairs show similarities in form — not sameness. That difference is the lesson.',
            })}
          </p>
          <Link to="/compare" className="btn-secondary">
            {pick({ de: 'Vergleiche vertiefen', en: 'Go deeper with comparisons' })}
          </Link>
        </section>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
            <span>
              {pick({ de: 'Gelöst', en: 'Solved' })}: {solvedCount} / {taskCount}
            </span>
            <button type="button" onClick={restart} className="btn-secondary">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {pick({ de: 'Neue Runde', en: 'New round' })}
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {challenges.map((challenge) => (
              <div key={challenge.id}>
                <ChallengeCard
                  challenge={challenge}
                  onResolved={(result) => finish(challenge.id, result)}
                />
                {solved[challenge.id] && (
                  <p className="mt-2 text-sm font-semibold text-forest-dark">✓ {pick({ de: 'gelöst', en: 'solved' })}</p>
                )}
              </div>
            ))}
          </div>

          {finished && (
            <p className="mt-6 rounded-xl border border-forest/30 bg-forest/5 p-4 font-semibold text-forest-dark" role="status">
              {pick({ de: 'Runde abgeschlossen!', en: 'Round completed!' })}
            </p>
          )}
        </>
      )}

      {/* --- links into the real learning material --- */}
      <section className="card mt-8 max-w-3xl p-6">
        <p className="label-eyebrow">{pick({ de: 'Passt dazu', en: 'Goes with this' })}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link to="/vocabulary" className="btn-secondary">
            {t('nav.vocabulary')}
          </Link>
          <Link to="/quizzes" className="btn-secondary">
            {t('nav.quizzes')}
          </Link>
          <Link to="/expressions" className="btn-secondary">
            {t('nav.expressions')}
          </Link>
          {everydaySituations.length > 0 && (
            <Link to="/scenarios" className="btn-secondary">
              {t('nav.scenarios')}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
