import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { TYPE_ICON, TYPE_COLOR } from '../data/itineraryPresentation';
import DayNavigator from '../components/DayNavigator';

export default function TimelineView({ itinerary }) {
  const { t } = useTranslation();
  const days = itinerary.days ?? [];

  return (
    <div>
      <DayNavigator days={days} idPrefix="timeline-day" />
      <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      {days.length === 0 && (
        <div className="rounded-2xl border border-border bg-surface p-6 text-center text-muted shadow-card">
          This itinerary does not have day-by-day stops yet.
        </div>
      )}
      {days.map((day, di) => (
        <motion.section
          key={day.day}
          id={`timeline-day-${day.day}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, delay: di * 0.05 }}
          className="mb-10 scroll-mt-32"
        >
          <div className="mb-4 flex items-baseline gap-3">
            <span className="rounded-lg bg-primary-soft px-2.5 py-1 text-sm font-bold text-primary">
              {t('itinerary.labels.day')} {day.day}
            </span>
            <h2 className="text-xl font-semibold">{day.title}</h2>
            <span className="text-sm text-muted">· {day.subtitle}</span>
          </div>

          <ol className="relative ms-3 border-s-2 border-border ps-6">
            {day.stops.map((stop) => (
              <li key={stop.id} className="relative mb-4">
                <span
                  className="absolute -start-[33px] top-3 grid h-8 w-8 place-items-center rounded-full text-text-inverse shadow-soft"
                  style={{ background: TYPE_COLOR[stop.type] }}
                >
                  <i className={`${TYPE_ICON[stop.type]} text-sm`} />
                </span>
                <div className="rounded-2xl border border-border bg-surface p-4 shadow-soft">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="rounded-md bg-surface-2 px-2 py-0.5 font-mono">{stop.time}</span>
                    <span className="rounded-md bg-surface-2 px-2 py-0.5">
                      {t(`itinerary.types.${stop.type}`)}
                    </span>
                  </div>
                  <h3 className="mt-2 font-semibold">{stop.title}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <i className="pi pi-map-marker text-xs" />
                    {stop.location}
                  </div>
                  <p className="mt-2 text-sm">{stop.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.section>
      ))}
      </div>
    </div>
  );
}
