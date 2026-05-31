import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

const publicNavItems = [
  { to: '/', labelKey: 'landing.nav.home', icon: 'pi pi-home', end: true },
  { to: '/itineraries', labelKey: 'landing.nav.trips', icon: 'pi pi-map' },
  { to: '/about', labelKey: 'landing.nav.about', icon: 'pi pi-user' },
];

const adminNavItems = [
  { to: '/admin', labelKey: 'landing.nav.admin', icon: 'pi pi-shield', end: true },
  { to: '/admin/itineraries', labelKey: 'landing.nav.manage', icon: 'pi pi-list' },
  { to: '/admin/pages', labelKey: 'landing.nav.pages', icon: 'pi pi-file-edit' },
  { to: '/admin/itineraries/new', labelKey: 'landing.nav.builder', icon: 'pi pi-pencil' },
];

export default function GuestTopbar() {
  const { t } = useTranslation();
  const { isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = isAuthenticated
    ? [...publicNavItems, ...adminNavItems]
    : [...publicNavItems, { to: '/login', labelKey: 'landing.nav.login', icon: 'pi pi-sign-in' }];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={closeMenu}>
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
          {isAuthenticated && (
            <button
              type="button"
              onClick={logout}
              className="hidden h-10 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm font-semibold text-muted transition hover:bg-surface-2 hover:text-text sm:inline-flex"
            >
              <i className="pi pi-sign-out text-xs" />
              {t('landing.nav.logout')}
            </button>
          )}
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface text-text transition hover:bg-surface-2 md:hidden"
            aria-label={t('landing.nav.label')}
            aria-expanded={isMenuOpen}
            aria-controls="guest-mobile-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <i className={isMenuOpen ? 'pi pi-times' : 'pi pi-bars'} />
          </button>
        </div>
      </div>

      <nav
        id="guest-mobile-nav"
        className={[
          'border-t border-border bg-surface shadow-soft md:hidden',
          isMenuOpen ? 'block' : 'hidden',
        ].join(' ')}
        aria-label={t('landing.nav.label')}
      >
        <div className="mx-auto grid max-w-7xl gap-1 px-3 py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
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
        </div>
      </nav>
    </header>
  );
}
