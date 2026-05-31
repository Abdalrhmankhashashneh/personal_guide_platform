import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchAdminDashboard } from '../data/itineraryApi';

export default function AdminDashboardPage() {
  const { token, user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchAdminDashboard(token).then(setStats).catch(() => setStats(null));
  }, [token]);

  return (
    <div className="road-sky min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <header className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
            <i className="pi pi-shield" />
            Admin
          </div>
          <h1 className="mt-4 text-3xl font-bold md:text-4xl">Welcome back, {user?.name ?? 'Admin'}</h1>
          <p className="mt-2 text-muted">Manage public itineraries and prepare new guest journeys.</p>
        </header>

        <div className="grid gap-3 md:grid-cols-4">
          <Metric label="Total" value={stats?.total ?? '-'} icon="pi pi-map" />
          <Metric label="Ready" value={stats?.ready ?? '-'} icon="pi pi-check-circle" />
          <Metric label="Draft" value={stats?.draft ?? '-'} icon="pi pi-pencil" />
          <Metric label="Archived" value={stats?.archived ?? '-'} icon="pi pi-folder" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <AdminAction
            to="/admin/itineraries"
            icon="pi pi-list"
            title="Manage itineraries"
            body="View, edit, delete, and open every itinerary from one place."
          />
          <AdminAction
            to="/admin/pages"
            icon="pi pi-file-edit"
            title="Manage pages"
            body="Edit public landing, about, and contact content."
          />
          <AdminAction
            to="/admin/itineraries/new"
            icon="pi pi-plus"
            title="Create itinerary"
            body="Start the day-by-day builder for a new private trip."
          />
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, icon }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-card">
      <div className="flex items-center gap-2 text-primary">
        <i className={`${icon} text-sm`} />
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <div className="mt-1 text-sm text-muted">{label}</div>
    </div>
  );
}

function AdminAction({ to, icon, title, body }) {
  return (
    <Link to={to} className="rounded-2xl border border-border bg-surface p-5 shadow-card transition hover:bg-surface-2">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-text-inverse shadow-soft">
        <i className={`${icon} text-sm`} />
      </div>
      <h2 className="mt-4 text-xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </Link>
  );
}
