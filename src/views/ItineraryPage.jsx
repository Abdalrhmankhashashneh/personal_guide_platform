import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import ViewModeButtons from '../components/ViewModeButtons.jsx';
import TimelineView from './TimelineView.jsx';
import RoadItineraryView from './RoadItineraryView.jsx';
import { availableItineraries, itineraryMeta } from '../data/mockItinerary';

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
  const { t } = useTranslation();
  const { itineraryId } = useParams();
  const [mode, setMode] = useState(readStoredMode);

  const isKnownItinerary = availableItineraries.some((item) => item.id === itineraryId);

  if (itineraryId && !isKnownItinerary) {
    return <Navigate to="/itineraries" replace />;
  }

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
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
              <i className="pi pi-ticket" />
              {t('customer.welcome', { name: itineraryMeta.client })}
            </div>
            <h1 className="mt-1 text-xl font-bold md:text-2xl">{t('itinerary.title')}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
              <span>
                <i className="pi pi-id-card me-1" />
                {t('itinerary.guide')}: <b className="text-text">{itineraryMeta.guide}</b>
              </span>
              <span>
                <i className="pi pi-calendar me-1" />
                {t('itinerary.duration')}: <b className="text-text">{t('itinerary.days', { count: itineraryMeta.days })}</b>
              </span>
            </div>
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
          {mode === 'road' ? <RoadItineraryView /> : <TimelineView />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
