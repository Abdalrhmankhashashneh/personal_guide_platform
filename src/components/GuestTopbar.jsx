import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const navItems = [
  { to: '/', labelKey: 'landing.nav.home', icon: 'pi pi-home', end: true },
  { to: '/itineraries', labelKey: 'landing.nav.trips', icon: 'pi pi-map' },
  { to: '/about', labelKey: 'landing.nav.about', icon: 'pi pi-user' },
];

export default function GuestTopbar() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-text-inverse shadow-soft">
            <i className="pi pi-compass text-xl" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-semibold md:text-base">{t('app.name')}</div>
            <div className="hidden truncate text-xs text-muted sm:block">{t('app.tagline')}</div>
          </div>
        </Link>

        <nav className="ms-auto hidden shrink-0 items-center gap-1 md:flex" aria-label={t('landing.nav.label')}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-primary-soft text-primary'
                    : 'text-muted hover:bg-surface-2 hover:text-text',
                ].join(' ')
              }
            >
              <i className={`${item.icon} text-xs`} />
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>

      <nav className="border-t border-border bg-surface/80 md:hidden" aria-label={t('landing.nav.label')}>
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-primary-soft text-primary'
                    : 'text-muted hover:bg-surface-2 hover:text-text',
                ].join(' ')
              }
            >
              <i className={`${item.icon} text-xs`} />
              {t(item.labelKey)}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
