import { useTranslation } from 'react-i18next';
import { itinerary, itineraryMeta, TYPE_ICON, TYPE_COLOR } from '../data/mockItinerary';
import DayNavigator from '../components/DayNavigator.jsx';

export default function InternalGuideView() {
  const { t } = useTranslation();
  return (
    <div>
      <DayNavigator days={itinerary} idPrefix="guide-day" />
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
      <div className="mb-6 rounded-2xl border border-border bg-surface p-6 shadow-soft">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-warning/10 px-2 py-1 text-xs font-bold text-warning">
            <i className="pi pi-shield me-1" />
            INTERNAL
          </span>
          <h1 className="text-2xl font-bold">{t('guide.title')}</h1>
        </div>
        <p className="mt-2 text-sm text-muted">{t('guide.intro')}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
          <div className="rounded-xl bg-surface-2 p-3">
            <div className="text-xs text-muted">{t('itinerary.client')}</div>
            <div className="font-semibold">{itineraryMeta.client}</div>
          </div>
          <div className="rounded-xl bg-surface-2 p-3">
            <div className="text-xs text-muted">{t('itinerary.guide')}</div>
            <div className="font-semibold">{itineraryMeta.guide}</div>
          </div>
          <div className="rounded-xl bg-surface-2 p-3">
            <div className="text-xs text-muted">{t('itinerary.duration')}</div>
            <div className="font-semibold">
              {t('itinerary.days', { count: itineraryMeta.days })}
            </div>
          </div>
        </div>
      </div>

      {itinerary.map((day) => (
        <section
          key={day.day}
          id={`guide-day-${day.day}`}
          className="mb-6 scroll-mt-32 rounded-2xl border border-border bg-surface shadow-soft"
        >
          <header className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary">
                {t('itinerary.labels.day')} {day.day}
              </span>
              <h2 className="font-semibold">{t(day.titleKey)}</h2>
            </div>
            <span className="text-xs text-muted">{day.stops.length} stops</span>
          </header>
          <div className="divide-y divide-border">
            {day.stops.map((stop) => {
              const notes = t(`stops.${stop.id}.notes`);
              return (
                <div key={stop.id} className="grid gap-3 px-5 py-4 md:grid-cols-[80px_140px_1fr]">
                  <div className="font-mono text-sm text-muted">{stop.time}</div>
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className="grid h-6 w-6 place-items-center rounded-md text-text-inverse"
                      style={{ background: TYPE_COLOR[stop.type] }}
                    >
                      <i className={`${TYPE_ICON[stop.type]} text-[11px]`} />
                    </span>
                    <span>{t(`itinerary.types.${stop.type}`)}</span>
                  </div>
                  <div>
                    <div className="font-semibold">{t(`stops.${stop.id}.title`)}</div>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      <i className="pi pi-map-marker" />
                      {t(`stops.${stop.id}.location`)}
                    </div>
                    {notes && (
                      <div className="mt-2 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs">
                        <span className="me-1 font-semibold text-warning">
                          <i className="pi pi-info-circle me-1" />
                          {t('itinerary.labels.notes')}:
                        </span>
                        {notes}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
    </div>
  );
}
