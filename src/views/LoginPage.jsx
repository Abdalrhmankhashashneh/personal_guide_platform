import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await login({ email: form.email, password: form.password });
      navigate('/admin', { replace: true });
    } catch {
      setError(t('login.errors.invalid'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="road-sky min-h-[calc(100vh-4rem)]">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 px-4 py-10 md:px-8 lg:grid-cols-[1fr_430px]">
        <section className="hidden min-w-0 lg:block">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <i className="pi pi-lock" />
              {t('login.eyebrow')}
            </div>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              {t('login.title')}
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              {t('login.subtitle')}
            </p>

            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
              <LoginStat icon="pi pi-map" value={t('login.stats.itineraries.value')} label={t('login.stats.itineraries.label')} />
              <LoginStat icon="pi pi-pencil" value={t('login.stats.builder.value')} label={t('login.stats.builder.label')} />
              <LoginStat icon="pi pi-language" value={t('login.stats.languages.value')} label={t('login.stats.languages.label')} />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5 shadow-card md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-text-inverse shadow-soft">
              <i className="pi pi-compass text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{t('login.cardTitle')}</h2>
              <p className="text-sm text-muted">{t('login.cardSubtitle')}</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-primary-soft bg-primary-soft/60 px-3 py-2 text-sm text-primary">
              <i className="pi pi-exclamation-triangle me-1 text-xs" />
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-muted">
                {t('login.fields.email')}
              </span>
              <div className="flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-3 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-soft">
                <i className="pi pi-envelope text-xs text-muted" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder={t('login.placeholders.email')}
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  required
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-muted">
                {t('login.fields.password')}
              </span>
              <div className="flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-3 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-soft">
                <i className="pi pi-key text-xs text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                  placeholder={t('login.placeholders.password')}
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-text"
                  aria-label={showPassword ? t('login.actions.hidePassword') : t('login.actions.showPassword')}
                  title={showPassword ? t('login.actions.hidePassword') : t('login.actions.showPassword')}
                >
                  <i className={`${showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'} text-xs`} />
                </button>
              </div>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <label className="inline-flex items-center gap-2 text-muted">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(event) => updateField('remember', event.target.checked)}
                  className="h-4 w-4 rounded border-border accent-[var(--color-primary)]"
                />
                {t('login.fields.remember')}
              </label>
              <button type="button" className="font-semibold text-primary transition hover:text-accent">
                {t('login.actions.forgot')}
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-text-inverse transition hover:bg-accent"
            >
              {isSubmitting ? t('login.actions.signingIn') : t('login.actions.submit')}
              <i className="pi pi-arrow-right rtl:hidden text-xs" />
              <i className="pi pi-arrow-left hidden rtl:inline text-xs" />
            </button>
          </form>

          <div className="mt-5 border-t border-border pt-4 text-center text-sm text-muted">
            {t('login.footerText')}{' '}
            <Link to="/builder" className="font-semibold text-primary transition hover:text-accent">
              {t('login.footerLink')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function LoginStat({ icon, value, label }) {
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
