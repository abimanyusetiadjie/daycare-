import { useState } from 'react';
import { Camera, Check, ClipboardCheck } from 'lucide-react';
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
  const [mobilePanel, setMobilePanel] = useState<'moments' | 'report'>('moments');

  const activeStep = steps.find((step) => step.id === activeId) ?? steps[0];
  const activeImg = images[activeStep.imageKey];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Mobile-Only 1-Tap Switcher: Foto Momen vs Laporan Harian */}
      <div
        role="tablist"
        aria-label="Pilih tampilan foto momen atau laporan harian"
        className="lg:hidden grid grid-cols-2 gap-1.5 rounded-full bg-cream p-1 border border-hairline"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === 'moments'}
          onClick={() => setMobilePanel('moments')}
          className={`inline-flex items-center justify-center gap-2 min-h-11 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            mobilePanel === 'moments'
              ? 'bg-white text-emerald shadow-xs'
              : 'text-secondary hover:text-emerald'
          }`}
        >
          <Camera className="w-3.5 h-3.5" strokeWidth={1.9} aria-hidden="true" />
          <span>Foto Rutinitas</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === 'report'}
          onClick={() => setMobilePanel('report')}
          className={`inline-flex items-center justify-center gap-2 min-h-11 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            mobilePanel === 'report'
              ? 'bg-emerald text-white shadow-xs'
              : 'text-secondary hover:text-emerald'
          }`}
        >
          <ClipboardCheck className="w-3.5 h-3.5" strokeWidth={1.9} aria-hidden="true" />
          <span>Laporan Harian</span>
        </button>
      </div>

      {/* Compact Time Tabs */}
      <div
        role="tablist"
        aria-label="Tahapan rutinitas harian"
        className={`${
          mobilePanel === 'moments' ? 'flex' : 'hidden lg:flex'
        } items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar border-b border-hairline`}
      >
        {steps.map((step) => {
          const isActive = step.id === activeStep.id;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(step.id)}
              className={`shrink-0 min-h-12 pb-3 text-left border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-emerald text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] tabular-nums">
                {step.timeLabel}
              </span>
              <span
                className={`block font-serif text-[16.5px] mt-0.5 ${
                  isActive ? 'text-emerald font-medium' : 'text-secondary font-normal'
                }`}
              >
                {step.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Photo-First Story (Zero Narrative Paragraph!) + Clean Visual Daily Report */}
      <div className="grid grid-cols-1 lg:grid-cols-[58%_1fr] gap-8 lg:gap-10 items-start">
        <article
          key={activeStep.id}
          className={`${
            mobilePanel === 'moments' ? 'block' : 'hidden lg:block'
          } space-y-4 animate-tab-enter`}
        >
          {activeImg && (
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl bg-cream">
              <img
                src={activeImg.src}
                alt={activeStep.imageAlt}
                width={activeImg.width}
                height={activeImg.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white/92 backdrop-blur-md text-emerald px-3.5 py-1 text-[11px] font-semibold tabular-nums shadow-xs">
                {activeStep.timeLabel} WIB
              </span>
            </div>
          )}

          <div className="space-y-3">
            <h3 className="font-serif text-[22px] sm:text-[26px] font-light leading-snug text-primary">
              {activeStep.headline}
            </h3>

            {/* 2 Scannable Visual Chips — Zero Paragraph Clutter */}
            <div className="flex flex-wrap gap-2">
              {activeStep.practicalPoints.map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft border border-emerald/12 px-3.5 py-1.5 text-xs font-medium text-emerald"
                >
                  <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                  <span>{point}</span>
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Clean Visual Daily Report Card (Scannable Timestamps + Status Pills) */}
        <aside
          aria-label="Contoh Laporan Harian Orang Tua"
          className={`${
            mobilePanel === 'report' ? 'block animate-tab-enter' : 'hidden lg:block'
          } rounded-2xl bg-white border border-hairline shadow-[var(--shadow-card)] overflow-hidden`}
        >
          <div className="bg-mint text-primary px-5 py-4 border-b border-emerald/12 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald">
                Contoh Laporan Harian
              </p>
              <h3 className="font-serif text-[18px] font-medium text-primary tabular-nums mt-0.5">
                {reportPreview.childLabel}
              </h3>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-emerald border border-emerald/12 shrink-0">
              {reportPreview.moodLabel}
            </span>
          </div>

          <div className="p-5 space-y-4">
            <ol className="relative pl-5 space-y-3.5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-hairline">
              {reportPreview.entries.map((entry) => (
                <li
                  key={`${entry.time}-${entry.activity}`}
                  className="relative flex items-start justify-between gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-5 top-1.5 w-2.5 h-2.5 rounded-full bg-emerald ring-4 ring-paper"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-coral tabular-nums">
                      {entry.time} WIB
                    </span>
                    <p className="text-[13px] leading-snug text-primary mt-0.5">
                      {entry.activity}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-medium text-emerald tabular-nums">
                    {entry.statusTag}
                  </span>
                </li>
              ))}
            </ol>

            <p className="pt-3 border-t border-hairline text-xs text-muted">
              Dilengkapi Rapor Tumbuh Kembang KKA berkala bersama Posyandu RW 11.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
