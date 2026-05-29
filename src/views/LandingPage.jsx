import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { availableItineraries } from '../data/mockItinerary';

const heroImage =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=75';

export default function LandingPage() {
  const { t } = useTranslation();
  const featuredTrips = availableItineraries.slice(0, 3);

  return (
    <div className="bg-bg text-text">
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, var(--color-bg) 0%, rgba(26,16,20,0.55) 42%, rgba(26,16,20,0.25) 100%)',
          }}
        />

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-end px-4 pb-12 pt-24 md:px-8 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl text-text-inverse"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur">
              <i className="pi pi-compass" />
              {t('landing.eyebrow')}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              {t('landing.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
              {t('landing.subtitle')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/itineraries"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-text-inverse shadow-card transition hover:bg-accent"
              >
                {t('landing.actions.viewTrips')}
                <i className="pi pi-arrow-right rtl:hidden text-xs" />
                <i className="pi pi-arrow-left hidden rtl:inline text-xs" />
              </Link>
              <a
                href="#guide"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-black/20 px-5 py-3 text-sm font-semibold text-text-inverse backdrop-blur transition hover:bg-black/35"
              >
                {t('landing.actions.meetGuide')}
                <i className="pi pi-user text-xs" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="guide" className="border-b border-border bg-bg">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-16">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
            <img
              src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=75"
              alt=""
              className="h-full min-h-[320px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t('landing.guide.eyebrow')}
            </div>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{t('landing.guide.title')}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{t('landing.guide.body')}</p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <Stat icon="pi pi-map-marker" value={t('landing.stats.trips.value')} label={t('landing.stats.trips.label')} />
              <Stat icon="pi pi-language" value={t('landing.stats.languages.value')} label={t('landing.stats.languages.label')} />
              <Stat icon="pi pi-star" value={t('landing.stats.style.value')} label={t('landing.stats.style.label')} />
            </div>
          </div>
        </div>
      </section>

      <section className="road-sky">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                {t('landing.trips.eyebrow')}
              </div>
              <h2 className="mt-2 text-3xl font-bold">{t('landing.trips.title')}</h2>
            </div>
            <Link
              to="/itineraries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-accent"
            >
              {t('landing.trips.all')}
              <i className="pi pi-arrow-right rtl:hidden text-xs" />
              <i className="pi pi-arrow-left hidden rtl:inline text-xs" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredTrips.map((trip) => (
              <Link
                key={trip.id}
                to={trip.href}
                className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={trip.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {t(trip.destinationKey)}
                  </div>
                  <h3 className="mt-1 text-lg font-bold">{t(trip.titleKey)}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{t(trip.subtitleKey)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ icon, value, label }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 shadow-soft">
      <div className="flex items-center gap-2 text-primary">
        <i className={`${icon} text-sm`} />
        <span className="text-xl font-bold">{value}</span>
      </div>
      <div className="mt-1 text-sm text-muted">{label}</div>
    </div>
  );
}
