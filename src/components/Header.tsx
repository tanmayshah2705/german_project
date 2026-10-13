import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Languages, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavItem {
  to: string;
  labelKey: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/explore', labelKey: 'nav.explore' },
  { to: '/compare', labelKey: 'nav.compare' },
  { to: '/learn', labelKey: 'nav.learn' },
  { to: '/vocabulary', labelKey: 'nav.vocabulary' },
  { to: '/quizzes', labelKey: 'nav.quizzes' },
  { to: '/activities', labelKey: 'nav.activities' },
  { to: '/progress', labelKey: 'nav.progress' },
];

export function Header() {
  const { t, lang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
      isActive ? 'bg-forest/10 text-forest-dark' : 'text-ink-soft hover:text-saffron-dark'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-ivory-50/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <span className="text-2xl leading-none">🌉</span>
          <span className="font-display text-lg font-semibold text-ink">Kulturbrücke</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/search"
            className="rounded-lg p-2 text-ink-soft transition-colors hover:text-saffron-dark"
            aria-label={t('search.open')}
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setLang(lang === 'de' ? 'en' : 'de')}
            className="flex items-center gap-1.5 rounded-lg border border-ink/12 px-2.5 py-1.5 text-sm font-semibold text-ink-soft transition-colors hover:border-saffron hover:text-saffron-dark"
            aria-label={t('nav.language')}
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            {lang === 'de' ? 'EN' : 'DE'}
          </button>

          <button
            type="button"
            className="rounded-lg p-2 text-ink-soft lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-ink/8 bg-ivory-50 lg:hidden"
          aria-label="Mobile"
        >
          <div className="container-page flex flex-col gap-1 py-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                onClick={() => setMenuOpen(false)}
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
