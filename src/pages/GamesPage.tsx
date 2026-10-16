import { Link } from 'react-router-dom';
import {
  Compass,
  Handshake,
  ListOrdered,
  MapPin,
  MessagesSquare,
  Search,
  Swords,
  Volume2,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { miniGames } from '../data/miniGames';
import type { MiniGameId } from '../data/miniGames';

interface GameCard {
  id: string;
  title: string;
  subtitle: { de: string; en: string };
  objective: { de: string; en: string };
  difficulty: string;
  duration: { de: string; en: string };
  icon: LucideIcon;
  path: string;
  /** Units that must be completed for the card to read "done". */
  completionKey?: { gameId: 'kultur-kampf' | 'kulturdetektiv' | 'escape-deutschland'; total: number };
}

const mainGames: GameCard[] = [
  {
    id: 'kultur-kampf',
    title: 'Kultur-Kampf',
    subtitle: { de: 'Strategie trifft Sprache', en: 'Strategy meets language' },
    objective: {
      de: 'Wortschatz, Grammatik, Wegbeschreibungen und Satzbau im Spielverlauf.',
      en: 'Vocabulary, grammar, directions and sentence building during play.',
    },
    difficulty: 'A1–A2',
    duration: { de: '10–20 Minuten', en: '10–20 minutes' },
    icon: Swords,
    path: '/games/kultur-kampf',
    completionKey: { gameId: 'kultur-kampf', total: 1 },
  },
  {
    id: 'kulturdetektiv',
    title: 'Der Kulturdetektiv',
    subtitle: { de: 'Lies. Verstehe. Löse den Fall.', en: 'Read. Understand. Solve the case.' },
    objective: {
      de: 'Leseverstehen, Wortschatz im Kontext, Dialogen folgen, Beweise verbinden.',
      en: 'Reading comprehension, vocabulary in context, following dialogue, connecting evidence.',
    },
    difficulty: 'A1–A2',
    duration: { de: '15–25 Minuten pro Fall', en: '15–25 minutes per case' },
    icon: Search,
    path: '/games/kulturdetektiv',
    completionKey: { gameId: 'kulturdetektiv', total: 2 },
  },
  {
    id: 'escape-deutschland',
    title: 'Escape Deutschland',
    subtitle: {
      de: 'Sprich Deutsch. Löse Aufgaben. Entdecke Deutschland.',
      en: 'Speak German. Solve tasks. Discover Germany.',
    },
    objective: {
      de: 'Fünf Alltagssituationen von der Durchsage am Bahnhof bis zum Weihnachtsmarkt.',
      en: 'Five everyday situations, from the station announcement to the Christmas market.',
    },
    difficulty: 'A1–A2',
    duration: { de: '20–35 Minuten', en: '20–35 minutes' },
    icon: MapPin,
    path: '/games/escape-deutschland',
    completionKey: { gameId: 'escape-deutschland', total: 5 },
  },
];

const miniGameIcons: Record<MiniGameId, LucideIcon> = {
  'wortschatz-sprint': Zap,
  satzbau: ListOrdered,
  'kultur-paare': Handshake,
  alltagssituationen: MessagesSquare,
  'hoer-zu': Volume2,
};

const miniGamePaths: Record<MiniGameId, string> = {
  'wortschatz-sprint': '/mini-games/wortschatz-sprint',
  satzbau: '/mini-games/satzbau',
  'kultur-paare': '/mini-games/kultur-paare',
  alltagssituationen: '/mini-games/alltagssituationen',
  'hoer-zu': '/mini-games/hoer-zu',
};

export function GamesPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();

  const unitsDone = (gameId: string, total: number) => {
    const record = progress.games.find((game) => game.gameId === gameId);
    const completed = (record?.units ?? []).filter((unit) => unit.completed).length;
    return { completed, total };
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.games')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('games.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        {pick({
          de: 'Drei Spiele und fünf kurze Übungen. Alle benutzen denselben Wortschatz, dieselben Erklärungen und denselben Fortschritt wie Lektionen und Quizzes.',
          en: 'Three games and five short activities. All of them use the same vocabulary, the same explanations and the same progress as the lessons and quizzes.',
        })}
      </p>

      <section className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mainGames.map((game) => {
          const Icon = game.icon;
          const stats = game.completionKey
            ? unitsDone(game.completionKey.gameId, game.completionKey.total)
            : null;
          const done = stats ? stats.completed >= stats.total : false;
          return (
            <article key={game.id} className="card flex flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/10 text-forest-dark">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">{game.title}</h2>
                  <p className="text-sm text-ink-muted">{pick(game.subtitle)}</p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{pick(game.objective)}</p>

              <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-soft">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-ink-muted">{t('games.difficulty')}</dt>
                  <dd>{game.difficulty}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-ink-muted">{t('games.duration')}</dt>
                  <dd>{pick(game.duration)}</dd>
                </div>
              </dl>

              {stats && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {t('games.progress')}
                  </p>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                    <div
                      className="h-full rounded-full bg-forest transition-all"
                      style={{ width: `${(stats.completed / stats.total) * 100}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    {stats.completed} / {stats.total}
                  </p>
                </div>
              )}

              <Link to={game.path} className={`mt-5 ${done ? 'btn-secondary' : 'btn-primary'}`}>
                {done ? t('games.replay') : stats && stats.completed > 0 ? t('games.continue') : t('games.start')}
              </Link>
            </article>
          );
        })}
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">{t('nav.miniGames')}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          {pick({
            de: 'Kurze Übungen für zwischendurch — jede dauert wenige Minuten und übt einen klaren Bereich.',
            en: 'Short activities for in between — each takes a few minutes and practises one clear area.',
          })}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {miniGames.map((game) => {
            const Icon = miniGameIcons[game.id];
            return (
              <Link key={game.id} to={miniGamePaths[game.id]} className="card-hover p-5">
                <span className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-saffron" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold">{pick(game.title)}</span>
                </span>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(game.description)}</p>
                <p className="mt-2 text-xs uppercase tracking-wider text-ink-muted">
                  {pick(game.objective)} · {game.roundSize} {pick({ de: 'Aufgaben', en: 'tasks' })}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <Link to="/scenarios" className="card-hover flex items-center gap-3 p-5">
          <Compass className="h-6 w-6 text-forest" aria-hidden="true" />
          <span>
            <span className="font-display text-lg font-semibold">{t('nav.scenarios')}</span>
            <span className="mt-1 block text-sm text-ink-soft">
              {pick({
                de: 'Kurze Alltagsgespräche, die du einzeln spielen kannst.',
                en: 'Short everyday conversations you can play one at a time.',
              })}
            </span>
          </span>
        </Link>
        <Link to="/challenge" className="card-hover flex items-center gap-3 p-5">
          <Swords className="h-6 w-6 text-saffron" aria-hidden="true" />
          <span>
            <span className="font-display text-lg font-semibold">{t('nav.finalChallenge')}</span>
            <span className="mt-1 block text-sm text-ink-soft">
              {pick({
                de: 'Wortschatz, Grammatik, Lesen, Kommunikation und Kultur in einer Prüfung.',
                en: 'Vocabulary, grammar, reading, communication and culture in one assessment.',
              })}
            </span>
          </span>
        </Link>
      </section>
    </div>
  );
}
