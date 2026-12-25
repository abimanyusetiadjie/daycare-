import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { activeSopStore, openTourSheet, tourSheetStore } from '../../stores/uiStore';

export interface StickyThumbBarProps {
  primaryCtaLabel: string;
  locationLabel?: string;
  locationHref?: string;
}

export default function StickyThumbBar({
  primaryCtaLabel,
  locationLabel = 'Lokasi',
  locationHref = '#lokasi',
}: StickyThumbBarProps) {
  const [hasPassedHero, setHasPassedHero] = useState(false);
  const tourState = useStore(tourSheetStore);
  const activeSop = useStore(activeSopStore);

  useEffect(() => {
    const heroEl = document.getElementById('hero-section');
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      setHasPassedHero(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPastPartOfHero =
          !entry.isIntersecting ||
          (entry.boundingClientRect.top < 0 && entry.intersectionRatio < 0.75);
        setHasPassedHero(scrolledPastPartOfHero);
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 0.85],
      }
    );

    observer.observe(heroEl);

    return () => {
      observer.disconnect();
    };
  }, []);

  const isSheetOpen = tourState.isOpen || activeSop !== null;
  const shouldShow = hasPassedHero && !isSheetOpen;

  return (
    <div
      aria-hidden={!shouldShow}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 bg-surface border-t border-hairline shadow-sheet pb-[env(safe-area-inset-bottom)] transition-transform duration-200 motion-reduce:transition-none ${
        shouldShow ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="h-16 px-4 flex items-center gap-2.5">
        <a
          href={locationHref}
          tabIndex={shouldShow ? 0 : -1}
          className="w-[35%] shrink-0 inline-flex items-center justify-center gap-1.5 min-h-11 rounded-full bg-subtle hover:bg-hairline/80 border border-hairline text-primary text-[13.5px] font-semibold transition-colors"
        >
          <MapPin className="h-4 w-4 text-sage shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{locationLabel}</span>
        </a>

        <button
          type="button"
          tabIndex={shouldShow ? 0 : -1}
          onClick={() => openTourSheet()}
          className="w-[65%] flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-full bg-terracotta hover:bg-terracotta-hover active:bg-terracotta-hover text-white text-[14px] font-semibold transition-colors cursor-pointer"
        >
          <span className="truncate">{primaryCtaLabel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
