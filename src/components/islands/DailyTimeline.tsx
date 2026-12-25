import { useState, type KeyboardEvent } from 'react';
import { CheckCircle2, ClipboardCheck } from 'lucide-react';
import type { DailyTimelineTab } from '../../data/types';

export interface OptimizedImageAsset {
  src: string;
  width: number;
  height: number;
}

export interface DailyTimelineProps {
  tabs: DailyTimelineTab[];
  images: Partial<Record<DailyTimelineTab['id'], OptimizedImageAsset>>;
}

export default function DailyTimeline({ tabs, images }: DailyTimelineProps) {
  const [activeId, setActiveId] = useState<DailyTimelineTab['id']>(tabs[0]?.id ?? 'sambut');

  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === activeId)
  );
  const activeTab = tabs[activeIndex] ?? tabs[0];

  if (!activeTab) return null;

  const activeImage = images[activeTab.id];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    if (nextTab) {
      setActiveId(nextTab.id);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[38%_1fr] gap-4 lg:gap-8 items-start">
      {/* Mobile: Horizontal Scrollable Time Pills */}
      <div
        role="tablist"
        aria-label="Tahapan rutinitas harian"
        className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              id={`timeline-tab-mobile-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="timeline-tabpanel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`inline-flex items-center gap-1.5 min-h-11 shrink-0 rounded-full px-4 text-[13px] font-medium border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-terracotta border-terracotta text-white'
                  : 'bg-subtle border-hairline text-secondary hover:text-primary'
              }`}
            >
              <span className="tabular-nums font-semibold">{tab.timeLabel}</span>
              <span aria-hidden="true" className={isSelected ? 'text-white/75' : 'text-muted'}>
                ·
              </span>
              <span>{tab.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop: Vertical Interactive Time List (38%) */}
      <div
        role="tablist"
        aria-label="Tahapan rutinitas harian"
        aria-orientation="vertical"
        className="hidden lg:flex flex-col gap-2.5"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              id={`timeline-tab-desktop-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="timeline-tabpanel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`group relative flex items-center justify-between gap-4 w-full min-h-[72px] rounded-xl px-5 py-3.5 text-left border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-surface border-hairline text-primary'
                  : 'bg-transparent border-transparent hover:bg-subtle/70 text-secondary'
              }`}
            >
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-terracotta"
                />
              )}
              <div className="space-y-0.5">
                <p
                  className={`tabular-nums text-xs font-semibold tracking-[0.06em] ${
                    isSelected ? 'text-terracotta' : 'text-muted'
                  }`}
                >
                  {tab.timeLabel} WIB
                </p>
                <p className="font-serif text-[18px] leading-snug text-primary">{tab.shortTitle}</p>
              </div>
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                  isSelected ? 'bg-terracotta' : 'bg-hairline group-hover:bg-sage/40'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Single Fixed Content Card (Mobile Full Width / Desktop 62%) */}
      <div
        id="timeline-tabpanel"
        role="tabpanel"
        aria-labelledby={`timeline-tab-mobile-${activeTab.id} timeline-tab-desktop-${activeTab.id}`}
        className="bg-surface border border-hairline rounded-2xl overflow-hidden"
      >
        {/* Tab 4: Digital Daily Report Preview Card inside #F3F0EA Frame */}
        {activeTab.reportPreview ? (
          <div className="bg-subtle border-b border-hairline p-4 sm:p-5">
            <div className="bg-surface border border-hairline rounded-xl p-4 sm:p-5 space-y-4">
              {/* Report Card Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-hairline">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-sage">
                    <ClipboardCheck className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-[16px] leading-tight text-primary truncate">
                      {activeTab.reportPreview.childLabel}
                    </p>
                    <p className="text-xs text-muted mt-0.5">{activeTab.reportPreview.dateLabel}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-full bg-sage-soft text-sage px-2.5 py-1 text-[11px] font-semibold tabular-nums">
                  Terkirim {activeTab.timeLabel}
                </span>
              </div>

              {/* Sage Green Dotted Timeline Entries */}
              <ol className="relative space-y-3 pl-4 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-hairline">
                {activeTab.reportPreview.entries.map((entry) => (
                  <li
                    key={`${entry.time}-${entry.activity}`}
                    className="relative flex items-start justify-between gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-4 top-1.5 h-2.5 w-2.5 rounded-full bg-sage ring-4 ring-white"
                    />
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="tabular-nums text-xs font-semibold text-muted w-10 shrink-0">
                        {entry.time}
                      </span>
                      <span className="text-[13.5px] leading-snug text-primary">
                        {entry.activity}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center rounded-full bg-sage-soft text-sage px-2.5 py-0.5 text-[11.5px] font-semibold tabular-nums">
                      {entry.statusTag}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Caregiver Warm Note */}
              <div className="rounded-lg bg-paper border border-hairline px-3.5 py-2.5 text-[13px] leading-relaxed text-secondary">
                <span className="font-semibold text-primary">Catatan Pengasuh: </span>
                <span>{activeTab.reportPreview.caregiverNote}</span>
              </div>
            </div>
          </div>
        ) : (
          /* Tab 1-3: 16:10 Optimized WebP Image */
          <div className="aspect-[16/10] w-full overflow-hidden bg-subtle border-b border-hairline">
            {activeImage ? (
              <img
                src={activeImage.src}
                width={activeImage.width}
                height={activeImage.height}
                alt={activeTab.imageAlt ?? activeTab.headline}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover block"
              />
            ) : (
              activeTab.imageSrc && (
                <img
                  src={activeTab.imageSrc}
                  width={800}
                  height={500}
                  alt={activeTab.imageAlt ?? activeTab.headline}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover block"
                />
              )
            )}
          </div>
        )}

        {/* Editorial Narrative & 2 Practical Points */}
        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div className="space-y-1">
            <p className="tabular-nums text-[11px] uppercase tracking-[0.08em] font-semibold text-sage">
              {activeTab.timeLabel} WIB · {activeTab.shortTitle}
            </p>
            <h3 className="font-serif text-[17px] sm:text-[18px] lg:text-[20px] leading-[1.3] text-primary">
              {activeTab.headline}
            </h3>
            <p className="text-[14px] sm:text-[15px] leading-[1.55] sm:leading-[1.6] text-secondary pt-0.5">
              {activeTab.narrative}
            </p>
          </div>

          <ul className="border-t border-hairline pt-3 space-y-1.5 sm:space-y-2">
            {activeTab.practicalPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[13.5px] sm:text-sm leading-relaxed text-primary"
              >
                <CheckCircle2
                  className="h-4 w-4 text-sage shrink-0 mt-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
