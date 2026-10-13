import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function NotFoundPage() {
  const { t, pick } = useLanguage();

  return (
    <div className="container-page animate-fade-up py-24 text-center">
      <p className="font-display text-7xl" aria-hidden="true">
        🌉
      </p>
      <h1 className="mt-6 text-3xl font-semibold">{t('error.notFoundTitle')}</h1>
      <p className="mt-3 text-ink-soft">{t('error.notFoundText')}</p>
      <p className="mt-2 text-sm text-ink-muted">
        {pick({ de: '404 — Diese Adresse existiert nicht.', en: '404 — this address does not exist.' })}
      </p>
      <div className="mt-8">
        <Link to="/" className="btn-primary">
          <Home className="h-4 w-4" aria-hidden="true" />
          {t('error.home')}
        </Link>
      </div>
    </div>
  );
}
