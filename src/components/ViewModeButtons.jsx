import { useTranslation } from 'react-i18next';

const MODES = [
  { id: 'road', icon: 'pi pi-car' },
  { id: 'normal', icon: 'pi pi-list' },
];

export default function ViewModeButtons({ value, onChange }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-surface p-1.5 shadow-soft">
      {MODES.map((m) => {
        const active = value === m.id;
        return (
          <button
            key={m.id}
            onClick={() => onChange(m.id)}
            className={[
              'flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm transition',
              active
                ? 'bg-primary text-text-inverse shadow-soft'
                : 'text-muted hover:bg-surface-2 hover:text-text',
            ].join(' ')}
          >
            <i className={`${m.icon} text-base`} />
            <span className="font-medium">{t(`itinerary.modes.${m.id}`)}</span>
          </button>
        );
      })}
    </div>
  );
}
