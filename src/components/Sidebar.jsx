import { useTranslation } from 'react-i18next';

const items = [
  { key: 'dashboard', icon: 'pi pi-home' },
  { key: 'itineraries', icon: 'pi pi-map', active: true },
  { key: 'customers', icon: 'pi pi-users' },
  { key: 'guides', icon: 'pi pi-id-card' },
  { key: 'settings', icon: 'pi pi-cog' },
];

export default function Sidebar() {
  const { t } = useTranslation();
  return (
    <aside className="hidden md:flex md:w-64 shrink-0 flex-col gap-2 border-e border-border bg-surface px-4 py-6">
      <div className="flex items-center gap-3 px-2 pb-6">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-text-inverse shadow-soft">
          <i className="pi pi-compass text-xl" />
        </div>
        <div className="leading-tight">
          <div className="font-semibold">{t('app.name')}</div>
          <div className="text-xs text-muted">{t('app.tagline')}</div>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <button
            key={item.key}
            className={[
              'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
              item.active
                ? 'bg-primary-soft text-primary font-semibold'
                : 'text-muted hover:bg-surface-2 hover:text-text',
            ].join(' ')}
          >
            <i className={`${item.icon} text-base`} />
            <span>{t(`nav.${item.key}`)}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-2xl bg-surface-2 p-4 text-xs text-muted">
        <div className="mb-2 flex items-center gap-2 text-text">
          <i className="pi pi-sparkles text-accent" />
          <span className="font-semibold">v0.1 · Demo</span>
        </div>
        Single-config theming · i18n · RTL ready.
      </div>
    </aside>
  );
}
