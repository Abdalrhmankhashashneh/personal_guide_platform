import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ThemeToggle() {
  const { mode, toggle } = useTheme();
  const { t } = useTranslation();
  const isDark = mode === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      title={isDark ? t('topbar.theme.light') : t('topbar.theme.dark')}
      aria-label={isDark ? t('topbar.theme.light') : t('topbar.theme.dark')}
      className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface hover:bg-surface-2 transition"
    >
      <i className={`pi ${isDark ? 'pi-sun' : 'pi-moon'} text-base`} />
    </button>
  );
}
