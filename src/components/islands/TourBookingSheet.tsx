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
          className="sentia-btn-gold w-full"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
          <span>Lanjut ke WhatsApp Admin</span>
        </a>
      }
    >
      <div className="space-y-6">
        <p className="text-sm leading-relaxed text-secondary">
          Pilih kelompok usia si kecil dan rencana kunjungan Anda — kami siapkan draf pesan otomatis agar admin segera merespons.
        </p>

        {/* Step 1: Age Group */}
        <fieldset className="space-y-2.5">
          <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">
            1. Usia Buah Hati
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {ageOptions.map((program) => {
              const active = program.id === selectedAge;
              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedAge(program.id)}
                  className={`min-h-12 px-2.5 py-2 border text-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-cream/60 text-primary border-hairline hover:border-emerald/50'
                  }`}
                >
                  <span className="block text-xs font-semibold">
                    {program.tabLabel.replace('Kelas ', '')}
                  </span>
                  <span className={`block text-[10.5px] tabular-nums mt-0.5 ${active ? 'text-blush' : 'text-muted'}`}>
                    {program.ageBadge}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Visit Time / Fee */}
        <fieldset className="space-y-2.5">
          <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">
            2. Waktu Kunjungan / Kebutuhan
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {bookingOptions.map((option) => {
              const active = option.id === selectedVisitSlot;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedVisitSlot(option.id)}
                  className={`min-h-11 px-3 py-2 border text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-cream/60 text-primary border-hairline hover:border-emerald/50'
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
            <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald">
              3. Pilihan Unit Graha Raya
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {unitOptions.map((unit) => {
                const active = unit.id === selectedUnitId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`min-h-12 px-3 py-2 border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald text-white border-emerald'
                        : 'bg-cream/60 text-primary border-hairline hover:border-emerald/50'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{unit.label}</span>
                    <span className={`block text-[10.5px] tabular-nums mt-0.5 ${active ? 'text-blush' : 'text-muted'}`}>
                      {unit.shortArea}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Message Preview */}
        <div className="bg-emerald-soft/75 border border-emerald/15 p-4 space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald">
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
