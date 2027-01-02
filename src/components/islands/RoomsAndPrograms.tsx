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
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(false);
  const rhythmRef = useRef<HTMLDivElement>(null);

  const selectedProgram = programs.find((p) => p.id === selectedRhythmId) ?? programs[0];

  const handleInspectRhythm = (id: AgeGroupId) => {
    setSelectedRhythmId(id);
    rhythmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleTrackScroll = () => {
    if (rafRef.current) return;
    rafRef.current = true;
    window.requestAnimationFrame(() => {
      rafRef.current = false;
      const track = trackRef.current;
      if (!track) return;
      const children = Array.from(track.children).filter(
        (el): el is HTMLElement => el instanceof HTMLElement
      );
      if (children.length === 0) return;
      const trackCenter = track.scrollLeft + track.clientWidth * 0.5;
      let closest = 0;
      let minDist = Infinity;
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        const center = child.offsetLeft + child.offsetWidth * 0.5;
        const dist = Math.abs(center - trackCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
      setActiveCardIdx(closest);
    });
  };

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[idx];
    if (!(child instanceof HTMLElement)) return;
    const left = child.offsetLeft - (track.clientWidth - child.offsetWidth) * 0.5;
    track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  };

  return (
    <div className="space-y-10 sm:space-y-16">
      {/* Mobile: Edge-to-Edge Swipe Lookbook + Dots | Desktop: 3 Tall Editorial Portraits */}
      <div>
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="relative -mx-6 px-6 sm:mx-0 sm:px-0 flex lg:grid lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-9 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0"
        >
          {programs.map((program) => {
            const img = images[program.imageKey];

            return (
              <article
                key={program.id}
                id={program.id}
                className="scroll-mt-28 shrink-0 w-[84vw] max-w-[360px] lg:w-auto lg:max-w-none snap-center flex flex-col"
              >
                <div className="card-sheen relative aspect-[6/5] sm:aspect-[4/5] w-full overflow-hidden rounded-3xl bg-cream">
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
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1D352A]/68 to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/94 text-emerald px-3.5 py-1.5 text-xs font-medium tabular-nums">
                    {program.ageBadge}
                  </span>
                </div>

                <div className="pt-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium uppercase tracking-[0.13em] text-coral">
                        {program.caregiverRatio}
                      </p>
                      <h3 className="font-serif text-[24px] sm:text-[26px] font-normal leading-snug text-primary">
                        {program.roomTitle}
                      </h3>
                    </div>

                    <p className="text-[15px] leading-[1.75] text-secondary">
                      {program.shortPhilosophy}
                    </p>

                    <ul className="space-y-2.5 pt-3 border-t border-hairline">
                      {program.focusPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.65] text-primary"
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
                  </div>

                  <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openTourSheet(program.id, 'ask-fee-only')}
                      className="btn-emerald !min-h-11 !py-2.5 !px-5 !text-[14px]"
                    >
                      <span>Tanya Biaya</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInspectRhythm(program.id)}
                      className="inline-flex items-center gap-1.5 min-h-11 text-[14px] font-medium text-emerald hover:text-coral transition-colors cursor-pointer"
                    >
                      <Clock className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>Lihat Jadwal</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile Live Dot Indicator */}
        <div className="lg:hidden mt-5 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2" role="group" aria-label="Indikator kelas usia">
            {programs.map((program, idx) => (
              <button
                key={program.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`Tampilkan kelas ${idx + 1}: ${program.roomTitle}`}
                aria-current={idx === activeCardIdx ? 'true' : 'false'}
                className="py-2 px-0.5 cursor-pointer"
              >
                <span
                  className="block carousel-dot"
                  data-active={idx === activeCardIdx ? 'true' : 'false'}
                />
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-muted tabular-nums">
            0{activeCardIdx + 1} / 0{programs.length}
          </span>
        </div>
      </div>

      {/* Serene Age-Specific Daily Rhythm Explorer */}
      <div
        ref={rhythmRef}
        className="rounded-3xl bg-cream/80 border border-hairline p-5 sm:p-9 space-y-5 sm:space-y-7"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-1.5">
            <span className="editorial-kicker">JADWAL HARIAN PER USIA</span>
            <h3 className="font-serif text-[24px] sm:text-[32px] font-normal text-primary leading-snug">
              {selectedProgram.roomTitle}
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
                  className={`min-h-10 sm:min-h-11 px-4 sm:px-5 rounded-full text-[13px] sm:text-[13.5px] font-medium border active:scale-[0.98] transition-all cursor-pointer ${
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5 animate-tab-enter"
        >
          {selectedProgram.dailyRhythm.map((step) => (
            <div
              key={`${selectedProgram.id}-${step.time}`}
              className="rounded-2xl bg-white border border-hairline p-3.5 sm:p-5 space-y-1 sm:space-y-2"
            >
              <span className="block text-xs font-medium tracking-[0.05em] text-coral tabular-nums">
                {step.time} WIB
              </span>
              <h4 className="font-sans text-[14.5px] sm:text-[15px] font-semibold text-primary leading-snug">
                {step.label}
              </h4>
              <p className="text-[13px] sm:text-[13.5px] leading-[1.6] sm:leading-[1.68] text-secondary">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-4 border-t border-hairline">
          <div className="flex flex-wrap gap-2">
            {selectedProgram.dailyInclusions.map((inc) => (
              <span
                key={inc}
                className="rounded-full bg-white border border-emerald/12 px-3.5 py-1.5 text-[13.5px] font-medium text-emerald"
              >
                ✓ {inc}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openTourSheet(selectedProgram.id, 'weekday-morning')}
            className="btn-coral shrink-0 !min-h-12 !py-2.5 !px-6 !text-[14px]"
          >
            Jadwalkan Kunjungan
          </button>
        </div>
      </div>
    </div>
  );
}
