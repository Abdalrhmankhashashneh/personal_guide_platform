import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Sticky day navigator.
 * - Click a pill to smooth-scroll to `#day-N`.
 * - Active pill is detected via IntersectionObserver as the user scrolls.
 * - Prev / Next arrows step through days.
 */
export default function DayNavigator({ days, idPrefix = 'day' }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(days[0]?.day);
  const railRef = useRef(null);

  useEffect(() => {
    const observers = [];
    days.forEach((day) => {
      const el = document.getElementById(`${idPrefix}-${day.day}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(day.day);
        },
        // Trigger when the section is roughly in the middle of the viewport.
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [days, idPrefix]);

  const scrollToDay = (dayNum) => {
    const el = document.getElementById(`${idPrefix}-${dayNum}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const idx = days.findIndex((d) => d.day === active);
  const goPrev = () => idx > 0 && scrollToDay(days[idx - 1].day);
  const goNext = () => idx < days.length - 1 && scrollToDay(days[idx + 1].day);

  // Keep the active pill scrolled into view inside the rail (for many days / mobile).
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeEl = rail.querySelector(`[data-day="${active}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [active]);

  return (
    <div className="sticky top-16 z-20 border-b border-border bg-surface/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2.5 md:px-6">
        <button
          type="button"
          onClick={goPrev}
          disabled={idx <= 0}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-muted transition hover:bg-surface-2 disabled:opacity-40"
          aria-label="Previous day"
        >
          <i className="pi pi-chevron-left rtl:hidden text-sm" />
          <i className="pi pi-chevron-right hidden rtl:inline text-sm" />
        </button>

        <div
          ref={railRef}
          className="flex flex-1 items-center gap-2 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {days.map((day) => {
            const isActive = day.day === active;
            return (
              <button
                key={day.day}
                data-day={day.day}
                onClick={() => scrollToDay(day.day)}
                className={[
                  'group flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition',
                  isActive
                    ? 'border-primary bg-primary text-text-inverse shadow-soft'
                    : 'border-border bg-surface text-muted hover:bg-surface-2 hover:text-text',
                ].join(' ')}
              >
                <span
                  className={[
                    'grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold',
                    isActive ? 'bg-surface/25 text-text-inverse' : 'bg-primary-soft text-primary',
                  ].join(' ')}
                >
                  {day.day}
                </span>
                <span className="font-semibold">
                  {t('itinerary.labels.day')} {day.day}
                </span>
                <span
                  className={[
                    'hidden max-w-[140px] truncate sm:inline',
                    isActive ? 'text-text-inverse/90' : 'text-muted',
                  ].join(' ')}
                >
                  · {day.title ?? t(day.titleKey)}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={idx >= days.length - 1}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-muted transition hover:bg-surface-2 disabled:opacity-40"
          aria-label="Next day"
        >
          <i className="pi pi-chevron-right rtl:hidden text-sm" />
          <i className="pi pi-chevron-left hidden rtl:inline text-sm" />
        </button>
      </div>
    </div>
  );
}
