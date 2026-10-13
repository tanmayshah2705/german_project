import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const FOOTER_LINKS: { to: string; labelKey: string }[] = [
  { to: '/explore/germany', labelKey: 'nav.germany' },
  { to: '/explore/india', labelKey: 'nav.india' },
  { to: '/compare', labelKey: 'nav.compare' },
  { to: '/learn', labelKey: 'nav.learn' },
  { to: '/vocabulary', labelKey: 'nav.vocabulary' },
  { to: '/quizzes', labelKey: 'nav.quizzes' },
];

export function Footer() {
  const { t, pick } = useLanguage();

  return (
    <footer className="mt-16 border-t border-ink/10 bg-ivory-100">
      <div className="divider-bridge h-1 w-full" aria-hidden="true" />
      <div className="container-page grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">Kulturbrücke</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t('footer.about')}</p>
          <p className="mt-3 text-xs text-ink-muted">
            {pick({
              de: 'Bilder: Wikimedia Commons (freie Lizenzen). Einzelne Nachweise auf den Themenseiten.',
              en: 'Images: Wikimedia Commons (free licences). Individual credits on the topic pages.',
            })}
          </p>
        </div>

        <nav aria-label={t('footer.links')}>
          <p className="label-eyebrow">{t('footer.links')}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-ink-soft transition-colors hover:text-saffron-dark"
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label-eyebrow">{t('footer.sources')}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {pick({
              de: 'Alle kulturellen Inhalte wurden für dieses Lehrprojekt verfasst. Wortschatz und Grammatik sind auf dem Niveau A1–A2 geprüft.',
              en: 'All cultural content was written for this teaching project. Vocabulary and grammar are checked for A1–A2 level.',
            })}
          </p>
          <p className="mt-3 text-xs text-ink-muted">{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
