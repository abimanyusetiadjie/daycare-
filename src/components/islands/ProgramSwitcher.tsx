import { useState, type KeyboardEvent } from 'react';
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react';
import type { AgeGroupId, AgeProgram } from '../../data/types';
import { openTourSheet } from '../../stores/uiStore';

export interface ProgramSwitcherProps {
  programs: AgeProgram[];
}

const SHORT_AGE_LABELS: Record<AgeGroupId, string> = {
  bayi: '3–12 Bln',
  toddler: '1–3 Thn',
  preschool: '3–6 Thn',
};

export default function ProgramSwitcher({ programs }: ProgramSwitcherProps) {
  const [activeId, setActiveId] = useState<AgeGroupId>(programs[0]?.id ?? 'bayi');

  const activeIndex = Math.max(
    0,
    programs.findIndex((program) => program.id === activeId)
  );
  const activeProgram = programs[activeIndex] ?? programs[0];

  if (!activeProgram) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % programs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + programs.length) % programs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = programs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextProgram = programs[nextIndex];
    if (nextProgram) {
      setActiveId(nextProgram.id);
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Segmented Switcher: 3 Equal Pills (Crisp Surface Track on Soft Sage Canvas) */}
      <div
        role="tablist"
        aria-label="Pilih kelompok usia program"
        className="grid grid-cols-3 w-full sm:w-auto sm:inline-grid rounded-full bg-surface border border-hairline p-1 gap-1"
      >
        {programs.map((program, index) => {
          const isSelected = program.id === activeProgram.id;
          return (
            <button
              key={program.id}
              id={`program-tab-${program.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="program-tabpanel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(program.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`flex flex-col sm:flex-row items-center justify-center sm:gap-1.5 min-h-11 rounded-full px-2.5 sm:px-5 py-1.5 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-terracotta text-white'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              <span className="text-[13px] sm:text-sm font-semibold leading-tight">
                {program.tabLabel}
              </span>
              <span
                className={`tabular-nums text-[10.5px] sm:text-xs leading-tight ${
                  isSelected ? 'text-white/85' : 'text-muted'
                }`}
              >
                {SHORT_AGE_LABELS[program.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Single Active Program Card (Never stacked vertically) */}
      <div
        id="program-tabpanel"
        role="tabpanel"
        aria-labelledby={`program-tab-${activeProgram.id}`}
        className="bg-surface border border-hairline rounded-2xl p-3.5 sm:p-6 lg:p-7"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-3.5 sm:gap-5 lg:gap-8 lg:items-stretch">
          {/* Left Column: Philosophy & 3 Stimulation Focus Points */}
          <div className="flex flex-col justify-between gap-3 sm:gap-4">
            <div className="space-y-1 sm:space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-serif text-[18px] sm:text-[20px] lg:text-[24px] leading-[1.25] text-primary">
                  Kelas {activeProgram.tabLabel}
                </h3>
                <span className="inline-flex items-center rounded-full bg-subtle border border-hairline px-2.5 sm:px-3 py-0.5 text-xs font-semibold text-secondary tabular-nums">
                  {activeProgram.ageBadge}
                </span>
              </div>
              <p className="text-[13.5px] sm:text-[15px] leading-[1.5] sm:leading-[1.6] text-secondary">
                {activeProgram.shortPhilosophy}
              </p>
            </div>

            <div className="border-t border-hairline pt-2.5 sm:pt-4 space-y-1.5 sm:space-y-2">
              <p className="text-[11px] uppercase tracking-[0.08em] font-semibold text-muted">
                FOKUS STIMULASI &amp; PENDAMPINGAN
              </p>
              <ul className="space-y-1.5 sm:space-y-2">
                {activeProgram.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-[13px] sm:text-[14px] leading-snug sm:leading-relaxed text-primary"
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

            {/* Age-Specific Daily Rhythm Peek (Lovely Sunshine Clarity, Compact Strip) */}
            {activeProgram.dailyRhythmPreview && activeProgram.dailyRhythmPreview.length > 0 && (
              <div className="border-t border-hairline pt-2 sm:pt-3 space-y-1 sm:space-y-1.5">
                <p className="text-[10.5px] uppercase tracking-[0.08em] font-semibold text-muted">
                  ALUR KHUSUS KELAS {activeProgram.tabLabel.toUpperCase()}
                </p>
                <ol className="flex gap-1.5 overflow-x-auto no-scrollbar sm:grid sm:grid-cols-4 sm:overflow-visible">
                  {activeProgram.dailyRhythmPreview.map((step) => (
                    <li
                      key={`${activeProgram.id}-${step.time}`}
                      className="shrink-0 sm:shrink flex items-center gap-1.5 sm:block rounded-lg bg-paper border border-hairline px-2.5 py-1 sm:py-1.5"
                    >
                      <span className="tabular-nums text-[10.5px] font-semibold text-sage block">
                        {step.time}
                      </span>
                      <span className="text-[11px] sm:text-[11.5px] font-medium text-primary leading-tight sm:mt-0.5 block">
                        {step.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Right Column: Caregiver Ratio, Schedule Options & Contextual CTA */}
          <div className="flex flex-col justify-between gap-3 sm:gap-4 rounded-xl bg-paper border border-hairline p-3 sm:p-5">
            <div className="space-y-2.5 sm:space-y-4">
              {/* Caregiver Ratio Badge */}
              <div className="flex items-center gap-3 rounded-xl bg-sage-soft px-3.5 py-2.5 sm:py-3 text-sage">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-sage border border-sage/15">
                  <Users className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] uppercase tracking-[0.08em] font-semibold text-sage/80">
                    RASIO PENGASUH
                  </p>
                  <p className="text-[15px] sm:text-base font-bold text-sage tabular-nums">
                    {activeProgram.caregiverRatio}
                  </p>
                </div>
              </div>

              {/* Schedule Options */}
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] font-semibold text-muted">
                  <Clock className="h-3.5 w-3.5 text-sage" strokeWidth={1.5} aria-hidden="true" />
                  <span>OPSI JAM PENITIPAN</span>
                </p>
                <div className="flex flex-wrap gap-1 sm:gap-1.5">
                  {activeProgram.scheduleOptions.map((option) => (
                    <span
                      key={option}
                      className="inline-flex items-center rounded-full bg-surface border border-hairline px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11.5px] sm:text-xs font-medium text-primary tabular-nums"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>
              {/* Daily Inclusions (Sentia Fee Clarity x Lovely Sunshine Practical Essentials) */}
              {activeProgram.dailyInclusions && activeProgram.dailyInclusions.length > 0 && (
                <div className="border-t border-hairline pt-2 space-y-1">
                  <p className="text-[10.5px] uppercase tracking-[0.08em] font-semibold text-muted">
                    SUDAH TERMASUK SETIAP HARI
                  </p>
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
                    {activeProgram.dailyInclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-center gap-1.5 text-[11.5px] font-medium text-sage"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-sage shrink-0" aria-hidden="true" />
                        <span className="truncate">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Contextual CTA -> Preselects activeProgram.id in TourBookingSheet */}
            <button
              type="button"
              onClick={() => openTourSheet(activeProgram.id)}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-terracotta hover:bg-terracotta-hover active:bg-terracotta-hover text-white text-sm sm:text-[15px] font-semibold transition-colors cursor-pointer"
            >
              <span>{activeProgram.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
