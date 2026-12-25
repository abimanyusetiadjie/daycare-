import { useEffect, useMemo, useState } from 'react';
import { useStore } from '@nanostores/react';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import type {
  AgeGroupId,
  AgeProgram,
  DaycareUnitOption,
  TourBookingOption,
  VisitSlotId,
} from '../../data/types';
import { closeTourSheet, tourSheetStore } from '../../stores/uiStore';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import ResponsiveSheet from '../ui/ResponsiveSheet';

export interface TourBookingSheetProps {
  brandName: string;
  whatsappNumber: string;
  programs: AgeProgram[];
  visitOptions: TourBookingOption[];
  unitOptions?: DaycareUnitOption[];
}

const AGE_PILL_OPTIONS: ReadonlyArray<{ id: AgeGroupId; shortRange: string; fallbackLabel: string }> =
  [
    { id: 'bayi', shortRange: '3–12 Bln', fallbackLabel: 'Bayi' },
    { id: 'toddler', shortRange: '1–3 Thn', fallbackLabel: 'Toddler' },
    { id: 'preschool', shortRange: '3–6 Thn', fallbackLabel: 'Preschool' },
  ];

export default function TourBookingSheet({
  brandName,
  whatsappNumber,
  programs,
  visitOptions,
  unitOptions = [],
}: TourBookingSheetProps) {
  const tourState = useStore(tourSheetStore);
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>(tourState.preselectedAge);
  const [selectedVisitId, setSelectedVisitId] = useState<VisitSlotId>(
    visitOptions[0]?.id ?? 'weekday-morning'
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(unitOptions[0]?.id ?? '');

  useEffect(() => {
    setSelectedAge(tourState.preselectedAge);
  }, [tourState.preselectedAge, tourState.isOpen]);

  const selectedProgram = useMemo(
    () => programs.find((program) => program.id === selectedAge),
    [programs, selectedAge]
  );

  const selectedVisitOption = useMemo(
    () => visitOptions.find((option) => option.id === selectedVisitId) ?? visitOptions[0],
    [visitOptions, selectedVisitId]
  );

  const selectedUnit = useMemo(
    () => unitOptions.find((unit) => unit.id === selectedUnitId),
    [unitOptions, selectedUnitId]
  );

  const ageLabel = selectedProgram
    ? `${selectedProgram.tabLabel} (${selectedProgram.ageBadge})`
    : selectedAge;

  const resolvedVisitPhrase = useMemo(() => {
    const base = selectedVisitOption?.messagePhrase ?? '';
    if (!base) return '';
    return selectedUnit ? `${base} ${selectedUnit.messageSuffix}` : base;
  }, [selectedVisitOption, selectedUnit]);

  const previewMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        brandName,
        ageLabel,
        visitSlotId: selectedVisitOption?.id ?? 'weekday-morning',
        visitPhrase: resolvedVisitPhrase,
      }),
    [brandName, ageLabel, selectedVisitOption, resolvedVisitPhrase]
  );

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        whatsappNumber,
        brandName,
        ageLabel,
        visitSlotId: selectedVisitOption?.id ?? 'weekday-morning',
        visitPhrase: resolvedVisitPhrase,
      }),
    [whatsappNumber, brandName, ageLabel, selectedVisitOption, resolvedVisitPhrase]
  );

  return (
    <ResponsiveSheet
      isOpen={tourState.isOpen}
      onClose={closeTourSheet}
      eyebrow="2 KETUKAN KE WHATSAPP"
      title="Jadwalkan Kunjungan"
      footer={
        <div className="space-y-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-terracotta hover:bg-terracotta-hover active:bg-terracotta-hover text-white text-[15px] font-semibold transition-colors"
          >
            <MessageCircle className="h-4.5 w-4.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Lanjut ke WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <p className="text-center text-[11.5px] text-muted">
            Pesan otomatis terisi rapi — Anda tetap bisa mengeditnya sebelum mengirim.
          </p>
        </div>
      }
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-secondary">
          Kunjungan langsung memberi gambaran paling tenang tentang kenyamanan si kecil — tanpa komitmen awal. Pilih usia anak dan rencana kunjungan Anda.
        </p>

        {/* Step 1: Child Age Selection */}
        <fieldset className="space-y-2">
          <legend className="text-xs uppercase tracking-[0.08em] font-semibold text-primary">
            1. Usia Anak Saat Ini
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {AGE_PILL_OPTIONS.map((pill) => {
              const matchedProgram = programs.find((p) => p.id === pill.id);
              const isSelected = selectedAge === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedAge(pill.id)}
                  className={`flex flex-col items-center justify-center min-h-[52px] rounded-xl px-2 py-2 border text-center transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-terracotta/10 border-terracotta text-primary'
                      : 'bg-subtle border-hairline text-secondary hover:text-primary'
                  }`}
                >
                  <span className="tabular-nums text-[13px] font-semibold leading-tight text-primary">
                    {pill.shortRange}
                  </span>
                  <span
                    className={`text-[11px] leading-tight mt-0.5 ${
                      isSelected ? 'text-terracotta font-semibold' : 'text-muted'
                    }`}
                  >
                    {matchedProgram?.tabLabel ?? pill.fallbackLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Preferred Visit Slot */}
        <fieldset className="space-y-2">
          <legend className="text-xs uppercase tracking-[0.08em] font-semibold text-primary">
            2. Rencana Kunjungan
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {visitOptions.map((option) => {
              const isSelected = selectedVisitId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedVisitId(option.id)}
                  className={`inline-flex items-center justify-center min-h-11 rounded-xl px-3 py-2.5 border text-[13px] text-center transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-terracotta/10 border-terracotta text-primary font-semibold'
                      : 'bg-subtle border-hairline text-secondary hover:text-primary font-medium'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Optional Unit Selector (shown for physical visits) */}
        {unitOptions.length > 0 && selectedVisitId !== 'ask-fee-only' && (
          <fieldset className="space-y-2">
            <legend className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.08em] font-semibold text-primary">
              <MapPin className="h-3.5 w-3.5 text-sage" strokeWidth={1.5} aria-hidden="true" />
              <span>Pilihan Unit Graha Raya</span>
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {unitOptions.map((unit) => {
                const isSelected = selectedUnitId === unit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`flex flex-col items-center justify-center min-h-11 rounded-xl px-2.5 py-2 border text-center transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sage-soft border-sage text-sage'
                        : 'bg-subtle border-hairline text-secondary hover:text-primary'
                    }`}
                  >
                    <span className="text-[12.5px] font-semibold leading-tight text-primary">
                      {unit.label}
                    </span>
                    <span className="tabular-nums text-[10.5px] text-muted mt-0.5">
                      {unit.shortArea}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Concise Pre-filled Message Preview */}
        <div className="rounded-xl bg-subtle border border-hairline p-3.5 space-y-1.5">
          <p className="text-[10.5px] uppercase tracking-[0.08em] font-semibold text-sage">
            PRATINJAU PESAN WHATSAPP
          </p>
          <p className="text-[13px] leading-relaxed text-primary tabular-nums">
            &ldquo;{previewMessage}&rdquo;
          </p>
        </div>
      </div>
    </ResponsiveSheet>
  );
}
