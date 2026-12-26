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
    <div className="space-y-8 lg:space-y-10">
      {/* Horizontal Time Selector Ribbon (Easy scan on Mobile & Desktop) */}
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
              className={`shrink-0 min-h-12 px-4 sm:px-5 py-2.5 border text-left transition-colors cursor-pointer ${
                isActive
                  ? 'bg-emerald text-white border-emerald'
                  : 'bg-white text-primary border-hairline hover:border-emerald/45'
              }`}
            >
              <span
                className={`block text-[10.5px] font-semibold uppercase tracking-[0.12em] tabular-nums ${
                  isActive ? 'text-blush' : 'text-gold'
                }`}
              >
                0{index + 1} · {step.timeLabel}
              </span>
              <span className="block text-sm font-medium mt-0.5">{step.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Editorial Split: Left = Daily Story Photo Card (58%), Right = Always-Visible Digital Daily Report (42%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[58%_1fr] gap-8 items-stretch">
        {/* Left: Active Daily Moment Story (Sentia Editorial Photo + Lovely Sunshine Checkpoints) */}
        <article className="bg-white border border-hairline flex flex-col overflow-hidden">
          {activeImg && (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-subtle">
              <img
                src={activeImg.src}
                alt={activeStep.imageAlt}
                width={activeImg.width}
                height={activeImg.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-emerald text-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums">
                {activeStep.timeLabel} WIB
              </span>
            </div>
          )}

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <h3 className="font-serif text-[23px] sm:text-[26px] leading-[1.25] text-emerald">
                {activeStep.headline}
              </h3>
              <p className="text-[15px] leading-relaxed text-secondary">{activeStep.narrative}</p>
            </div>

            <div className="pt-4 border-t border-hairline space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                Standar Praktis di Momen Ini
              </p>
              <ul className="space-y-2">
                {activeStep.practicalPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] leading-relaxed text-primary"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-1 text-emerald"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Right: Always-Visible Digital Daily Report Card (Lovely Sunshine Killer Trust Feature) */}
        <aside
          aria-label="Contoh Laporan Harian Digital Orang Tua"
          className="bg-white border-[1.5px] border-emerald/25 p-6 sm:p-7 flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            {/* Journal Card Header */}
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-hairline">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald">
                  <ClipboardCheck className="w-3.5 h-3.5 text-gold" strokeWidth={1.7} aria-hidden="true" />
                  <span>{reportPreview.dateLabel}</span>
                </p>
                <h3 className="font-serif text-[20px] leading-snug text-primary tabular-nums">
                  {reportPreview.childLabel}
                </h3>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1 bg-emerald-soft text-emerald px-3 py-1 text-[11px] font-semibold">
                <Sparkles className="w-3 h-3 text-gold" strokeWidth={1.7} aria-hidden="true" />
                <span>{reportPreview.moodLabel}</span>
              </span>
            </div>

            {/* Vertical Dotted Journal Timeline */}
            <ol className="relative pl-5 space-y-3.5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-emerald/25">
              {reportPreview.entries.map((entry) => (
                <li key={`${entry.time}-${entry.activity}`} className="relative flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="absolute -left-5 top-1.5 w-2.5 h-2.5 rounded-full bg-emerald ring-4 ring-white"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-gold tabular-nums">
                      {entry.time} WIB
                    </span>
                    <p className="text-[13.5px] leading-snug text-primary mt-0.5">
                      {entry.activity}
                    </p>
                  </div>
                  <span className="shrink-0 bg-cream border border-hairline px-2.5 py-1 text-[11px] font-semibold text-emerald tabular-nums">
                    {entry.statusTag}
                  </span>
                </li>
              ))}
            </ol>

            {/* Warm Caregiver Note */}
            <div className="bg-emerald-soft/75 border-l-2 border-emerald p-4 space-y-2">
              <p className="font-serif italic text-[14px] leading-relaxed text-primary">
                “{reportPreview.caregiverNote}”
              </p>
              <p className="text-xs font-medium text-emerald flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-gold" strokeWidth={1.7} aria-hidden="true" />
                <span>{reportPreview.caregiverSignature}</span>
              </p>
            </div>
          </div>

          <p className="pt-3 border-t border-hairline text-xs leading-relaxed text-secondary">
            {reportPreview.kkaFootnote}
          </p>
        </aside>
      </div>
    </div>
  );
}
