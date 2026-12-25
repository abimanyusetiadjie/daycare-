import { useState, type KeyboardEvent } from 'react';
import { CheckCircle2, ClipboardCheck, Smile } from 'lucide-react';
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
    <div className="grid grid-cols-1 lg:grid-cols-[38%_1fr] gap-3.5 lg:gap-8 items-start">
      {/* Mobile: Horizontal Scrollable Time Pills (Crisp white pills on Warm Sand band) */}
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
                  : 'bg-surface border-hairline text-secondary hover:text-primary'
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

      {/* Desktop: Connected Vertical Story Rail (Sentia Flowing Day Rhythm) */}
      <div
        role="tablist"
        aria-label="Tahapan rutinitas harian"
        aria-orientation="vertical"
        className="hidden lg:flex relative flex-col gap-2.5 pl-6 before:absolute before:left-[9px] before:top-7 before:bottom-7 before:w-px before:bg-sage/25"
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
              className={`group relative flex items-center justify-between gap-4 w-full min-h-[78px] rounded-xl px-5 py-3.5 text-left border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-surface border-hairline text-primary'
                  : 'bg-paper/60 border-transparent hover:bg-surface/80 hover:border-hairline/70 text-secondary'
              }`}
            >
              {/* Timeline Story Node on Rail */}
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-1/2 -translate-y-1/2 h-[19px] w-[19px] rounded-full border-2 flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-terracotta border-terracotta'
                    : 'bg-surface border-sage/35 group-hover:border-sage'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? 'bg-white' : 'bg-sage/50'
                  }`}
                />
              </span>

              <div className="space-y-0.5 min-w-0">
                <p
                  className={`tabular-nums text-xs font-semibold tracking-[0.06em] ${
                    isSelected ? 'text-terracotta' : 'text-muted'
                  }`}
                >
                  {tab.timeLabel} WIB
                </p>
                <p className="font-serif text-[18px] leading-snug text-primary">{tab.shortTitle}</p>
                <p className="text-xs text-secondary truncate">{tab.headline}</p>
              </div>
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
        {/* Tab 4: Digital Daily Report Preview Card (Lovely Sunshine Killer Micro-Feature) */}
        {activeTab.reportPreview ? (
          <div className="bg-sage-soft/75 border-b border-hairline p-3.5 sm:p-5">
            <div className="bg-surface border border-hairline rounded-xl p-4 sm:p-5 space-y-3.5">
              {/* App-like Report Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-hairline">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage text-paper font-serif text-base">
                    {activeTab.reportPreview.childLabel.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-[16px] leading-tight text-primary truncate">
                      {activeTab.reportPreview.childLabel}
                    </p>
                    <p className="text-[11.5px] text-muted mt-0.5 inline-flex items-center gap-1">
                      <ClipboardCheck className="h-3.5 w-3.5 text-sage shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>{activeTab.reportPreview.dateLabel}</span>
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-full bg-sage-soft text-sage px-2.5 py-1 text-[11px] font-semibold tabular-nums">
                  Terkirim {activeTab.timeLabel}
                </span>
              </div>

              {/* Mood & Quick Wellness Summary */}
              {activeTab.reportPreview.moodLabel && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-paper border border-hairline px-2.5 py-0.5 text-[11px] font-medium text-primary">
                    <Smile className="h-3.5 w-3.5 text-sage shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Suasana Hati: {activeTab.reportPreview.moodLabel}</span>
                  </span>
                  <span className="inline-flex items-center rounded-full bg-paper border border-hairline px-2.5 py-0.5 text-[11px] font-medium text-secondary">
                    BAK/BAB: Normal
                  </span>
                </div>
              )}

              {/* Sage Green Dotted Timeline Entries */}
              <ol className="relative space-y-2.5 pl-4 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-hairline">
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
                      <span className="text-[13px] sm:text-[13.5px] leading-snug text-primary">
                        {entry.activity}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center rounded-full bg-sage-soft text-sage px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                      {entry.statusTag}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Warm Caregiver Note + Personal Sign-Off */}
              <div className="rounded-lg bg-paper border border-hairline px-3.5 py-2.5 space-y-1">
                <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-secondary">
                  <span className="font-semibold text-primary">Catatan Pengasuh: </span>
                  <span>{activeTab.reportPreview.caregiverNote}</span>
                </p>
                {activeTab.reportPreview.caregiverSignature && (
                  <p className="font-serif italic text-xs text-sage">
                    — {activeTab.reportPreview.caregiverSignature}
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Tab 1-3: 16:10 Optimized WebP Image + Story Chapter Pill */
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-subtle border-b border-hairline">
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
            <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-surface/95 border border-hairline px-3 py-1 text-[11.5px] font-semibold text-primary tabular-nums">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta shrink-0" aria-hidden="true" />
              <span>
                {activeTab.timeLabel} WIB · {activeTab.shortTitle}
              </span>
            </span>
          </div>
        )}

        {/* Editorial Narrative & 2 Practical Points */}
        <div className="p-3.5 sm:p-6 space-y-2.5 sm:space-y-4">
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
