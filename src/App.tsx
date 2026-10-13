import { useEffect } from 'react';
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
import { SearchPage } from './pages/SearchPage';
import { NotFoundPage } from './pages/NotFoundPage';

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
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
