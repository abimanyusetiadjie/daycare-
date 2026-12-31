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
    <div className="space-y-8 sm:space-y-10">
      {/* Mobile-Only 1-Tap Switcher: Foto Momen vs Laporan Harian */}
      <div
        role="tablist"
        aria-label="Pilih tampilan foto momen atau laporan harian"
        className="lg:hidden grid grid-cols-2 gap-2 rounded-full bg-cream p-1.5 border border-hairline"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === 'moments'}
          onClick={() => setMobilePanel('moments')}
          className={`inline-flex items-center justify-center gap-2 min-h-12 rounded-full text-[13.5px] font-medium transition-all cursor-pointer ${
            mobilePanel === 'moments'
              ? 'bg-white text-emerald shadow-xs'
              : 'text-secondary hover:text-emerald'
          }`}
        >
          <Camera className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Foto Rutinitas</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === 'report'}
          onClick={() => setMobilePanel('report')}
          className={`inline-flex items-center justify-center gap-2 min-h-12 rounded-full text-[13.5px] font-medium transition-all cursor-pointer ${
            mobilePanel === 'report'
              ? 'bg-emerald text-white shadow-xs'
              : 'text-secondary hover:text-emerald'
          }`}
        >
          <ClipboardCheck className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Laporan Harian</span>
        </button>
      </div>

      {/* Airy Time Tabs (Full-Bleed Scrollable Track on Mobile so Tabs Never Clip Abruptly) */}
      <div
        role="tablist"
        aria-label="Tahapan rutinitas harian"
        className={`${
          mobilePanel === 'moments' ? 'flex' : 'hidden lg:flex'
        } -mx-6 px-6 sm:mx-0 sm:px-0 items-center gap-6 sm:gap-10 overflow-x-auto no-scrollbar border-b border-hairline`}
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
              className={`shrink-0 min-h-14 pb-3.5 text-left border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-emerald text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] tabular-nums">
                {step.timeLabel}
              </span>
              <span
                className={`block font-serif text-[18px] sm:text-[19px] mt-1 ${
                  isActive ? 'text-emerald font-medium' : 'text-secondary font-normal'
                }`}
              >
                {step.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Photo-First Story + Airy Visual Daily Report */}
      <div className="grid grid-cols-1 lg:grid-cols-[57%_1fr] gap-10 lg:gap-14 items-start">
        <article
          key={activeStep.id}
          className={`${
            mobilePanel === 'moments' ? 'block' : 'hidden lg:block'
          } space-y-6 animate-tab-enter`}
        >
          {activeImg && (
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-3xl bg-cream">
              <img
                src={activeImg.src}
                alt={activeStep.imageAlt}
                width={activeImg.width}
                height={activeImg.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/94 backdrop-blur-md text-emerald px-4 py-1.5 text-xs font-medium tabular-nums shadow-xs">
                {activeStep.timeLabel} WIB
              </span>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="font-serif text-[24px] sm:text-[30px] font-normal leading-snug text-primary">
              {activeStep.headline}
            </h3>

            {/* 2 Scannable Visual Chips */}
            <div className="flex flex-wrap gap-2.5">
              {activeStep.practicalPoints.map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full bg-mint-soft border border-emerald/12 px-4 py-2 text-[14px] font-medium text-emerald"
                >
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.1} aria-hidden="true" />
                  <span>{point}</span>
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Clean Airy Visual Daily Report Card */}
        <aside
          aria-label="Contoh Laporan Harian Orang Tua"
          className={`${
            mobilePanel === 'report' ? 'block animate-tab-enter' : 'hidden lg:block'
          } rounded-3xl bg-white border border-hairline shadow-[var(--shadow-card)] overflow-hidden`}
        >
          <div className="bg-mint text-primary px-5 sm:px-6 py-4 sm:py-5 border-b border-emerald/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-emerald">
                Contoh Laporan Harian
              </p>
              <h3 className="font-serif text-[19px] sm:text-[20px] font-medium leading-snug text-primary tabular-nums mt-1">
                {reportPreview.childLabel}
              </h3>
            </div>
            <span className="w-fit rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-emerald border border-emerald/12 shrink-0 whitespace-nowrap">
              {reportPreview.moodLabel}
            </span>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
            <ol className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-hairline">
              {reportPreview.entries.map((entry) => (
                <li
                  key={`${entry.time}-${entry.activity}`}
                  className="relative flex items-start justify-between gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-2 w-2.5 h-2.5 rounded-full bg-emerald ring-4 ring-paper"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <span className="text-xs font-medium text-coral tabular-nums">
                      {entry.time} WIB
                    </span>
                    <p className="text-[14.5px] leading-relaxed text-primary">
                      {entry.activity}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-xs font-medium text-emerald tabular-nums">
                    {entry.statusTag}
                  </span>
                </li>
              ))}
            </ol>

            <p className="pt-4 border-t border-hairline text-[13.5px] leading-relaxed text-muted">
              Dilengkapi Rapor Tumbuh Kembang KKA berkala bersama Posyandu RW 11.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
