import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../i18n';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = SUPPORTED_LANGUAGES.find((l) => l.code === i18n.language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm hover:bg-surface-2 transition"
        aria-haspopup="listbox"
        aria-expanded={open}
        title={t('topbar.language')}
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="font-medium">{current.code.toUpperCase()}</span>
        <i className="pi pi-angle-down text-xs text-muted" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute end-0 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-surface shadow-card z-50"
        >
          {SUPPORTED_LANGUAGES.map((lng) => (
            <li key={lng.code}>
              <button
                type="button"
                onClick={() => {
                  i18n.changeLanguage(lng.code);
                  setOpen(false);
                }}
                className={[
                  'flex w-full items-center gap-3 px-3 py-2.5 text-sm transition',
                  lng.code === current.code
                    ? 'bg-primary-soft text-primary font-semibold'
                    : 'hover:bg-surface-2',
                ].join(' ')}
              >
                <span className="text-base leading-none">{lng.flag}</span>
                <span className="flex-1 text-start">{lng.nativeLabel}</span>
                {lng.code === current.code && <i className="pi pi-check text-xs" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
