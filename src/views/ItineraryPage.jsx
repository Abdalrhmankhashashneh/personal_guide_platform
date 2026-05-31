import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import ViewModeButtons from '../components/ViewModeButtons';
import TimelineView from './TimelineView';
import RoadItineraryView from './RoadItineraryView';
import { fetchItinerary, normalizeItinerary } from '../data/itineraryApi';

const STORAGE_KEY = 'pg.viewMode';

// The UI now exposes only two views: the signature Road experience and a
// simple "Normal" list (rendered by TimelineView). Legacy stored values
// (timeline / customer / guide) migrate gracefully:
//   - "road"    -> "road"
//   - anything else (or missing) -> "normal"
function readStoredMode() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'road' || stored === 'normal') return stored;
  // First-time visitors default to the Road view for the wow-factor.
  if (stored === null) return 'road';
  // Any legacy value collapses to normal.
  return 'normal';
}

export default function ItineraryPage() {
  const { t, i18n } = useTranslation();
  const { itineraryId } = useParams();
  const [mode, setMode] = useState(readStoredMode);
  const [itinerary, setItinerary] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    setStatus('loading');
    fetchItinerary(itineraryId)
      .then((data) => {
        if (!isMounted) return;
        setItinerary(data);
        setStatus('success');
      })
      .catch((error) => {
        if (!isMounted) return;
        setStatus(error.status === 404 ? 'not-found' : 'error');
      });

    return () => {
      isMounted = false;
    };
  }, [itineraryId]);

  if (status === 'not-found') {
    return <Navigate to="/itineraries" replace />;
  }

  const normalizedItinerary = itinerary
    ? normalizeItinerary(itinerary, i18n.language)
    : null;

  const handleChange = (next) => {
    setMode(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <div>
      {/* Guest itinerary header / toolbar */}
      <div className="border-b border-border bg-surface/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <Link
              to="/itineraries"
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
            >
              <i className="pi pi-arrow-left rtl:hidden text-xs" />
              <i className="pi pi-arrow-right hidden rtl:inline text-xs" />
              {t('itineraries.available.back')}
            </Link>
            {normalizedItinerary ? (
              <>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  <i className="pi pi-ticket" />
                  {t('customer.welcome', { name: normalizedItinerary.client })}
                </div>
                <h1 className="mt-1 text-xl font-bold md:text-2xl">{normalizedItinerary.title}</h1>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span>
                    <i className="pi pi-id-card me-1" />
                    {t('itinerary.guide')}: <b className="text-text">{normalizedItinerary.guide}</b>
                  </span>
                  <span>
                    <i className="pi pi-calendar me-1" />
                    {t('itinerary.duration')}: <b className="text-text">{t('itinerary.days', { count: normalizedItinerary.daysCount })}</b>
                  </span>
                </div>
              </>
            ) : (
              <div className="h-16 animate-pulse rounded-xl bg-surface-2" />
            )}
          </div>

          <ViewModeButtons value={mode} onChange={handleChange} />
        </div>
      </div>

      {/* Animated view swap */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {status === 'loading' && <ItineraryState icon="pi pi-spin pi-spinner" title="Loading itinerary" />}
          {status === 'error' && (
            <ItineraryState
              icon="pi pi-exclamation-triangle"
              title="Could not load itinerary"
              body="Make sure the Laravel API is running at http://localhost:8000."
            />
          )}
          {status === 'success' && normalizedItinerary && (
            mode === 'road'
              ? <RoadItineraryView itinerary={normalizedItinerary} />
              : <TimelineView itinerary={normalizedItinerary} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ItineraryState({ icon, title, body = '' }) {
  return (
    <div className="road-sky min-h-[calc(100vh-10rem)] px-4 py-12">
      <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
        <i className={`${icon} text-2xl text-primary`} />
        <div className="mt-3 font-semibold">{title}</div>
        {body && <p className="mt-1 text-sm text-muted">{body}</p>}
      </div>
    </div>
  );
}
