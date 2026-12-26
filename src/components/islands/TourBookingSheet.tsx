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
      eyebrow="KUNJUNGAN & INFO BIAYA · GRAHA RAYA"
      title="Jadwalkan Kunjungan atau Tanya Brosur"
      footer={
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-coral w-full"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>Lanjut ke WhatsApp Admin</span>
        </a>
      }
    >
      <div className="space-y-6">
        <p className="text-sm leading-relaxed text-secondary">
          Pilih usia ananda dan rencana kunjungan Anda — kami siapkan draf pesan otomatis agar admin segera membantu.
        </p>

        {/* Step 1: Age Group */}
        <fieldset className="space-y-2.5">
          <legend className="text-xs font-bold text-emerald">1. Usia Ananda</legend>
          <div className="grid grid-cols-3 gap-2">
            {ageOptions.map((program) => {
              const active = program.id === selectedAge;
              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedAge(program.id)}
                  className={`min-h-12 px-2.5 py-2 rounded-2xl border text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald shadow-sm'
                      : 'bg-paper text-primary border-hairline hover:border-emerald/45'
                  }`}
                >
                  <span className="block text-xs font-bold">
                    {program.tabLabel.replace('Kelas ', '')}
                  </span>
                  <span className={`block text-[10.5px] tabular-nums mt-0.5 ${active ? 'text-mint' : 'text-muted'}`}>
                    {program.ageBadge}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Visit Time / Fee */}
        <fieldset className="space-y-2.5">
          <legend className="text-xs font-bold text-emerald">2. Waktu Kunjungan / Kebutuhan</legend>
          <div className="grid grid-cols-2 gap-2">
            {bookingOptions.map((option) => {
              const active = option.id === selectedVisitSlot;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedVisitSlot(option.id)}
                  className={`min-h-11 px-3 py-2 rounded-2xl border text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald shadow-sm'
                      : 'bg-paper text-primary border-hairline hover:border-emerald/45'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 3: Graha Raya Unit Selection */}
        {selectedVisitSlot !== 'ask-fee-only' && unitOptions.length > 0 && (
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-bold text-emerald">3. Pilihan Unit Graha Raya</legend>
            <div className="grid grid-cols-2 gap-2">
              {unitOptions.map((unit) => {
                const active = unit.id === selectedUnitId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`min-h-12 px-3.5 py-2 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald text-white border-emerald shadow-sm'
                        : 'bg-paper text-primary border-hairline hover:border-emerald/45'
                    }`}
                  >
                    <span className="block text-xs font-bold">{unit.label}</span>
                    <span className={`block text-[10.5px] tabular-nums mt-0.5 ${active ? 'text-mint' : 'text-muted'}`}>
                      {unit.shortArea}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Message Preview */}
        <div className="rounded-2xl bg-mint-soft border border-emerald/12 p-4 space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald">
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
