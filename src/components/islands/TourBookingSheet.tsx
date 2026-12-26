import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { MessageCircle } from 'lucide-react';
import type {
  AgeGroupId,
  AgeOptionSlim,
  DaycareUnitOption,
  TourBookingOption,
  VisitSlotId,
} from '../../data/types';
import { closeTourSheet, tourSheetStore } from '../../stores/uiStore';
import { buildWhatsappMessage, buildWhatsappUrl } from '../../utils/whatsapp';
import ResponsiveSheet from '../ui/ResponsiveSheet';

export interface TourBookingSheetProps {
  brandName: string;
  whatsappNumber: string;
  ageOptions: AgeOptionSlim[];
  bookingOptions: TourBookingOption[];
  unitOptions: DaycareUnitOption[];
}

export default function TourBookingSheet({
  brandName,
  whatsappNumber,
  ageOptions,
  bookingOptions,
  unitOptions,
}: TourBookingSheetProps) {
  const { isOpen, preselectedAge, preselectedVisitSlot } = useStore(tourSheetStore);
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>(preselectedAge);
  const [selectedVisitSlot, setSelectedVisitSlot] = useState<VisitSlotId>(preselectedVisitSlot);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(unitOptions[0]?.id ?? 'dahlia-loka');

  useEffect(() => {
    if (isOpen) {
      setSelectedAge(preselectedAge);
      setSelectedVisitSlot(preselectedVisitSlot);
    }
  }, [isOpen, preselectedAge, preselectedVisitSlot]);

  const activeProgram = ageOptions.find((p) => p.id === selectedAge) ?? ageOptions[0];
  const activeOption =
    bookingOptions.find((o) => o.id === selectedVisitSlot) ?? bookingOptions[0];
  const activeUnit = unitOptions.find((u) => u.id === selectedUnitId) ?? unitOptions[0];

  const ageLabel = `${activeProgram.tabLabel} (${activeProgram.ageBadge})`;
  const resolvedVisitPhrase =
    selectedVisitSlot === 'ask-fee-only'
      ? ''
      : [activeOption?.messagePhrase, activeUnit?.messageSuffix].filter(Boolean).join(' ');

  const previewMessage = buildWhatsappMessage({
    brandName,
    ageLabel,
    visitSlotId: selectedVisitSlot,
    visitPhrase: resolvedVisitPhrase,
  });

  const whatsappUrl = buildWhatsappUrl({
    whatsappNumber,
    brandName,
    ageLabel,
    visitSlotId: selectedVisitSlot,
    visitPhrase: resolvedVisitPhrase,
  });

  return (
    <ResponsiveSheet
      isOpen={isOpen}
      onClose={closeTourSheet}
      eyebrow="BOOK A VISIT · GRAHA RAYA"
      title="Jadwalkan Kunjungan atau Tanya Brosur"
      footer={
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-coral w-full"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Lanjut ke WhatsApp Admin</span>
        </a>
      }
    >
      <div className="space-y-6">
        <p className="text-sm leading-relaxed text-secondary">
          Pilih usia ananda &amp; rencana kunjungan — kami siapkan draf pesan otomatis agar admin segera membantu.
        </p>

        <fieldset className="space-y-2.5">
          <legend className="text-xs font-semibold text-primary">1. Usia Ananda</legend>
          <div className="grid grid-cols-3 gap-2">
            {ageOptions.map((program) => {
              const active = program.id === selectedAge;
              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedAge(program.id)}
                  className={`min-h-12 px-2.5 py-2 rounded-xl border text-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-white text-primary border-hairline hover:border-emerald/50'
                  }`}
                >
                  <span className="block text-xs font-semibold">
                    {program.tabLabel.replace('Kelas ', '')}
                  </span>
                  <span
                    className={`block text-[10.5px] tabular-nums mt-0.5 ${
                      active ? 'text-white/75' : 'text-muted'
                    }`}
                  >
                    {program.ageBadge}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-2.5">
          <legend className="text-xs font-semibold text-primary">2. Waktu Kunjungan / Kebutuhan</legend>
          <div className="grid grid-cols-2 gap-2">
            {bookingOptions.map((option) => {
              const active = option.id === selectedVisitSlot;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedVisitSlot(option.id)}
                  className={`min-h-11 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-white text-primary border-hairline hover:border-emerald/50'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {selectedVisitSlot !== 'ask-fee-only' && unitOptions.length > 0 && (
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-semibold text-primary">3. Pilihan Unit Graha Raya</legend>
            <div className="grid grid-cols-2 gap-2">
              {unitOptions.map((unit) => {
                const active = unit.id === selectedUnitId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`min-h-12 px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald text-white border-emerald'
                        : 'bg-white text-primary border-hairline hover:border-emerald/50'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{unit.label}</span>
                    <span
                      className={`block text-[10.5px] tabular-nums mt-0.5 ${
                        active ? 'text-white/75' : 'text-muted'
                      }`}
                    >
                      {unit.shortArea}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        <div className="rounded-xl bg-cream/85 border border-hairline p-4 space-y-1.5">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald">
            Pratinjau Pesan WhatsApp
          </p>
          <p className="text-[13px] leading-relaxed text-secondary tabular-nums">
            {previewMessage}
          </p>
        </div>
      </div>
    </ResponsiveSheet>
  );
}
