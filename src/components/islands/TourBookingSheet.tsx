import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import type {
  AgeGroupId,
  AgeOptionSlim,
  DaycareUnitOption,
  TourBookingOption,
  VisitSlotId,
} from '../../data/types';
import { closeTourSheet, tourSheetStore } from '../../stores/uiStore';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import ResponsiveSheet from '../ui/ResponsiveSheet';
import WhatsAppIcon from '../ui/WhatsAppIcon';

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
      eyebrow="KUNJUNGAN & INFO BIAYA · TANPA KETIK"
      title="Jadwalkan Kunjungan atau Tanya Biaya"
      footer={
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-coral w-full"
        >
          <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
          <span>Lanjut ke WhatsApp Admin</span>
        </a>
      }
    >
      <div className="space-y-5">
        <fieldset className="space-y-2.5">
          <legend className="text-[13.5px] sm:text-[14px] font-medium text-primary">
            1. Usia Ananda
          </legend>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {ageOptions.map((program) => {
              const active = program.id === selectedAge;
              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedAge(program.id)}
                  className={`min-h-[54px] px-1.5 sm:px-3 py-2.5 rounded-2xl border text-center leading-tight active:scale-[0.98] transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald shadow-xs'
                      : 'bg-white text-primary border-hairline hover:border-emerald/50'
                  }`}
                >
                  <span className="block text-[12.5px] sm:text-[14px] font-medium whitespace-nowrap">
                    {program.tabLabel.replace('Kelas ', '')}
                  </span>
                  <span
                    className={`block text-[10.5px] sm:text-[11.5px] tabular-nums mt-1 whitespace-nowrap ${
                      active ? 'text-white/85' : 'text-muted'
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
          <legend className="text-[13.5px] sm:text-[14px] font-medium text-primary">
            2. Kebutuhan
          </legend>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {bookingOptions.map((option) => {
              const active = option.id === selectedVisitSlot;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedVisitSlot(option.id)}
                  className={`min-h-[46px] px-2.5 sm:px-3.5 py-2.5 rounded-2xl border text-[12.5px] sm:text-[14px] font-medium leading-tight active:scale-[0.98] transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald shadow-xs'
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
            <legend className="text-[13.5px] sm:text-[14px] font-medium text-primary">
              3. Unit Graha Raya
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {unitOptions.map((unit) => {
                const active = unit.id === selectedUnitId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`min-h-[56px] px-3 sm:px-4 py-2.5 rounded-2xl border text-left leading-tight active:scale-[0.98] transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald text-white border-emerald shadow-xs'
                        : 'bg-white text-primary border-hairline hover:border-emerald/50'
                    }`}
                  >
                    <span className="block text-[12.5px] sm:text-[14px] font-medium">
                      {unit.label}
                    </span>
                    <span
                      className={`block text-[10.5px] sm:text-[11.5px] leading-snug tabular-nums mt-1 ${
                        active ? 'text-white/85' : 'text-muted'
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

        <p className="text-[13px] text-muted leading-relaxed pt-1">
          Pesan otomatis tersusun rapi — Anda tinggal kirim di WhatsApp admin kami.
        </p>
      </div>
    </ResponsiveSheet>
  );
}
