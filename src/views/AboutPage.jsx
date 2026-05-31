import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { fetchPageContent } from '../data/itineraryApi';
import { localized, mergePageContent } from '../data/pageContentDefaults';

export default function AboutPage() {
  const { i18n } = useTranslation();
  const [pageContent, setPageContent] = useState(() => mergePageContent('about', null));

  useEffect(() => {
    let isMounted = true;

    fetchPageContent('about')
      .then((data) => {
        if (isMounted) setPageContent(mergePageContent('about', data.content));
      })
      .catch(() => {
        if (isMounted) setPageContent(mergePageContent('about', null));
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const copy = (value) => localized(value, i18n.language);
  const contactHref = buildMailto(pageContent.contact);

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
              {copy(pageContent.hero.eyebrow)}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              {copy(pageContent.hero.title)}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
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
                href={contactHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:bg-surface-2"
              >
                {copy(pageContent.contact.label)}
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
            <img src={pageContent.hero.image} alt="" className="h-full min-h-[360px] w-full object-cover" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {copy(pageContent.story.eyebrow)}
            </div>
            <h2 className="mt-2 text-3xl font-bold">{copy(pageContent.story.title)}</h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-muted md:text-base">
            {pageContent.story.paragraphs.map((paragraph, index) => (
              <p key={index}>{copy(paragraph)}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="road-sky border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-7 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {copy(pageContent.values.eyebrow)}
            </div>
            <h2 className="mt-2 text-3xl font-bold">{copy(pageContent.values.title)}</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {pageContent.values.items.map((item, index) => (
              <Value key={index} icon={item.icon} title={copy(item.title)} body={copy(item.body)} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                {copy(pageContent.cta.eyebrow)}
              </div>
              <h2 className="mt-2 text-2xl font-bold">{copy(pageContent.cta.title)}</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">{copy(pageContent.cta.body)}</p>
            </div>
            <Link
              to="/itineraries"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-text-inverse shadow-card transition hover:bg-accent"
            >
              {copy(pageContent.cta.buttonLabel)}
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

function buildMailto(contact) {
  const params = new URLSearchParams();
  if (contact.subject) params.set('subject', contact.subject);
  if (contact.body) params.set('body', contact.body);
  const query = params.toString();
  return `mailto:${contact.email}${query ? `?${query}` : ''}`;
}
