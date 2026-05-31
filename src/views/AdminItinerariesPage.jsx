import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { deleteAdminItinerary, fetchAdminItineraries, normalizeCard } from '../data/itineraryApi';

export default function AdminItinerariesPage() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');

  const loadItems = () => {
    setStatus('loading');
    fetchAdminItineraries(token)
      .then((data) => {
        setItems(data);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  };

  useEffect(() => {
    loadItems();
  }, [token]);

  const handleDelete = async (slug) => {
    if (!window.confirm('Delete this itinerary?')) return;
    await deleteAdminItinerary(token, slug);
    loadItems();
  };

  const cards = items.map((item) => normalizeCard(item, 'en'));

  return (
    <div className="road-sky min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <i className="pi pi-list" />
              Admin itineraries
            </div>
            <h1 className="mt-4 text-3xl font-bold md:text-4xl">Manage itineraries</h1>
            <p className="mt-2 text-muted">Create, edit, view, or remove itinerary drafts.</p>
          </div>
          <Link to="/admin/itineraries/new" className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-text-inverse transition hover:bg-accent">
            <i className="pi pi-plus text-xs" />
            New itinerary
          </Link>
        </header>

        {status === 'loading' && <State title="Loading itineraries" icon="pi pi-spin pi-spinner" />}
        {status === 'error' && <State title="Could not load admin itineraries" icon="pi pi-exclamation-triangle" />}

        {status === 'success' && (
          <div className="grid gap-4">
            {cards.map((item) => (
              <article key={item.slug} className="grid gap-4 rounded-2xl border border-border bg-surface p-4 shadow-card md:grid-cols-[160px_1fr_auto]">
                <img src={item.image} alt="" className="aspect-[16/10] w-full rounded-xl object-cover md:h-full" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">{item.status}</span>
                    <span className="text-xs text-muted">{item.startDate} - {item.endDate}</span>
                  </div>
                  <h2 className="mt-2 truncate text-xl font-bold">{item.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{item.subtitle}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
                    <span><i className="pi pi-calendar me-1" />{item.days} days</span>
                    <span><i className="pi pi-map-marker me-1" />{item.stops} stops</span>
                    <span><i className="pi pi-id-card me-1" />{item.guide}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-stretch">
                  <Link to={`/itineraries/${item.slug}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm font-semibold transition hover:bg-primary-soft hover:text-primary">
                    <i className="pi pi-eye text-xs" />
                    View
                  </Link>
                  <Link to={`/admin/itineraries/${item.slug}/edit`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm font-semibold transition hover:bg-primary-soft hover:text-primary">
                    <i className="pi pi-pencil text-xs" />
                    Edit
                  </Link>
                  <button type="button" onClick={() => handleDelete(item.slug)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm font-semibold text-muted transition hover:bg-surface hover:text-danger">
                    <i className="pi pi-trash text-xs" />
                    Delete
                  </button>
                </div>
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
