import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { fetchItineraries, fetchPageContent, normalizeCard } from '../data/itineraryApi';
import { localized, mergePageContent } from '../data/pageContentDefaults';

export default function LandingPage() {
  const { i18n } = useTranslation();
  const [itineraries, setItineraries] = useState([]);
  const [pageContent, setPageContent] = useState(() => mergePageContent('landing', null));

  useEffect(() => {
    let isMounted = true;

    fetchPageContent('landing')
      .then((data) => {
        if (isMounted) setPageContent(mergePageContent('landing', data.content));
      })
      .catch(() => {
        if (isMounted) setPageContent(mergePageContent('landing', null));
      });

    fetchItineraries()
      .then((data) => {
        if (isMounted) setItineraries(data);
      })
      .catch(() => {
        if (isMounted) setItineraries([]);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredTrips = itineraries
    .map((trip) => normalizeCard(trip, i18n.language))
    .slice(0, pageContent.featuredTrips.count);
  const copy = (value) => localized(value, i18n.language);

  return (
    <div className="bg-bg text-text">
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        <img
          src={pageContent.hero.image}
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
              {copy(pageContent.hero.eyebrow)}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              {copy(pageContent.hero.title)}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
              {copy(pageContent.hero.subtitle)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/itineraries"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-text-inverse shadow-card transition hover:bg-accent"
              >
                {copy(pageContent.hero.primaryCta)}
                <i className="pi pi-arrow-right rtl:hidden text-xs" />
                <i className="pi pi-arrow-left hidden rtl:inline text-xs" />
              </Link>
              <a
                href="#guide"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-black/20 px-5 py-3 text-sm font-semibold text-text-inverse backdrop-blur transition hover:bg-black/35"
              >
                {copy(pageContent.hero.secondaryCta)}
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
              src={pageContent.guide.image}
              alt=""
              className="h-full min-h-[320px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {copy(pageContent.guide.eyebrow)}
            </div>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{copy(pageContent.guide.title)}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{copy(pageContent.guide.body)}</p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {pageContent.stats.map((stat, index) => (
                <Stat key={index} icon={stat.icon} value={copy(stat.value)} label={copy(stat.label)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="road-sky">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                {copy(pageContent.featuredTrips.eyebrow)}
              </div>
              <h2 className="mt-2 text-3xl font-bold">{copy(pageContent.featuredTrips.title)}</h2>
            </div>
            <Link
              to="/itineraries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-accent"
            >
              {copy(pageContent.featuredTrips.linkLabel)}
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
                    {trip.destination}
                  </div>
                  <h3 className="mt-1 text-lg font-bold">{trip.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{trip.subtitle}</p>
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
