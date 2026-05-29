import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const guideImage =
  'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=75';

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="bg-bg text-text">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1fr_0.9fr] md:px-8 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <i className="pi pi-user" />
              {t('about.eyebrow')}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              {t('about.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {t('about.subtitle')}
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
                href="mailto:guide@example.com"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:bg-surface-2"
              >
                {t('about.contact')}
                <i className="pi pi-envelope text-xs" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
          >
            <img src={guideImage} alt="" className="h-full min-h-[360px] w-full object-cover" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t('about.story.eyebrow')}
            </div>
            <h2 className="mt-2 text-3xl font-bold">{t('about.story.title')}</h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-muted md:text-base">
            <p>{t('about.story.p1')}</p>
            <p>{t('about.story.p2')}</p>
          </div>
        </div>
      </section>

      <section className="road-sky border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-7 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t('about.values.eyebrow')}
            </div>
            <h2 className="mt-2 text-3xl font-bold">{t('about.values.title')}</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Value icon="pi pi-map" title={t('about.values.local.title')} body={t('about.values.local.body')} />
            <Value icon="pi pi-clock" title={t('about.values.pace.title')} body={t('about.values.pace.body')} />
            <Value icon="pi pi-comments" title={t('about.values.clear.title')} body={t('about.values.clear.body')} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                {t('about.cta.eyebrow')}
              </div>
              <h2 className="mt-2 text-2xl font-bold">{t('about.cta.title')}</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">{t('about.cta.body')}</p>
            </div>
            <Link
              to="/itineraries"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-text-inverse shadow-card transition hover:bg-accent"
            >
              {t('landing.trips.all')}
              <i className="pi pi-arrow-right rtl:hidden text-xs" />
              <i className="pi pi-arrow-left hidden rtl:inline text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Value({ icon, title, body }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
        <i className={`${icon} text-base`} />
      </div>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}
