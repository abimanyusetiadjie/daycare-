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
    <div className="space-y-16">
      {/* Tall Full-Image Editorial Age Rooms */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-9 lg:gap-8">
        {programs.map((program) => {
          const img = images[program.imageKey];

          return (
            <article key={program.id} id={program.id} className="scroll-mt-28 flex flex-col">
              {/* Large Unobstructed Editorial Photograph */}
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream">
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
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1F3A2E]/62 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] tabular-nums">
                    {program.ageBadge}
                  </span>
                  <span className="text-[11px] text-white/80">{program.caregiverRatio}</span>
                </div>
              </div>

              {/* Clean Open Editorial Copy Below Photo */}
              <div className="pt-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3.5">
                  <h3 className="font-serif text-[25px] font-light leading-snug text-primary">
                    {program.roomTitle}
                  </h3>

                  <p className="text-[14.5px] leading-[1.75] text-secondary">
                    {program.shortPhilosophy}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-hairline">
                    {program.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-primary"
                      >
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5 text-emerald"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-hairline space-y-3">
                  <p className="text-xs text-muted tabular-nums">
                    {program.scheduleOptions.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openTourSheet(program.id, 'ask-fee-only')}
                      className="btn-emerald !min-h-11 !py-2 !px-5 !text-xs"
                    >
                      <span>{program.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInspectRhythm(program.id)}
                      className="inline-flex items-center gap-1.5 min-h-11 text-xs font-semibold text-emerald hover:text-coral transition-colors cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                      <span>Lihat Jadwal</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Serene Age-Specific Daily Rhythm Explorer */}
      <div ref={rhythmRef} className="rounded-2xl bg-cream/80 border border-hairline p-6 sm:p-10 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-2">
            <span className="editorial-kicker">ALUR RITME HARIAN SPESIFIK USIA</span>
            <h3 className="font-serif text-[25px] sm:text-[30px] font-light text-primary leading-snug">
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

        <div
          key={selectedProgram.id}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 animate-tab-enter"
        >
          {selectedProgram.dailyRhythm.map((step) => (
            <div
              key={`${selectedProgram.id}-${step.time}`}
              className="rounded-xl bg-white border border-hairline p-4 space-y-1.5"
            >
              <span className="block text-[11px] font-semibold tracking-[0.08em] text-coral tabular-nums">
                {step.time} WIB
              </span>
              <h4 className="font-sans text-sm font-semibold text-primary leading-snug pt-0.5">
                {step.label}
              </h4>
              <p className="text-xs leading-relaxed text-secondary">{step.detail}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-hairline">
          <p className="text-xs text-secondary leading-relaxed">
            <strong className="font-semibold text-emerald">Termasuk Setiap Hari:</strong>{' '}
            {selectedProgram.dailyInclusions.join(' · ')}
          </p>

          <button
            type="button"
            onClick={() => openTourSheet(selectedProgram.id, 'weekday-morning')}
            className="btn-coral shrink-0 !min-h-11 !py-2 !px-5 !text-xs"
          >
            Jadwalkan Survey {selectedProgram.tabLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
