import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { deleteAdminUploadedImage, uploadAdminImage } from '../data/itineraryApi';

export default function ImagePicker({ label, value, onChange, token, className = '' }) {
  const { t } = useTranslation();
  const inputRef = useRef(null);
  const committedValueRef = useRef(value);
  const [mode, setMode] = useState(value ? 'url' : 'upload');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadState, setUploadState] = useState({ status: 'idle', message: '' });

  useEffect(() => {
    if (!committedValueRef.current && value) {
      committedValueRef.current = value;
    }
  }, [value]);

  const cleanupUploadedImage = async (imageValue) => {
    if (!token || !isUploadedImageValue(imageValue)) return;

    try {
      await deleteAdminUploadedImage(token, imageValue);
    } catch {
      // Cleanup should not block editing draft content.
    }
  };

  const setImageUrl = async (nextValue) => {
    const previousValue = committedValueRef.current;
    onChange(nextValue);
    committedValueRef.current = nextValue;
    if (previousValue && previousValue !== nextValue) {
      await cleanupUploadedImage(previousValue);
    }
  };

  const commitUrlChange = async (nextValue) => {
    const previousValue = committedValueRef.current;
    committedValueRef.current = nextValue;
    if (previousValue && previousValue !== nextValue) {
      await cleanupUploadedImage(previousValue);
    }
  };

  const handleUpload = async (file) => {
    if (!file) return;

    setUploadState({ status: 'uploading', message: t('builder.image.uploading') });

    try {
      const uploaded = await uploadAdminImage(token, file);
      await setImageUrl(uploaded.url);
      setUploadState({ status: 'success', message: t('builder.image.uploaded') });
    } catch {
      setUploadState({ status: 'error', message: t('builder.image.error') });
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleUpload(event.dataTransfer.files?.[0]);
  };

  const removeImage = async () => {
    const previousValue = committedValueRef.current || value;
    onChange('');
    committedValueRef.current = '';
    await cleanupUploadedImage(previousValue);
    setUploadState({ status: 'idle', message: '' });
  };

  return (
    <div className={`block min-w-0 ${className}`}>
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-muted">{label}</span>
        <div className="inline-flex rounded-lg border border-border bg-surface-2 p-0.5">
          {['url', 'upload'].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={[
                'rounded-md px-2.5 py-1 text-xs font-bold transition',
                mode === option
                  ? 'bg-primary text-text-inverse'
                  : 'text-muted hover:text-text',
              ].join(' ')}
            >
              {t(`builder.image.${option}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-3">
        {value && (
          <div className="mb-3 grid gap-3 sm:grid-cols-[120px_minmax(0,1fr)]">
            <img
              src={value}
              alt=""
              className="h-24 w-full rounded-lg object-cover sm:w-28"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{t('builder.image.current')}</div>
              <div className="mt-1 break-all text-xs text-muted">{value}</div>
              <button
                type="button"
                onClick={removeImage}
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-danger"
              >
                <i className="pi pi-trash text-xs" />
                {t('builder.image.remove')}
              </button>
            </div>
          </div>
        )}

        {mode === 'url' ? (
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onBlur={(event) => commitUrlChange(event.target.value)}
            placeholder={t('builder.image.urlPlaceholder')}
            className="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary-soft"
          />
        ) : (
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={[
              'rounded-xl border border-dashed p-5 text-center transition',
              isDragging
                ? 'border-primary bg-primary-soft'
                : 'border-border bg-surface-2',
            ].join(' ')}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(event) => handleUpload(event.target.files?.[0])}
            />
            <i className="pi pi-cloud-upload text-2xl text-primary" />
            <div className="mt-2 text-sm font-semibold">{t('builder.image.dropTitle')}</div>
            <div className="mt-1 text-xs text-muted">{t('builder.image.dropHint')}</div>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploadState.status === 'uploading'}
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-text-inverse transition hover:bg-accent disabled:opacity-50"
            >
              <i className="pi pi-folder-open text-xs" />
              {uploadState.status === 'uploading' ? t('builder.image.uploading') : t('builder.image.browse')}
            </button>
          </div>
        )}

        {uploadState.message && (
          <div
            className={[
              'mt-2 rounded-lg px-3 py-2 text-xs font-medium',
              uploadState.status === 'error'
                ? 'bg-danger/10 text-danger'
                : 'bg-success/10 text-success',
            ].join(' ')}
          >
            {uploadState.message}
          </div>
        )}
      </div>
    </div>
  );
}

function isUploadedImageValue(value) {
  if (!value || typeof value !== 'string') return false;

  try {
    const url = new URL(value, window.location.origin);
    return url.pathname.startsWith('/storage/itineraries/');
  } catch {
    return value.startsWith('/storage/itineraries/');
  }
}
