import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import ImagePicker from '../components/ImagePicker';
import { createAdminItinerary, fetchAdminItinerary, updateAdminItinerary } from '../data/itineraryApi';
import { TYPE_COLOR, TYPE_ICON } from '../data/itineraryPresentation';

const LANGUAGES = [
  { id: 'en', label: 'EN' },
  { id: 'ar', label: 'AR' },
  { id: 'de', label: 'DE' },
];

const STOP_TYPES = ['place', 'hotel', 'restaurant', 'transport', 'activity', 'note'];

const emptyTranslations = (value = '') => ({ en: value, ar: '', de: '' });

const createStop = (index = 0) => ({
  id: crypto.randomUUID(),
  time: '09:00',
  type: 'place',
  image: '',
  title: emptyTranslations(`Stop ${index + 1}`),
  location: emptyTranslations(),
  description: emptyTranslations(),
});

const createDay = (dayNumber) => ({
  id: crypto.randomUUID(),
  day: dayNumber,
  title: emptyTranslations(`Day ${dayNumber}`),
  subtitle: emptyTranslations(),
  stops: [createStop()],
});

const initialDraft = {
  title: emptyTranslations('New private itinerary'),
  subtitle: emptyTranslations(),
  destination: emptyTranslations(),
  client: '',
  guide: '',
  status: 'ready',
  startDate: '',
  endDate: '',
  image: '',
  days: [createDay(1)],
};

export default function ItineraryBuilderPage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [draft, setDraft] = useState(initialDraft);
  const [activeStep, setActiveStep] = useState(0);
  const [activeLang, setActiveLang] = useState('en');
  const [status, setStatus] = useState(slug ? 'loading' : 'ready');
  const [saveState, setSaveState] = useState({ status: 'idle', message: '' });

  const totalStops = useMemo(
    () => draft.days.reduce((sum, day) => sum + day.stops.length, 0),
    [draft.days]
  );
  const steps = ['details', ...draft.days.map((day) => day.id)];
  const activeDay = activeStep > 0 ? draft.days[activeStep - 1] : null;
  const completionHints = getCompletionHints(draft, t);

  useEffect(() => {
    if (!slug) {
      setDraft(initialDraft);
      setStatus('ready');
      return;
    }

    let isMounted = true;
    setStatus('loading');
    fetchAdminItinerary(token, slug)
      .then((data) => {
        if (!isMounted) return;
        setDraft(apiItineraryToDraft(data));
        setStatus('ready');
      })
      .catch(() => {
        if (!isMounted) return;
        setStatus('error');
      });

    return () => {
      isMounted = false;
    };
  }, [slug, token]);

  const updateField = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const updateTranslatedField = (field, value) => {
    setDraft((current) => ({
      ...current,
      [field]: { ...current[field], [activeLang]: value },
    }));
  };

  const updateDay = (dayId, updater) => {
    setDraft((current) => ({
      ...current,
      days: renumberDays(
        current.days.map((day) => (day.id === dayId ? updater(day) : day))
      ),
    }));
  };

  const setDayCount = (count) => {
    const nextCount = Math.max(1, Math.min(30, Number(count) || 1));
    setDraft((current) => {
      const days = [...current.days];
      while (days.length < nextCount) days.push(createDay(days.length + 1));
      while (days.length > nextCount) days.pop();
      return { ...current, days: renumberDays(days) };
    });
    setActiveStep((step) => Math.min(step, nextCount));
  };

  const addDay = () => {
    setDraft((current) => ({
      ...current,
      days: renumberDays([...current.days, createDay(current.days.length + 1)]),
    }));
    setActiveStep(draft.days.length + 1);
  };

  const removeDay = (dayId) => {
    setDraft((current) => {
      if (current.days.length === 1) return current;
      return {
        ...current,
        days: renumberDays(current.days.filter((day) => day.id !== dayId)),
      };
    });
    setActiveStep((step) => Math.max(0, Math.min(step, draft.days.length - 1)));
  };

  const addStop = (dayId) => {
    updateDay(dayId, (day) => ({
      ...day,
      stops: [...day.stops, createStop(day.stops.length)],
    }));
  };

  const updateStop = (dayId, stopId, field, value) => {
    updateDay(dayId, (day) => ({
      ...day,
      stops: day.stops.map((stop) =>
        stop.id === stopId ? { ...stop, [field]: value } : stop
      ),
    }));
  };

  const updateStopTranslation = (dayId, stopId, field, value) => {
    updateDay(dayId, (day) => ({
      ...day,
      stops: day.stops.map((stop) =>
        stop.id === stopId
          ? { ...stop, [field]: { ...stop[field], [activeLang]: value } }
          : stop
      ),
    }));
  };

  const removeStop = (dayId, stopId) => {
    updateDay(dayId, (day) => ({
      ...day,
      stops: day.stops.filter((stop) => stop.id !== stopId),
    }));
  };

  const moveStop = (dayId, stopId, direction) => {
    updateDay(dayId, (day) => {
      const index = day.stops.findIndex((stop) => stop.id === stopId);
      const nextIndex = index + direction;
      if (index < 0 || nextIndex < 0 || nextIndex >= day.stops.length) return day;
      const stops = [...day.stops];
      const [stop] = stops.splice(index, 1);
      stops.splice(nextIndex, 0, stop);
      return { ...day, stops };
    });
  };

  const saveDraft = async () => {
    setSaveState({ status: 'saving', message: '' });
    try {
      const payload = draftToPayload(draft);
      const data = slug
        ? await updateAdminItinerary(token, slug, payload)
        : await createAdminItinerary(token, payload);
      setSaveState({ status: 'success', message: 'Itinerary saved.' });
      navigate(`/admin/itineraries/${data.slug}/edit`, { replace: true });
    } catch {
      setSaveState({
        status: 'error',
        message: 'Could not save. Check required fields, dates, images, and English titles.',
      });
    }
  };

  if (status === 'loading') {
    return <BuilderState icon="pi pi-spin pi-spinner" title="Loading itinerary" />;
  }

  if (status === 'error') {
    return <BuilderState icon="pi pi-exclamation-triangle" title="Could not load itinerary" />;
  }

  return (
    <div className="road-sky min-h-[calc(100vh-4rem)]">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <main className="min-w-0">
          <header className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <i className="pi pi-pencil" />
              {t('builder.eyebrow')}
            </div>
            <h1 className="mt-4 text-3xl font-bold md:text-4xl">{t('builder.title')}</h1>
            <p className="mt-2 max-w-2xl text-muted">
              {t('builder.subtitle')}
            </p>
            <div className="mt-4">
              <Link to="/admin/itineraries" className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-accent">
                <i className="pi pi-arrow-left rtl:hidden text-xs" />
                <i className="pi pi-arrow-right hidden rtl:inline text-xs" />
                Back to admin itineraries
              </Link>
            </div>
          </header>

            <WizardStepper
              activeStep={activeStep}
              days={draft.days}
              onSelect={setActiveStep}
              t={t}
            />

          <section className="mt-5 rounded-2xl border border-border bg-surface p-4 shadow-card md:p-6">
            {saveState.message && (
              <div className={[
                'mb-4 rounded-xl px-3 py-2 text-sm font-medium',
                saveState.status === 'success'
                  ? 'bg-success/10 text-success'
                  : 'bg-danger/10 text-danger',
              ].join(' ')}>
                <i className={`${saveState.status === 'success' ? 'pi pi-check-circle' : 'pi pi-exclamation-triangle'} me-1 text-xs`} />
                {saveState.message}
              </div>
            )}
            <LanguageTabs value={activeLang} onChange={setActiveLang} />

            {activeStep === 0 ? (
              <DetailsStep
                draft={draft}
                activeLang={activeLang}
                onFieldChange={updateField}
                onTranslatedChange={updateTranslatedField}
                onDayCountChange={setDayCount}
              />
            ) : (
              <DayStep
                day={activeDay}
                activeLang={activeLang}
                canRemoveDay={draft.days.length > 1}
                onUpdateDay={updateDay}
                onRemoveDay={removeDay}
                onAddStop={addStop}
                onUpdateStop={updateStop}
                onUpdateStopTranslation={updateStopTranslation}
                onRemoveStop={removeStop}
                onMoveStop={moveStop}
                t={t}
              />
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => setActiveStep((step) => Math.max(0, step - 1))}
                disabled={activeStep === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-4 py-2 text-sm font-semibold transition hover:bg-primary-soft hover:text-primary disabled:opacity-40"
              >
                  <i className="pi pi-arrow-left rtl:hidden text-xs" />
                  <i className="pi pi-arrow-right hidden rtl:inline text-xs" />
                {t('builder.actions.back')}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={addDay}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-4 py-2 text-sm font-semibold transition hover:bg-primary-soft hover:text-primary"
                >
                  <i className="pi pi-plus text-xs" />
                  {t('builder.actions.addDay')}
                </button>
                <button
                  type="button"
                  onClick={saveDraft}
                  disabled={saveState.status === 'saving'}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-4 py-2 text-sm font-semibold transition hover:bg-primary-soft hover:text-primary disabled:opacity-40"
                >
                  <i className="pi pi-save text-xs" />
                  {saveState.status === 'saving' ? 'Saving...' : 'Save'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((step) => Math.min(steps.length - 1, step + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-text-inverse transition hover:bg-accent disabled:opacity-40"
                >
                  {t('builder.actions.next')}
                  <i className="pi pi-arrow-right rtl:hidden text-xs" />
                  <i className="pi pi-arrow-left hidden rtl:inline text-xs" />
                </button>
              </div>
            </div>
          </section>
        </main>

        <BuilderSummary
          draft={draft}
          activeStep={activeStep}
          totalStops={totalStops}
          hints={completionHints}
          t={t}
        />
      </div>
    </div>
  );
}

function WizardStepper({ activeStep, days, onSelect, t }) {
  return (
    <nav className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Builder steps">
      <div className="flex min-w-max gap-2">
        <StepPill
          active={activeStep === 0}
          label={t('builder.steps.details')}
          icon="pi pi-info-circle"
          onClick={() => onSelect(0)}
        />
        {days.map((day, index) => (
          <StepPill
            key={day.id}
            active={activeStep === index + 1}
            label={t('builder.steps.day', { day: day.day })}
            icon="pi pi-calendar"
            onClick={() => onSelect(index + 1)}
          />
        ))}
      </div>
    </nav>
  );
}

function StepPill({ active, label, icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition',
        active
          ? 'border-primary bg-primary text-text-inverse shadow-soft'
          : 'border-border bg-surface text-muted hover:bg-surface-2 hover:text-text',
      ].join(' ')}
    >
      <i className={`${icon} text-xs`} />
      {label}
    </button>
  );
}

function LanguageTabs({ value, onChange }) {
  return (
    <div className="mb-5 inline-flex rounded-xl border border-border bg-surface-2 p-1">
      {LANGUAGES.map((language) => (
        <button
          key={language.id}
          type="button"
          onClick={() => onChange(language.id)}
          className={[
            'rounded-lg px-3 py-1.5 text-xs font-bold transition',
            value === language.id
              ? 'bg-primary text-text-inverse shadow-soft'
              : 'text-muted hover:text-text',
          ].join(' ')}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}

function DetailsStep({ draft, activeLang, onFieldChange, onTranslatedChange, onDayCountChange }) {
  const { t } = useTranslation();
  const { token } = useAuth();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <TextField label={fieldLabel(t, 'title', activeLang)} value={draft.title[activeLang]} onChange={(value) => onTranslatedChange('title', value)} />
      <TextField label={fieldLabel(t, 'destination', activeLang)} value={draft.destination[activeLang]} onChange={(value) => onTranslatedChange('destination', value)} />
      <RichTextEditor className="md:col-span-2" label={fieldLabel(t, 'description', activeLang)} value={draft.subtitle[activeLang]} onChange={(value) => onTranslatedChange('subtitle', value)} />
      <TextField label={t('builder.fields.clientName')} value={draft.client} onChange={(value) => onFieldChange('client', value)} />
      <TextField label={t('builder.fields.guideName')} value={draft.guide} onChange={(value) => onFieldChange('guide', value)} />
      <TextField label={t('builder.fields.startDate')} type="date" value={draft.startDate} onChange={(value) => onFieldChange('startDate', value)} />
      <TextField label={t('builder.fields.endDate')} type="date" value={draft.endDate} onChange={(value) => onFieldChange('endDate', value)} />
      <ImagePicker
        className="md:col-span-2"
        label={t('builder.fields.heroImage')}
        value={draft.image}
        token={token}
        onChange={(value) => onFieldChange('image', value)}
      />
      <SelectField
        label={t('builder.fields.status')}
        value={draft.status}
        onChange={(value) => onFieldChange('status', value)}
        options={[
          { value: 'ready', label: t('builder.status.ready') },
          { value: 'draft', label: t('builder.status.draft') },
          { value: 'archived', label: t('builder.status.archived') },
        ]}
      />
      <TextField
        label={t('builder.fields.dayCount')}
        type="number"
        min="1"
        max="30"
        value={draft.days.length}
        onChange={onDayCountChange}
      />
    </div>
  );
}

function DayStep({
  day,
  activeLang,
  canRemoveDay,
  onUpdateDay,
  onRemoveDay,
  onAddStop,
  onUpdateStop,
  onUpdateStopTranslation,
  onRemoveStop,
  onMoveStop,
  t,
}) {
  if (!day) return null;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">
            {t('builder.steps.day', { day: day.day })}
          </div>
          <h2 className="mt-1 text-2xl font-bold">{day.title[activeLang] || t('builder.steps.day', { day: day.day })}</h2>
        </div>
        <button
          type="button"
          disabled={!canRemoveDay}
          onClick={() => onRemoveDay(day.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm font-semibold text-muted transition hover:bg-surface hover:text-danger disabled:opacity-40"
        >
          <i className="pi pi-trash text-xs" />
          {t('builder.actions.removeDay')}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <TextField
          label={fieldLabel(t, 'dayTitle', activeLang)}
          value={day.title[activeLang]}
          onChange={(value) =>
            onUpdateDay(day.id, (current) => ({
              ...current,
              title: { ...current.title, [activeLang]: value },
            }))
          }
        />
        <TextField
          label={fieldLabel(t, 'daySubtitle', activeLang)}
          value={day.subtitle[activeLang]}
          onChange={(value) =>
            onUpdateDay(day.id, (current) => ({
              ...current,
              subtitle: { ...current.subtitle, [activeLang]: value },
            }))
          }
        />
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold">{t('builder.stops.title')}</h3>
        <button
          type="button"
          onClick={() => onAddStop(day.id)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-text-inverse transition hover:bg-accent"
        >
          <i className="pi pi-plus text-xs" />
          {t('builder.actions.addStop')}
        </button>
      </div>

      <div className="mt-4 grid gap-4">
        {day.stops.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-surface-2 p-5 text-center text-sm text-muted">
            {t('builder.stops.empty')}
          </div>
        )}

        {day.stops.map((stop, index) => (
          <StopEditor
            key={stop.id}
            stop={stop}
            stopNumber={index + 1}
            totalStops={day.stops.length}
            activeLang={activeLang}
            onUpdate={(field, value) => onUpdateStop(day.id, stop.id, field, value)}
            onUpdateTranslation={(field, value) =>
              onUpdateStopTranslation(day.id, stop.id, field, value)
            }
            onRemove={() => onRemoveStop(day.id, stop.id)}
            onMove={(direction) => onMoveStop(day.id, stop.id, direction)}
            t={t}
          />
        ))}
      </div>
    </div>
  );
}

function StopEditor({
  stop,
  stopNumber,
  totalStops,
  activeLang,
  onUpdate,
  onUpdateTranslation,
  onRemove,
  onMove,
  t,
}) {
  const color = TYPE_COLOR[stop.type];
  const { token } = useAuth();

  return (
    <article className="rounded-2xl border border-border bg-surface-2 p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="grid h-10 w-10 place-items-center rounded-xl text-text-inverse shadow-soft"
            style={{ background: color }}
          >
            <i className={`${TYPE_ICON[stop.type]} text-sm`} />
          </span>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-muted">
              {t('builder.stops.stop', { stop: stopNumber })}
            </div>
            <div className="font-semibold">{stop.title[activeLang] || t('builder.stops.untitled')}</div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <IconButton label={t('builder.actions.moveUp')} icon="pi pi-arrow-up" disabled={stopNumber === 1} onClick={() => onMove(-1)} />
          <IconButton label={t('builder.actions.moveDown')} icon="pi pi-arrow-down" disabled={stopNumber === totalStops} onClick={() => onMove(1)} />
          <IconButton label={t('builder.actions.removeStop')} icon="pi pi-trash" onClick={onRemove} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <TextField label={t('builder.fields.time')} type="time" value={stop.time} onChange={(value) => onUpdate('time', value)} />
        <TypePicker
          value={stop.type}
          onChange={(value) => onUpdate('type', value)}
          t={t}
        />
        <ImagePicker
          className="md:col-span-3"
          label={t('builder.fields.image')}
          value={stop.image}
          token={token}
          onChange={(value) => onUpdate('image', value)}
        />
        <TextField label={fieldLabel(t, 'title', activeLang)} value={stop.title[activeLang]} onChange={(value) => onUpdateTranslation('title', value)} />
        <TextField label={fieldLabel(t, 'location', activeLang)} value={stop.location[activeLang]} onChange={(value) => onUpdateTranslation('location', value)} />
        <RichTextEditor className="md:col-span-3" label={fieldLabel(t, 'description', activeLang)} value={stop.description[activeLang]} onChange={(value) => onUpdateTranslation('description', value)} />
      </div>
    </article>
  );
}

function BuilderSummary({ draft, activeStep, totalStops, hints, t }) {
  const title = draft.title.en || draft.title.ar || draft.title.de || t('builder.summary.untitled');

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-text-inverse shadow-soft">
            <i className="pi pi-map" />
          </div>
          <div className="min-w-0">
            <div className="truncate font-bold">{title}</div>
            <div className="text-xs text-muted">{t('builder.summary.localDraft')}</div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
          <SummaryMetric label={t('builder.summary.days')} value={draft.days.length} />
          <SummaryMetric label={t('builder.summary.stops')} value={totalStops} />
          <SummaryMetric label={t('builder.summary.step')} value={activeStep + 1} />
        </div>

        <div className="mt-5 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">
            {t('builder.summary.completionHints')}
          </div>
          {hints.length === 0 ? (
            <div className="rounded-xl bg-success/10 px-3 py-2 text-sm font-medium text-success">
              <i className="pi pi-check-circle me-1 text-xs" />
              {t('builder.summary.complete')}
            </div>
          ) : (
            hints.map((hint) => (
              <div key={hint} className="rounded-xl bg-surface-2 px-3 py-2 text-sm text-muted">
                <i className="pi pi-info-circle me-1 text-xs text-primary" />
                {hint}
              </div>
            ))
          )}
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            {t('builder.summary.dayStructure')}
          </div>
          <div className="space-y-2">
            {draft.days.map((day) => (
              <div key={day.id} className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 px-3 py-2 text-sm">
                <span className="truncate font-medium">
                  {t('builder.steps.day', { day: day.day })}: {day.title.en || t('builder.summary.untitledDay')}
                </span>
                <span className="shrink-0 text-xs text-muted">{t('builder.summary.stopsCount', { count: day.stops.length })}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

function SummaryMetric({ label, value }) {
  return (
    <div className="rounded-xl bg-surface-2 p-3">
      <div className="text-lg font-bold">{value}</div>
      <div className="text-xs text-muted">{label}</div>
    </div>
  );
}

function TextField({ label, value, onChange, className = '', ...props }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-muted">{label}</span>
      <input
        {...props}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary-soft"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, className = '' }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-muted">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="w-full resize-y rounded-xl border border-border bg-surface px-3 py-2 text-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary-soft"
      />
    </label>
  );
}

function RichTextEditor({ label, value, onChange, className = '' }) {
  const { t } = useTranslation();
  const editorRef = useRef(null);

  useEffect(() => {
    const editor = editorRef.current;
    if (editor && editor.innerHTML !== value) {
      editor.innerHTML = value || '';
    }
  }, [value]);

  const runCommand = (command, commandValue = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    onChange(editorRef.current?.innerHTML ?? '');
  };

  const addLink = () => {
    const url = window.prompt(t('builder.editor.linkPrompt'));
    if (!url) return;
    runCommand('createLink', url);
  };

  return (
    <div className={`block min-w-0 ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-muted">{label}</span>
      <div className="overflow-hidden rounded-xl border border-border bg-surface focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-soft">
        <div className="flex flex-wrap gap-1 border-b border-border bg-surface-2 p-2">
          <EditorButton label={t('builder.editor.bold')} textIcon="B" textIconClassName="font-black" onClick={() => runCommand('bold')} />
          <EditorButton label={t('builder.editor.italic')} textIcon="I" textIconClassName="font-serif italic font-bold" onClick={() => runCommand('italic')} />
          <EditorButton label={t('builder.editor.bulletedList')} icon="pi pi-list" onClick={() => runCommand('insertUnorderedList')} />
          <EditorButton label={t('builder.editor.numberedList')} icon="pi pi-sort-numeric-down" onClick={() => runCommand('insertOrderedList')} />
          <EditorButton label={t('builder.editor.link')} icon="pi pi-link" onClick={addLink} />
          <EditorButton label={t('builder.editor.clearFormatting')} icon="pi pi-eraser" onClick={() => runCommand('removeFormat')} />
        </div>
        <div
          ref={editorRef}
          contentEditable
          role="textbox"
          aria-label={label}
          onInput={(event) => onChange(event.currentTarget.innerHTML)}
          className="min-h-32 px-3 py-2 text-sm leading-relaxed outline-none [&_a]:text-primary [&_a]:underline [&_ol]:ms-5 [&_ol]:list-decimal [&_ul]:ms-5 [&_ul]:list-disc"
          suppressContentEditableWarning
        />
      </div>
    </div>
  );
}

function EditorButton({ label, icon = '', textIcon = '', textIconClassName = '', onClick }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-surface text-muted transition hover:bg-primary-soft hover:text-primary"
    >
      {textIcon ? (
        <span className={`text-sm leading-none ${textIconClassName}`}>{textIcon}</span>
      ) : (
        <i className={`${icon} text-xs`} />
      )}
    </button>
  );
}

function TypePicker({ value, onChange, t }) {
  return (
    <div className="min-w-0 md:col-span-2">
      <span className="mb-1.5 block text-xs font-semibold text-muted">{t('builder.fields.type')}</span>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {STOP_TYPES.map((type) => {
          const isSelected = value === type;
          const color = TYPE_COLOR[type];
          return (
            <button
              key={type}
              type="button"
              onClick={() => onChange(type)}
              className={[
                'flex min-w-0 items-center gap-2 rounded-xl border bg-surface px-3 py-2 text-start text-sm transition',
                isSelected
                  ? 'border-transparent ring-2 ring-offset-2 ring-offset-surface-2'
                  : 'border-border hover:bg-primary-soft hover:text-primary',
              ].join(' ')}
              style={isSelected ? { '--tw-ring-color': color } : undefined}
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-text-inverse"
                style={{ background: color }}
              >
                <i className={`${TYPE_ICON[type]} text-xs`} />
              </span>
              <span className="truncate font-semibold">{t(`itinerary.types.${type}`)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BuilderState({ icon, title }) {
  return (
    <div className="road-sky min-h-[calc(100vh-4rem)] px-4 py-12">
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
        <i className={`${icon} text-2xl text-primary`} />
        <div className="mt-3 font-semibold">{title}</div>
      </div>
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-xs font-semibold text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-soft"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function IconButton({ label, icon, onClick, disabled = false }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-surface text-muted transition hover:bg-primary-soft hover:text-primary disabled:opacity-40"
    >
      <i className={`${icon} text-xs`} />
    </button>
  );
}

function renumberDays(days) {
  return days.map((day, index) => ({ ...day, day: index + 1 }));
}

function fieldLabel(t, key, language) {
  return `${t(`builder.fields.${key}`)} (${language.toUpperCase()})`;
}

function getCompletionHints(draft, t) {
  const hints = [];
  if (!draft.title.en.trim()) hints.push(t('builder.hints.title'));
  if (!draft.destination.en.trim()) hints.push(t('builder.hints.destination'));
  if (!draft.client.trim()) hints.push(t('builder.hints.client'));
  if (!draft.guide.trim()) hints.push(t('builder.hints.guide'));
  if (!draft.startDate || !draft.endDate) hints.push(t('builder.hints.dates'));
  if (draft.days.some((day) => day.stops.length === 0)) hints.push(t('builder.hints.stops'));
  return hints;
}

function apiItineraryToDraft(itinerary) {
  return {
    title: ensureTranslations(itinerary.title),
    subtitle: ensureTranslations(itinerary.subtitle),
    destination: ensureTranslations(itinerary.destination),
    client: itinerary.client ?? '',
    guide: itinerary.guide ?? '',
    status: itinerary.status ?? 'draft',
    startDate: itinerary.startDate ?? '',
    endDate: itinerary.endDate ?? '',
    image: itinerary.image ?? '',
    days: (itinerary.days ?? []).map((day, dayIndex) => ({
      id: `day-${day.day ?? dayIndex + 1}`,
      day: day.day ?? dayIndex + 1,
      title: ensureTranslations(day.title, `Day ${day.day ?? dayIndex + 1}`),
      subtitle: ensureTranslations(day.subtitle),
      stops: (day.stops ?? []).map((stop, stopIndex) => ({
        id: stop.id ?? crypto.randomUUID(),
        time: stop.time ?? '09:00',
        type: stop.type ?? 'place',
        image: stop.image ?? '',
        title: ensureTranslations(stop.title, `Stop ${stopIndex + 1}`),
        location: ensureTranslations(stop.location),
        description: ensureTranslations(stop.description),
      })),
    })),
  };
}

function draftToPayload(draft) {
  return {
    title: draft.title,
    subtitle: draft.subtitle,
    destination: draft.destination,
    client: draft.client,
    guide: draft.guide,
    status: draft.status,
    startDate: draft.startDate,
    endDate: draft.endDate,
    image: draft.image,
    days: draft.days.map((day) => ({
      day: day.day,
      title: day.title,
      subtitle: day.subtitle,
      stops: day.stops.map((stop) => ({
        id: stop.id,
        time: stop.time,
        type: stop.type,
        image: stop.image,
        title: stop.title,
        location: stop.location,
        description: stop.description,
      })),
    })),
  };
}

function ensureTranslations(value, fallback = '') {
  return {
    en: value?.en ?? fallback,
    ar: value?.ar ?? '',
    de: value?.de ?? '',
  };
}
