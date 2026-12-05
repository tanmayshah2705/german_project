import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X, Languages, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavItem {
  to: string;
  labelKey: string;
}

/** Kept short on purpose: the header stays readable and the "More" group holds the rest. */
const PRIMARY_NAV: NavItem[] = [
  { to: '/explore', labelKey: 'nav.explore' },
  { to: '/learn', labelKey: 'nav.learn' },
  { to: '/games', labelKey: 'nav.games' },
  { to: '/vocabulary', labelKey: 'nav.vocabulary' },
  { to: '/progress', labelKey: 'nav.progress' },
];

const MORE_NAV: NavItem[] = [
  { to: '/compare', labelKey: 'nav.compare' },
  { to: '/quizzes', labelKey: 'nav.quizzes' },
  { to: '/activities', labelKey: 'nav.activities' },
  { to: '/pronunciation', labelKey: 'nav.pronunciation' },
  { to: '/maps', labelKey: 'nav.maps' },
  { to: '/festivals', labelKey: 'nav.festivals' },
  { to: '/food', labelKey: 'nav.food' },
  { to: '/expressions', labelKey: 'nav.expressions' },
  { to: '/myths', labelKey: 'nav.myths' },
  { to: '/scenarios', labelKey: 'nav.scenarios' },
  { to: '/review', labelKey: 'nav.review' },
  { to: '/achievements', labelKey: 'nav.achievements' },
  { to: '/challenge', labelKey: 'nav.finalChallenge' },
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
          <span className="text-2xl leading-none" aria-hidden="true">🌉</span>
          <span className="font-display text-lg font-semibold text-ink">Kulturbrücke</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {PRIMARY_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {t(item.labelKey)}
            </NavLink>
          ))}

          {/* Native <details> keeps the group keyboard accessible without extra state. */}
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-ink-soft hover:text-saffron-dark">
              {t('nav.more')}
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-ink/10 bg-white p-2 shadow-lift">
              {MORE_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                      isActive ? 'bg-forest/10 text-forest-dark' : 'text-ink-soft hover:bg-ink/5'
                    }`
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </div>
          </details>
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
        <nav className="border-t border-ink/8 bg-ivory-50 lg:hidden" aria-label="Mobile">
          <div className="container-page grid gap-1 py-3">
            {[...PRIMARY_NAV, ...MORE_NAV].map((item) => (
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
