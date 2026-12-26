import { useRef, useState } from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import type { AgeGroupId, AgeProgram } from '../../data/types';
import { openTourSheet } from '../../stores/uiStore';
import type { OptimizedImageAsset } from '../../utils/images';

export interface RoomsAndProgramsProps {
  programs: AgeProgram[];
  images: Record<string, OptimizedImageAsset>;
}

export default function RoomsAndPrograms({ programs, images }: RoomsAndProgramsProps) {
  const [selectedRhythmId, setSelectedRhythmId] = useState<AgeGroupId>(programs[0]?.id ?? 'bayi');
  const rhythmRef = useRef<HTMLDivElement>(null);

  const selectedProgram = programs.find((p) => p.id === selectedRhythmId) ?? programs[0];

  const handleInspectRhythm = (id: AgeGroupId) => {
    setSelectedRhythmId(id);
    rhythmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className="space-y-12">
      {/* 3-Column Modern Rounded Room Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {programs.map((program) => {
          const img = images[program.imageKey];
          const isSelected = program.id === selectedRhythmId;

          return (
            <article
              key={program.id}
              id={program.id}
              className={`scroll-mt-24 modern-card modern-card-hover overflow-hidden flex flex-col ${
                isSelected ? 'ring-2 ring-emerald/35' : ''
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-mint-soft">
                {img && (
                  <img
                    src={img.src}
                    alt={program.imageAlt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                )}
                <span className="absolute bottom-3 left-3 rounded-full bg-emerald text-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] tabular-nums shadow-sm">
                  {program.ageBadge}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-coral">
                      {program.caregiverRatio}
                    </p>
                    <h3 className="font-serif text-[22px] font-medium leading-snug text-primary">
                      {program.roomTitle}
                    </h3>
                  </div>

                  <p className="text-[14.5px] leading-relaxed text-secondary">
                    {program.shortPhilosophy}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {program.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-primary"
                      >
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-mint text-emerald shrink-0 mt-0.5">
                          <Check className="w-3 h-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-hairline space-y-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {program.scheduleOptions.map((option) => (
                      <span
                        key={option}
                        className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-secondary tabular-nums"
                      >
                        {option}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => openTourSheet(program.id, 'ask-fee-only')}
                      className="btn-coral w-full !px-4 !text-[13px]"
                    >
                      <span>{program.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInspectRhythm(program.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 min-h-11 rounded-full text-xs font-semibold text-emerald hover:bg-mint-soft transition-colors cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Lihat Jadwal Harian {program.tabLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Age-Specific Daily Schedule Explorer */}
      <div
        ref={rhythmRef}
        className="rounded-[28px] bg-mint-soft border border-emerald/12 p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-emerald/12 pb-5">
          <div className="space-y-2">
            <span className="modern-eyebrow">ALUR RITME HARIAN SPESIFIK USIA</span>
            <h3 className="font-serif text-[23px] sm:text-[27px] font-medium text-primary leading-snug">
              Gambaran Jadwal — {selectedProgram.roomTitle}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Pilih jadwal berdasarkan kelompok usia"
            className="flex flex-wrap gap-2"
          >
            {programs.map((program) => {
              const active = program.id === selectedProgram.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRhythmId(program.id)}
                  className={`min-h-11 px-4 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald shadow-sm'
                      : 'bg-white text-emerald border-hairline hover:border-emerald/40'
                  }`}
                >
                  {program.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {selectedProgram.dailyRhythm.map((step) => (
            <div
              key={`${selectedProgram.id}-${step.time}`}
              className="rounded-2xl bg-white border border-hairline p-4 space-y-1.5 shadow-xs"
            >
              <span className="inline-block rounded-full bg-coral-soft text-coral px-2.5 py-0.5 text-[11px] font-bold tabular-nums">
                {step.time} WIB
              </span>
              <h4 className="font-sans text-sm font-bold text-primary leading-snug pt-0.5">
                {step.label}
              </h4>
              <p className="text-xs leading-relaxed text-secondary">{step.detail}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-emerald mr-1">Termasuk Setiap Hari:</span>
            {selectedProgram.dailyInclusions.map((inc) => (
              <span
                key={inc}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald/15 text-emerald px-3 py-1 text-xs font-medium"
              >
                <Check className="w-3.5 h-3.5 text-lime" strokeWidth={2.5} aria-hidden="true" />
                <span>{inc}</span>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openTourSheet(selectedProgram.id, 'weekday-morning')}
            className="btn-emerald shrink-0 !min-h-11 !py-2 !px-5 !text-xs"
          >
            Jadwalkan Survey {selectedProgram.tabLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
