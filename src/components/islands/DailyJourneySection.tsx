import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Heart, Sparkles } from 'lucide-react';
import type { DailyReportPreview, DailyTimelineStep } from '../../data/types';
import type { OptimizedImageAsset } from '../../utils/images';

export interface DailyJourneySectionProps {
  steps: DailyTimelineStep[];
  reportPreview: DailyReportPreview;
  images: Record<string, OptimizedImageAsset>;
}

export default function DailyJourneySection({
  steps,
  reportPreview,
  images,
}: DailyJourneySectionProps) {
  const [activeId, setActiveId] = useState<DailyTimelineStep['id']>(steps[0]?.id ?? 'sambut');
  const activeStep = steps.find((step) => step.id === activeId) ?? steps[0];
  const activeImg = images[activeStep.imageKey];

  return (
    <div className="space-y-7">
      {/* Sleek Rounded Pill Timeline Tabs */}
      <div
        role="tablist"
        aria-label="Tahapan rutinitas harian"
        className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1"
      >
        {steps.map((step, index) => {
          const isActive = step.id === activeStep.id;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(step.id)}
              className={`shrink-0 min-h-12 px-5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald text-white border-emerald shadow-[0_8px_22px_rgba(20,83,60,0.22)]'
                  : 'bg-white text-primary border-hairline hover:border-emerald/40 hover:bg-mint-soft/50'
              }`}
            >
              <span
                className={`block text-[10.5px] font-bold uppercase tracking-[0.1em] tabular-nums ${
                  isActive ? 'text-mint' : 'text-coral'
                }`}
              >
                0{index + 1} · {step.timeLabel}
              </span>
              <span className="block text-sm font-semibold mt-0.5">{step.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Split: Left = Dynamic Story Card (56%), Right = Modern Parent App UI Preview (44%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[56%_1fr] gap-7 items-stretch">
        {/* Left: Active Story Moment */}
        <article className="modern-card overflow-hidden flex flex-col">
          {activeImg && (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
              <img
                src={activeImg.src}
                alt={activeStep.imageAlt}
                width={activeImg.width}
                height={activeImg.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-white/92 backdrop-blur-md text-emerald px-4 py-1.5 text-xs font-bold tabular-nums shadow-sm">
                {activeStep.timeLabel} WIB
              </span>
            </div>
          )}

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <h3 className="font-serif text-[23px] sm:text-[26px] font-medium leading-[1.25] text-primary">
                {activeStep.headline}
              </h3>
              <p className="text-[15px] leading-relaxed text-secondary">{activeStep.narrative}</p>
            </div>

            <div className="rounded-2xl bg-mint-soft/75 border border-emerald/10 p-4 sm:p-5 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald">
                Yang Terpantau di Momen Ini
              </p>
              <ul className="space-y-2">
                {activeStep.practicalPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] leading-relaxed text-primary"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5 text-emerald"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Right: Modern Parent-Portal App Mockup Card ("Laporan Harian Digital") */}
        <aside
          aria-label="Ilustrasi Laporan Harian Digital Orang Tua"
          className="rounded-[28px] bg-white border border-emerald/15 shadow-[0_18px_48px_rgba(20,83,60,0.09)] overflow-hidden flex flex-col justify-between"
        >
          {/* App-Style Deep Emerald Top Header */}
          <div className="bg-emerald text-white px-6 py-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-mint">
                <ClipboardCheck className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{reportPreview.dateLabel}</span>
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                <Sparkles className="w-3 h-3 text-amber" strokeWidth={2} aria-hidden="true" />
                <span>{reportPreview.moodLabel}</span>
              </span>
            </div>
            <h3 className="font-serif text-[20px] font-medium leading-snug text-white tabular-nums">
              {reportPreview.childLabel}
            </h3>
          </div>

          {/* App Timeline Body */}
          <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
            <ol className="relative pl-5 space-y-3.5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:rounded-full before:bg-mint">
              {reportPreview.entries.map((entry) => (
                <li
                  key={`${entry.time}-${entry.activity}`}
                  className="relative flex items-start justify-between gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-5 top-1.5 w-3 h-3 rounded-full bg-emerald ring-4 ring-mint-soft"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-coral tabular-nums">
                      {entry.time} WIB
                    </span>
                    <p className="text-[13.5px] leading-snug text-primary mt-0.5">
                      {entry.activity}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-mint-soft border border-emerald/15 px-3 py-1 text-[11px] font-bold text-emerald tabular-nums">
                    {entry.statusTag}
                  </span>
                </li>
              ))}
            </ol>

            {/* Warm Miss Note Bubble */}
            <div className="rounded-2xl bg-coral-soft/65 border border-coral/15 p-4 space-y-2">
              <p className="font-serif italic text-[14px] leading-relaxed text-primary">
                “{reportPreview.caregiverNote}”
              </p>
              <p className="text-xs font-semibold text-emerald flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-coral fill-coral/20" strokeWidth={2} aria-hidden="true" />
                <span>{reportPreview.caregiverSignature}</span>
              </p>
            </div>

            <p className="pt-3 border-t border-hairline text-xs leading-relaxed text-secondary">
              {reportPreview.kkaFootnote}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
