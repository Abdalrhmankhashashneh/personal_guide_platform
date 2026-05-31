import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchAdminPages } from '../data/itineraryApi';

const PAGE_LABELS = {
  landing: 'Landing page',
  about: 'About and contact',
};

export default function AdminPagesPage() {
  const { token } = useAuth();
  const [pages, setPages] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    fetchAdminPages(token)
      .then((data) => {
        setPages(data);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, [token]);

  return (
    <div className="road-sky min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <header className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
            <i className="pi pi-file-edit" />
            Admin pages
          </div>
          <h1 className="mt-4 text-3xl font-bold md:text-4xl">Manage page content</h1>
          <p className="mt-2 text-muted">Edit public landing, about, and contact content without changing code.</p>
        </header>

        {status === 'loading' && <State title="Loading pages" icon="pi pi-spin pi-spinner" />}
        {status === 'error' && <State title="Could not load pages" icon="pi pi-exclamation-triangle" />}

        {status === 'success' && (
          <div className="grid gap-4 md:grid-cols-2">
            {pages.map((page) => (
              <article key={page.pageKey} className="rounded-2xl border border-border bg-surface p-5 shadow-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                      <i className={page.pageKey === 'landing' ? 'pi pi-home' : 'pi pi-user'} />
                    </div>
                    <h2 className="mt-4 text-xl font-bold">{PAGE_LABELS[page.pageKey] ?? page.title}</h2>
                    <p className="mt-2 text-sm text-muted">
                      {page.hasDraft ? 'Draft changes waiting to publish.' : 'Published content is up to date.'}
                    </p>
                    <div className="mt-3 text-xs text-muted">
                      Published: {page.publishedAt ? new Date(page.publishedAt).toLocaleString() : 'Not published'}
                    </div>
                  </div>
                  <span className={[
                    'rounded-full px-2.5 py-1 text-xs font-semibold',
                    page.hasDraft ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success',
                  ].join(' ')}>
                    {page.hasDraft ? 'Draft' : 'Live'}
                  </span>
                </div>

                <Link
                  to={`/admin/pages/${page.pageKey}/edit`}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-text-inverse transition hover:bg-accent"
                >
                  <i className="pi pi-pencil text-xs" />
                  Edit content
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function State({ title, icon }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
      <i className={`${icon} text-2xl text-primary`} />
      <div className="mt-3 font-semibold">{title}</div>
    </div>
  );
}
