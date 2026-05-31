import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { fetchItineraries, normalizeCard } from '../data/itineraryApi';

export default function AvailableItinerariesPage() {
  const { t, i18n } = useTranslation();
  const [itineraries, setItineraries] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    setStatus('loading');
    fetchItineraries()
      .then((data) => {
        if (!isMounted) return;
        setItineraries(data);
        setStatus('success');
      })
      .catch(() => {
        if (!isMounted) return;
        setStatus('error');
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const availableItineraries = itineraries.map((item) =>
    normalizeCard(item, i18n.language)
  );

  return (
    <div className="road-sky min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <header className="mb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
            <i className="pi pi-map" />
            {t('itineraries.available.eyebrow')}
          </div>
          <h1 className="mt-4 text-3xl font-bold md:text-4xl">
            {t('itineraries.available.title')}
          </h1>
          <p className="mt-2 text-muted">{t('itineraries.available.subtitle')}</p>
        </header>

        {status === 'loading' && (
          <StateMessage icon="pi pi-spin pi-spinner" title="Loading itineraries" />
        )}

        {status === 'error' && (
          <StateMessage
            icon="pi pi-exclamation-triangle"
            title="Could not load itineraries"
            body="Make sure the Laravel API is running at http://localhost:8000."
          />
        )}

        {status === 'success' && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {availableItineraries.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
            >
              <Link to={item.href} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, var(--color-overlay-strong), transparent 58%)',
                    }}
                  />
                  <div className="absolute bottom-4 start-4 end-4">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-soft">
                      <i className="pi pi-check-circle text-[11px]" />
                      {item.statusLabel ?? t('itineraries.available.status.ready')}
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-text-inverse">
                      {item.title}
                    </h2>
                    <p className="text-sm text-text-inverse/90">{item.destination}</p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm leading-relaxed text-muted">{item.subtitle}</p>

                  <div className="mt-5 grid grid-cols-3 gap-2 text-sm">
                    <Metric icon="pi pi-calendar" label={t('itinerary.duration')} value={t('itinerary.days', { count: item.days })} />
                    <Metric icon="pi pi-map-marker" label={t('itineraries.available.stops')} value={item.stops} />
                    <Metric icon="pi pi-id-card" label={t('itinerary.guide')} value={item.guide} />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="text-xs text-muted">
                      <i className="pi pi-clock me-1" />
                      {item.startDate} - {item.endDate}
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-sm font-semibold text-text-inverse transition group-hover:bg-accent">
                      {t('itineraries.available.open')}
                      <i className="pi pi-arrow-right rtl:hidden text-xs" />
                      <i className="pi pi-arrow-left hidden rtl:inline text-xs" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
        )}
      </div>
    </div>
  );
}

function StateMessage({ icon, title, body = '' }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
      <i className={`${icon} text-2xl text-primary`} />
      <div className="mt-3 font-semibold">{title}</div>
      {body && <p className="mt-1 text-sm text-muted">{body}</p>}
    </div>
  );
}

function Metric({ icon, label, value }) {
  return (
    <div className="min-w-0 rounded-xl bg-surface-2 p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted">
        <i className={`${icon} text-[11px]`} />
        <span className="truncate">{label}</span>
      </div>
      <div className="mt-1 truncate text-sm font-semibold">{value}</div>
    </div>
  );
}
