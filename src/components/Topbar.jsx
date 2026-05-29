import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Topbar() {
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur md:px-6">
      <button className="md:hidden grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface">
        <i className="pi pi-bars" />
      </button>

      <div className="hidden md:flex flex-1 max-w-lg items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm text-muted">
        <i className="pi pi-search" />
        <input
          className="w-full bg-transparent outline-none placeholder:text-muted text-text"
          placeholder={t('topbar.search')}
        />
      </div>

      <div className="ms-auto flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeToggle />
        <button
          className="hidden sm:flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm hover:bg-surface-2 transition"
          title={t('topbar.profile')}
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-text-inverse text-xs font-bold">
            S
          </span>
          <span className="font-medium">Sara</span>
        </button>
      </div>
    </header>
  );
}
