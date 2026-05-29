import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { itinerary, itineraryMeta, TYPE_ICON, TYPE_COLOR } from '../data/mockItinerary';

export default function CustomerPreview() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-8">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
        <div className="bg-gradient-to-br from-primary to-accent p-8 text-text-inverse">
          <div className="text-xs uppercase tracking-widest opacity-80">
            {t('app.name')}
          </div>
          <h1 className="mt-1 text-3xl font-bold">{t('itinerary.title')}</h1>
          <p className="mt-2 max-w-lg opacity-90">{t('itinerary.subtitle')}</p>
          <p className="mt-6 text-lg">
            {t('customer.welcome', { name: itineraryMeta.client })}
          </p>
          <p className="mt-2 max-w-lg opacity-90">{t('customer.intro')}</p>
        </div>

        <div className="p-6 md:p-8">
          {itinerary.map((day, di) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: di * 0.05 }}
              className="mb-8 last:mb-0"
            >
              <div className="mb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {t('itinerary.labels.day')} {day.day}
                </div>
                <h2 className="text-lg font-semibold">{t(day.titleKey)}</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {day.stops.map((stop) => (
                  <div
                    key={stop.id}
                    className="rounded-2xl border border-border bg-surface-2 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="grid h-7 w-7 place-items-center rounded-lg text-text-inverse"
                        style={{ background: TYPE_COLOR[stop.type] }}
                      >
                        <i className={`${TYPE_ICON[stop.type]} text-xs`} />
                      </span>
                      <span className="text-xs font-mono text-muted">{stop.time}</span>
                    </div>
                    <h3 className="mt-2 font-semibold">{t(`stops.${stop.id}.title`)}</h3>
                    <p className="mt-1 text-sm text-muted">{t(`stops.${stop.id}.description`)}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
