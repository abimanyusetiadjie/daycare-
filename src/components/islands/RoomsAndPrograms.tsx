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
      {/* Sentia "OUR ROOMS" 3-Column Visual Showcase (All 3 Age Groups Visible Simultaneously) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {programs.map((program) => {
          const img = images[program.imageKey];
          const isSelected = program.id === selectedRhythmId;

          return (
            <article
              key={program.id}
              id={program.id}
              className={`scroll-mt-24 bg-white border flex flex-col transition-colors ${
                isSelected ? 'border-emerald/60 shadow-[0_12px_32px_rgba(1,79,67,0.07)]' : 'border-hairline'
              }`}
            >
              {/* Room Photograph + Age Badge */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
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
                <span className="absolute bottom-0 left-0 bg-emerald text-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] tabular-nums">
                  {program.ageBadge}
                </span>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
                      {program.caregiverRatio}
                    </p>
                    <h3 className="font-serif text-[22px] leading-snug text-emerald">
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
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5 text-emerald"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Schedule Options & Actions */}
                <div className="pt-4 border-t border-hairline space-y-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {program.scheduleOptions.map((option) => (
                      <span
                        key={option}
                        className="bg-cream border border-hairline px-2.5 py-1 text-[11px] font-medium text-secondary tabular-nums"
                      >
                        {option}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => openTourSheet(program.id, 'ask-fee-only')}
                      className="sentia-btn-gold w-full !px-4"
                    >
                      <span>{program.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInspectRhythm(program.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 min-h-11 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-emerald hover:text-gold transition-colors cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                      <span>Lihat Jadwal Harian {program.tabLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Age-Specific Circadian Daily Schedule Explorer (Lovely Sunshine /baby/ & /toddler/ Detail) */}
      <div
        ref={rhythmRef}
        className="bg-cream border border-hairline p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
              ALUR RITME HARIAN SPESIFIK USIA
            </p>
            <h3 className="font-serif text-[23px] sm:text-[26px] text-emerald leading-snug">
              Gambaran Jadwal Harian — {selectedProgram.roomTitle}
            </h3>
          </div>

          {/* Age Selector Tabs */}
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
                  className={`min-h-11 px-4 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-white text-emerald border-hairline hover:border-emerald/50'
                  }`}
                >
                  {program.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5-Step Age Rhythm Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {selectedProgram.dailyRhythm.map((step) => (
            <div
              key={`${selectedProgram.id}-${step.time}`}
              className="bg-white border border-hairline p-4 space-y-1.5"
            >
              <span className="inline-block text-xs font-semibold tracking-[0.06em] text-gold tabular-nums">
                {step.time} WIB
              </span>
              <h4 className="font-sans text-sm font-semibold text-emerald leading-snug">
                {step.label}
              </h4>
              <p className="text-xs leading-relaxed text-secondary">{step.detail}</p>
            </div>
          ))}
        </div>

        {/* Included Daily Care Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald mr-1">
              Termasuk Setiap Hari:
            </span>
            {selectedProgram.dailyInclusions.map((inc) => (
              <span
                key={inc}
                className="inline-flex items-center gap-1.5 bg-emerald-soft text-emerald px-3 py-1 text-xs font-medium"
              >
                <Check className="w-3.5 h-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>{inc}</span>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openTourSheet(selectedProgram.id, 'weekday-morning')}
            className="sentia-btn-outline shrink-0 !min-h-11 !py-2 !px-5"
          >
            Jadwalkan Survey {selectedProgram.tabLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
