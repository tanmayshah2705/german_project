import { Suspense, lazy, useEffect, type ComponentType } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { TopicPage } from './pages/TopicPage';
import { ComparePage } from './pages/ComparePage';
import { LearnPage } from './pages/LearnPage';
import { LessonPage } from './pages/LessonPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { QuizPage } from './pages/QuizPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { ActivityPage } from './pages/ActivityPage';
import { ProgressPage } from './pages/ProgressPage';
import { NotFoundPage } from './pages/NotFoundPage';
/**
 * Phase 2 pages are loaded on demand: the original learning flows stay in the
 * initial bundle, while the games and cultural explorers arrive as their own
 * chunks only when a learner opens them.
 */
const lazyPage = <T extends Record<string, unknown>>(
  loader: () => Promise<T>,
  name: keyof T,
) => lazy(async () => ({ default: (await loader())[name] as ComponentType }));

const GamesPage = lazyPage(() => import('./pages/GamesPage'), 'GamesPage');
/** The shared content index only ships with the route that needs it. */
const SearchPage = lazyPage(() => import('./pages/SearchPage'), 'SearchPage');
const KulturKampfPage = lazyPage(() => import('./pages/KulturKampfPage'), 'KulturKampfPage');
const KulturdetektivPage = lazyPage(() => import('./pages/KulturdetektivPage'), 'KulturdetektivPage');
const EscapeDeutschlandPage = lazyPage(
  () => import('./pages/EscapeDeutschlandPage'),
  'EscapeDeutschlandPage',
);
const MiniGamesPage = lazyPage(() => import('./pages/MiniGamesPage'), 'MiniGamesPage');
const PronunciationPage = lazyPage(() => import('./pages/PronunciationPage'), 'PronunciationPage');
const MapsPage = lazyPage(() => import('./pages/MapsPage'), 'MapsPage');
const FestivalsPage = lazyPage(() => import('./pages/FestivalsPage'), 'FestivalsPage');
const FoodPage = lazyPage(() => import('./pages/FoodPage'), 'FoodPage');
const MythRealityPage = lazyPage(() => import('./pages/MythRealityPage'), 'MythRealityPage');
const ExpressionsPage = lazyPage(() => import('./pages/ExpressionsPage'), 'ExpressionsPage');
const ScenariosPage = lazyPage(() => import('./pages/ScenariosPage'), 'ScenariosPage');
const AchievementsPage = lazyPage(() => import('./pages/AchievementsPage'), 'AchievementsPage');
const ReviewPage = lazyPage(() => import('./pages/ReviewPage'), 'ReviewPage');
const FinalChallengePage = lazyPage(() => import('./pages/FinalChallengePage'), 'FinalChallengePage');

/** Scrolls to top on route change (except for in-page anchors). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={<p className="container-page py-16 text-ink-soft">Wird geladen …</p>}
        >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/:country" element={<ExplorePage />} />
          <Route path="/explore/:country/:slug" element={<TopicPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:category" element={<LessonPage />} />
          <Route path="/vocabulary" element={<VocabularyPage />} />
          <Route path="/quizzes" element={<QuizzesPage />} />
          <Route path="/quizzes/:quizId" element={<QuizPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/activities/:category" element={<ActivityPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/search" element={<SearchPage />} />

          {/* Phase 2: games, cultural exploration and language practice. */}
          <Route path="/games" element={<GamesPage />} />
          <Route path="/games/kultur-kampf" element={<KulturKampfPage />} />
          <Route path="/games/kulturdetektiv" element={<KulturdetektivPage />} />
          <Route path="/games/escape-deutschland" element={<EscapeDeutschlandPage />} />
          <Route path="/mini-games/:gameId" element={<MiniGamesPage />} />
          <Route path="/pronunciation" element={<PronunciationPage />} />
          <Route path="/maps" element={<MapsPage />} />
          <Route path="/festivals" element={<FestivalsPage />} />
          <Route path="/food" element={<FoodPage />} />
          <Route path="/myths" element={<MythRealityPage />} />
          <Route path="/expressions" element={<ExpressionsPage />} />
          <Route path="/scenarios" element={<ScenariosPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/challenge" element={<FinalChallengePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
