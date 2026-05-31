import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ImagePicker from '../components/ImagePicker';
import { useAuth } from '../context/AuthContext';
import { fetchAdminPage, publishAdminPage, updateAdminPage } from '../data/itineraryApi';
import { mergePageContent, tr } from '../data/pageContentDefaults';

const LANGUAGES = [
  { id: 'en', label: 'EN' },
  { id: 'ar', label: 'AR' },
  { id: 'de', label: 'DE' },
];

const PAGE_TITLES = {
  landing: 'Landing page',
  about: 'About and contact',
};

export default function PageContentEditorPage() {
  const { pageKey } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [content, setContent] = useState(() => mergePageContent(pageKey, null));
  const [meta, setMeta] = useState(null);
  const [activeLang, setActiveLang] = useState('en');
  const [status, setStatus] = useState('loading');
  const [saveState, setSaveState] = useState({ status: 'idle', message: '' });

  const isKnownPage = pageKey === 'landing' || pageKey === 'about';
  const totalBlocks = useMemo(() => (pageKey === 'landing' ? 4 : 5), [pageKey]);

  useEffect(() => {
    if (!isKnownPage) {
      navigate('/admin/pages', { replace: true });
      return;
    }

    setStatus('loading');
    fetchAdminPage(token, pageKey)
      .then((data) => {
        setMeta(data);
        setContent(mergePageContent(pageKey, data.draftContent));
        setStatus('success');
      })
      .catch(() => {
        setContent(mergePageContent(pageKey, null));
        setStatus('error');
      });
  }, [isKnownPage, navigate, pageKey, token]);

  const updateAt = (path, value) => {
    setContent((current) => setPath(current, path, value));
  };

  const saveDraft = async () => {
    setSaveState({ status: 'saving', message: '' });
    try {
      const data = await updateAdminPage(token, pageKey, content);
      setMeta(data);
      setContent(mergePageContent(pageKey, data.draftContent));
      setSaveState({ status: 'success', message: 'Draft saved.' });
    } catch {
      setSaveState({ status: 'error', message: 'Could not save draft. Check required fields.' });
    }
  };

  const publishDraft = async () => {
    setSaveState({ status: 'saving', message: '' });
    try {
      const data = await publishAdminPage(token, pageKey);
      setMeta(data);
      setContent(mergePageContent(pageKey, data.draftContent));
      setSaveState({ status: 'success', message: 'Page published.' });
    } catch {
      setSaveState({ status: 'error', message: 'Could not publish this page.' });
    }
  };

  if (status === 'loading') {
    return <State title="Loading page content" icon="pi pi-spin pi-spinner" />;
  }

  return (
    <div className="road-sky min-h-[calc(100vh-4rem)]">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="min-w-0">
          <header className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <i className="pi pi-file-edit" />
              Page content
            </div>
            <h1 className="mt-4 text-3xl font-bold md:text-4xl">{PAGE_TITLES[pageKey]}</h1>
            <p className="mt-2 text-muted">Edit text, images, CTAs, and repeatable sections for this public page.</p>
            <Link to="/admin/pages" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-accent">
              <i className="pi pi-arrow-left rtl:hidden text-xs" />
              <i className="pi pi-arrow-right hidden rtl:inline text-xs" />
              Back to pages
            </Link>
          </header>

          {status === 'error' && (
            <div className="mb-4 rounded-xl bg-warning/10 px-3 py-2 text-sm font-medium text-warning">
              Could not load saved content. Showing local fallback content.
            </div>
          )}

          {saveState.message && (
            <div className={[
              'mb-4 rounded-xl px-3 py-2 text-sm font-medium',
              saveState.status === 'success' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger',
            ].join(' ')}>
              {saveState.message}
            </div>
          )}

          <LanguageTabs value={activeLang} onChange={setActiveLang} />

          <div className="grid gap-5">
            {pageKey === 'landing' ? (
              <LandingEditor content={content} activeLang={activeLang} token={token} updateAt={updateAt} />
            ) : (
              <AboutEditor content={content} activeLang={activeLang} token={token} updateAt={updateAt} />
            )}
          </div>
        </main>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-text-inverse shadow-soft">
                <i className="pi pi-eye" />
              </div>
              <div>
                <div className="font-bold">Publishing</div>
                <div className="text-xs text-muted">{totalBlocks} editable sections</div>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <Metric label="Status" value={meta?.hasDraft ? 'Draft changes' : 'Published'} />
              <Metric label="Published" value={meta?.publishedAt ? new Date(meta.publishedAt).toLocaleDateString() : 'Not yet'} />
              <Metric label="Language" value={activeLang.toUpperCase()} />
            </div>

            <div className="mt-5 grid gap-2">
              <button
                type="button"
                onClick={saveDraft}
                disabled={saveState.status === 'saving'}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-2 px-4 py-2 text-sm font-semibold transition hover:bg-primary-soft hover:text-primary disabled:opacity-50"
              >
                <i className="pi pi-save text-xs" />
                Save draft
              </button>
              <button
                type="button"
                onClick={publishDraft}
                disabled={saveState.status === 'saving'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-text-inverse transition hover:bg-accent disabled:opacity-50"
              >
                <i className="pi pi-send text-xs" />
                Publish
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function LandingEditor({ content, activeLang, token, updateAt }) {
  return (
    <>
      <Block title="Hero" icon="pi pi-home">
        <ImagePicker label="Background image" value={content.hero.image} token={token} onChange={(value) => updateAt(['hero', 'image'], value)} className="md:col-span-2" />
        <TranslatedField label="Eyebrow" value={content.hero.eyebrow} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'eyebrow', activeLang], value)} />
        <TranslatedField label="Title" value={content.hero.title} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'title', activeLang], value)} />
        <TranslatedArea label="Subtitle" value={content.hero.subtitle} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'subtitle', activeLang], value)} className="md:col-span-2" />
        <TranslatedField label="Primary button" value={content.hero.primaryCta} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'primaryCta', activeLang], value)} />
        <TranslatedField label="Secondary button" value={content.hero.secondaryCta} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'secondaryCta', activeLang], value)} />
      </Block>

      <Block title="Guide section" icon="pi pi-user">
        <ImagePicker label="Guide image" value={content.guide.image} token={token} onChange={(value) => updateAt(['guide', 'image'], value)} className="md:col-span-2" />
        <TranslatedField label="Eyebrow" value={content.guide.eyebrow} activeLang={activeLang} onChange={(value) => updateAt(['guide', 'eyebrow', activeLang], value)} />
        <TranslatedField label="Title" value={content.guide.title} activeLang={activeLang} onChange={(value) => updateAt(['guide', 'title', activeLang], value)} />
        <TranslatedArea label="Body" value={content.guide.body} activeLang={activeLang} onChange={(value) => updateAt(['guide', 'body', activeLang], value)} className="md:col-span-2" />
      </Block>

      <RepeatableBlock title="Stats" icon="pi pi-chart-bar" items={content.stats} onAdd={() => updateAt(['stats'], [...content.stats, { icon: 'pi pi-star', value: tr('Value'), label: tr('Label') }])} renderItem={(item, index) => (
        <RepeatableItem key={index} title={`Stat ${index + 1}`} index={index} items={content.stats} onUpdate={(items) => updateAt(['stats'], items)}>
          <TextField label="Icon class" value={item.icon} onChange={(value) => updateAt(['stats', index, 'icon'], value)} />
          <TranslatedField label="Value" value={item.value} activeLang={activeLang} onChange={(value) => updateAt(['stats', index, 'value', activeLang], value)} />
          <TranslatedField label="Label" value={item.label} activeLang={activeLang} onChange={(value) => updateAt(['stats', index, 'label', activeLang], value)} />
        </RepeatableItem>
      )} />

      <Block title="Featured trips" icon="pi pi-map">
        <TranslatedField label="Eyebrow" value={content.featuredTrips.eyebrow} activeLang={activeLang} onChange={(value) => updateAt(['featuredTrips', 'eyebrow', activeLang], value)} />
        <TranslatedField label="Title" value={content.featuredTrips.title} activeLang={activeLang} onChange={(value) => updateAt(['featuredTrips', 'title', activeLang], value)} />
        <TranslatedField label="Link label" value={content.featuredTrips.linkLabel} activeLang={activeLang} onChange={(value) => updateAt(['featuredTrips', 'linkLabel', activeLang], value)} />
        <TextField label="Featured trip count" type="number" min="1" max="6" value={content.featuredTrips.count} onChange={(value) => updateAt(['featuredTrips', 'count'], Number(value) || 1)} />
      </Block>
    </>
  );
}

function AboutEditor({ content, activeLang, token, updateAt }) {
  return (
    <>
      <Block title="Hero" icon="pi pi-user">
        <ImagePicker label="Hero image" value={content.hero.image} token={token} onChange={(value) => updateAt(['hero', 'image'], value)} className="md:col-span-2" />
        <TranslatedField label="Eyebrow" value={content.hero.eyebrow} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'eyebrow', activeLang], value)} />
        <TranslatedField label="Title" value={content.hero.title} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'title', activeLang], value)} />
        <TranslatedArea label="Subtitle" value={content.hero.subtitle} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'subtitle', activeLang], value)} className="md:col-span-2" />
        <TranslatedField label="Primary button" value={content.hero.primaryCta} activeLang={activeLang} onChange={(value) => updateAt(['hero', 'primaryCta', activeLang], value)} />
      </Block>

      <Block title="Contact button" icon="pi pi-envelope">
        <TranslatedField label="Button label" value={content.contact.label} activeLang={activeLang} onChange={(value) => updateAt(['contact', 'label', activeLang], value)} />
        <TextField label="Email" type="email" value={content.contact.email} onChange={(value) => updateAt(['contact', 'email'], value)} />
        <TextField label="Subject" value={content.contact.subject} onChange={(value) => updateAt(['contact', 'subject'], value)} />
        <TextField label="Body" value={content.contact.body} onChange={(value) => updateAt(['contact', 'body'], value)} />
      </Block>

      <Block title="Story" icon="pi pi-book">
        <TranslatedField label="Eyebrow" value={content.story.eyebrow} activeLang={activeLang} onChange={(value) => updateAt(['story', 'eyebrow', activeLang], value)} />
        <TranslatedField label="Title" value={content.story.title} activeLang={activeLang} onChange={(value) => updateAt(['story', 'title', activeLang], value)} />
        <RepeatableList className="md:col-span-2" title="Paragraphs" items={content.story.paragraphs} onAdd={() => updateAt(['story', 'paragraphs'], [...content.story.paragraphs, tr('New paragraph')])} renderItem={(item, index) => (
          <RepeatableItem key={index} title={`Paragraph ${index + 1}`} index={index} items={content.story.paragraphs} onUpdate={(items) => updateAt(['story', 'paragraphs'], items)}>
            <TranslatedArea label="Text" value={item} activeLang={activeLang} onChange={(value) => updateAt(['story', 'paragraphs', index, activeLang], value)} className="md:col-span-2" />
          </RepeatableItem>
        )} />
      </Block>

      <Block title="Values" icon="pi pi-star">
        <TranslatedField label="Eyebrow" value={content.values.eyebrow} activeLang={activeLang} onChange={(value) => updateAt(['values', 'eyebrow', activeLang], value)} />
        <TranslatedField label="Title" value={content.values.title} activeLang={activeLang} onChange={(value) => updateAt(['values', 'title', activeLang], value)} />
        <RepeatableList className="md:col-span-2" title="Value cards" items={content.values.items} onAdd={() => updateAt(['values', 'items'], [...content.values.items, { icon: 'pi pi-star', title: tr('New value'), body: tr('Description') }])} renderItem={(item, index) => (
          <RepeatableItem key={index} title={`Value ${index + 1}`} index={index} items={content.values.items} onUpdate={(items) => updateAt(['values', 'items'], items)}>
            <TextField label="Icon class" value={item.icon} onChange={(value) => updateAt(['values', 'items', index, 'icon'], value)} />
            <TranslatedField label="Title" value={item.title} activeLang={activeLang} onChange={(value) => updateAt(['values', 'items', index, 'title', activeLang], value)} />
            <TranslatedArea label="Body" value={item.body} activeLang={activeLang} onChange={(value) => updateAt(['values', 'items', index, 'body', activeLang], value)} className="md:col-span-2" />
          </RepeatableItem>
        )} />
      </Block>

      <Block title="Bottom CTA" icon="pi pi-send">
        <TranslatedField label="Eyebrow" value={content.cta.eyebrow} activeLang={activeLang} onChange={(value) => updateAt(['cta', 'eyebrow', activeLang], value)} />
        <TranslatedField label="Title" value={content.cta.title} activeLang={activeLang} onChange={(value) => updateAt(['cta', 'title', activeLang], value)} />
        <TranslatedArea label="Body" value={content.cta.body} activeLang={activeLang} onChange={(value) => updateAt(['cta', 'body', activeLang], value)} className="md:col-span-2" />
        <TranslatedField label="Button label" value={content.cta.buttonLabel} activeLang={activeLang} onChange={(value) => updateAt(['cta', 'buttonLabel', activeLang], value)} />
      </Block>
    </>
  );
}

function Block({ title, icon, children }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-4 shadow-card md:p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-soft text-primary">
          <i className={`${icon} text-sm`} />
        </span>
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

function RepeatableBlock({ title, icon, items, onAdd, renderItem }) {
  return (
    <Block title={title} icon={icon}>
      <RepeatableList className="md:col-span-2" title={title} items={items} onAdd={onAdd} renderItem={renderItem} />
    </Block>
  );
}

function RepeatableList({ title, items, onAdd, renderItem, className = '' }) {
  return (
    <div className={className}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</div>
        <button type="button" onClick={onAdd} className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-text-inverse transition hover:bg-accent">
          <i className="pi pi-plus text-xs" />
          Add
        </button>
      </div>
      <div className="grid gap-3">{items.map(renderItem)}</div>
    </div>
  );
}

function RepeatableItem({ title, index, items, onUpdate, children }) {
  const move = (direction) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= items.length) return;
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(nextIndex, 0, item);
    onUpdate(next);
  };

  return (
    <article className="rounded-xl border border-border bg-surface-2 p-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold">{title}</div>
        <div className="flex items-center gap-1">
          <IconButton icon="pi pi-arrow-up" label="Move up" disabled={index === 0} onClick={() => move(-1)} />
          <IconButton icon="pi pi-arrow-down" label="Move down" disabled={index === items.length - 1} onClick={() => move(1)} />
          <IconButton icon="pi pi-trash" label="Remove" disabled={items.length <= 1} onClick={() => onUpdate(items.filter((_, itemIndex) => itemIndex !== index))} />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </article>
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
            value === language.id ? 'bg-primary text-text-inverse shadow-soft' : 'text-muted hover:text-text',
          ].join(' ')}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}

function TranslatedField({ label, value, activeLang, onChange, className = '' }) {
  return (
    <TextField
      label={`${label} (${activeLang.toUpperCase()})`}
      value={value?.[activeLang] ?? ''}
      onChange={onChange}
      className={className}
    />
  );
}

function TranslatedArea({ label, value, activeLang, onChange, className = '' }) {
  return (
    <TextArea
      label={`${label} (${activeLang.toUpperCase()})`}
      value={value?.[activeLang] ?? ''}
      onChange={onChange}
      className={className}
    />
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

function IconButton({ label, icon, onClick, disabled }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-surface text-muted transition hover:bg-primary-soft hover:text-primary disabled:opacity-40"
    >
      <i className={`${icon} text-xs`} />
    </button>
  );
}

function Metric({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 px-3 py-2">
      <span className="text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function State({ title, icon }) {
  return (
    <div className="road-sky min-h-[calc(100vh-4rem)] px-4 py-12">
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
        <i className={`${icon} text-2xl text-primary`} />
        <div className="mt-3 font-semibold">{title}</div>
      </div>
    </div>
  );
}

function setPath(source, path, value) {
  if (path.length === 0) return value;

  const [key, ...rest] = path;
  const next = Array.isArray(source) ? [...source] : { ...source };
  next[key] = setPath(source?.[key], rest, value);
  return next;
}
