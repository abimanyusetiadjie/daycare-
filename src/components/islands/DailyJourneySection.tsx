import { useState } from 'react';
import { ArrowRight, Camera, Check, ClipboardCheck, Heart } from 'lucide-react';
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
    <div className="space-y-7 sm:space-y-9">
      {/* Mobile-Only 1-Tap Switcher: Momen Harian vs Pratinjau Laporan Harian */}
      <div
        role="tablist"
        aria-label="Pilih tampilan rutinitas atau laporan harian"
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
          <span>Momen Harian</span>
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

      {/* Hairline Underline Time Tabs (Always Visible on Desktop; Shown in Moments Mode on Mobile) */}
      <div
        role="tablist"
        aria-label="Tahapan rutinitas harian"
        className={`${
          mobilePanel === 'moments' ? 'flex' : 'hidden lg:flex'
        } items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar border-b border-hairline`}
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
              className={`shrink-0 min-h-12 pb-3.5 text-left border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-emerald text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] tabular-nums">
                0{index + 1} · {step.timeLabel}
              </span>
              <span
                className={`block font-serif text-[17px] mt-0.5 ${
                  isActive ? 'text-emerald font-medium' : 'text-secondary font-normal'
                }`}
              >
                {step.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop: 2-Column Split | Mobile: Focused Active Panel (Cuts Vertical Scroll in Half) */}
      <div className="grid grid-cols-1 lg:grid-cols-[58%_1fr] gap-8 lg:gap-12 items-start">
        {/* Left: Active Story Moment with Smooth Crossfade-Lift */}
        <article
          key={activeStep.id}
          className={`${
            mobilePanel === 'moments' ? 'block' : 'hidden lg:block'
          } space-y-6 animate-tab-enter`}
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
              <span className="absolute bottom-4 left-4 rounded-full bg-white/92 backdrop-blur-md text-emerald px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] tabular-nums shadow-xs">
                {activeStep.timeLabel} WIB
              </span>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="font-serif text-[24px] sm:text-[30px] font-light leading-[1.22] text-primary">
              {activeStep.headline}
            </h3>
            <p className="text-[15px] leading-[1.78] text-secondary">{activeStep.narrative}</p>

            <ul className="pt-3 border-t border-hairline space-y-2.5">
              {activeStep.practicalPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-primary"
                >
                  <Check
                    className="w-4 h-4 shrink-0 mt-1 text-emerald"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setMobilePanel('report')}
              className="lg:hidden inline-flex items-center gap-2 min-h-11 pt-2 text-xs font-semibold text-emerald hover:text-coral transition-colors cursor-pointer"
            >
              <span>Intip Contoh Laporan Harian Orang Tua</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Right: Quiet Daylight Parent-Portal Report Preview */}
        <aside
          aria-label="Ilustrasi Laporan Harian Digital Orang Tua"
          className={`${
            mobilePanel === 'report' ? 'block animate-tab-enter' : 'hidden lg:block'
          } rounded-2xl bg-white border border-hairline shadow-[var(--shadow-card)] overflow-hidden`}
        >
          <div className="bg-mint text-primary px-6 py-5 border-b border-emerald/12 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald">
                <ClipboardCheck className="w-3.5 h-3.5" strokeWidth={1.9} aria-hidden="true" />
                <span>{reportPreview.dateLabel}</span>
              </p>
              <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-medium text-emerald border border-emerald/12 shrink-0">
                {reportPreview.moodLabel}
              </span>
            </div>
            <h3 className="font-serif text-[21px] font-medium leading-snug text-primary tabular-nums">
              {reportPreview.childLabel}
            </h3>
          </div>

          <div className="p-6 space-y-5">
            <ol className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-hairline">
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
                    <span className="text-[11.5px] font-semibold text-coral tabular-nums">
                      {entry.time} WIB
                    </span>
                    <p className="text-[13.5px] leading-snug text-primary mt-0.5">
                      {entry.activity}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-[11px] font-medium text-emerald tabular-nums">
                    {entry.statusTag}
                  </span>
                </li>
              ))}
            </ol>

            <div className="rounded-xl bg-paper border border-hairline p-4 space-y-2">
              <p className="font-serif italic text-[14.5px] leading-relaxed text-primary">
                “{reportPreview.caregiverNote}”
              </p>
              <p className="text-xs font-medium text-emerald flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-coral" strokeWidth={1.8} aria-hidden="true" />
                <span>{reportPreview.caregiverSignature}</span>
              </p>
            </div>

            <p className="pt-3 border-t border-hairline text-xs leading-relaxed text-muted">
              {reportPreview.kkaFootnote}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
