import { useState, type SyntheticEvent } from 'react';
import type {
  AgeGroupId,
  AgeOptionSlim,
  DaycareUnitOption,
  TourBookingOption,
  VisitSlotId,
} from '../../data/types';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import WhatsAppIcon from '../ui/WhatsAppIcon';

export interface InlineConsultationFormProps {
  brandName: string;
  whatsappNumber: string;
  ageOptions: AgeOptionSlim[];
  bookingOptions: TourBookingOption[];
  unitOptions: DaycareUnitOption[];
}

export default function InlineConsultationForm({
  brandName,
  whatsappNumber,
  ageOptions,
  bookingOptions,
  unitOptions,
}: InlineConsultationFormProps) {
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>('toddler');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(unitOptions[0]?.id ?? 'dahlia-loka');
  const [selectedVisitSlot, setSelectedVisitSlot] = useState<VisitSlotId>('weekday-morning');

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

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="editorial-panel p-5 sm:p-7 lg:p-8 space-y-4 sm:space-y-5"
      aria-label="Formulir cepat kunjungan dan tanya biaya WhatsApp"
    >
      <div className="space-y-1.5">
        <span className="editorial-kicker">KUNJUNGAN &amp; INFO BIAYA · TANPA KETIK</span>
        <h3 className="font-serif text-[22px] sm:text-[28px] font-normal text-primary leading-snug">
          Jadwalkan Kunjungan atau Tanya Biaya
        </h3>
      </div>

      {/* Tap 1: Age Group (Crisp 1-Line Labels & Zero Right-Edge Clipping on 375px Mobile) */}
      <fieldset className="space-y-2">
        <legend className="text-[13px] sm:text-[14px] font-medium text-primary">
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
                className={`min-h-[48px] px-1.5 sm:px-3 py-2 rounded-2xl border text-center leading-tight active:scale-[0.98] transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald text-white border-emerald'
                    : 'bg-paper text-primary border-hairline hover:border-emerald/50'
                }`}
              >
                <span className="block text-[12.5px] sm:text-[14px] font-medium whitespace-nowrap">
                  {program.tabLabel.replace('Kelas ', '')}
                </span>
                <span
                  className={`block text-[10.5px] sm:text-[11.5px] tabular-nums mt-0.5 whitespace-nowrap ${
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

      {/* Tap 2: Need / Slot */}
      <fieldset className="space-y-2">
        <legend className="text-[13px] sm:text-[14px] font-medium text-primary">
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
                className={`min-h-[44px] px-2.5 sm:px-4 py-2 rounded-2xl border text-[12.5px] sm:text-[14px] font-medium leading-tight active:scale-[0.98] transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald text-white border-emerald'
                    : 'bg-paper text-primary border-hairline hover:border-emerald/50'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Tap 3: Unit */}
      {selectedVisitSlot !== 'ask-fee-only' && unitOptions.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="text-[13px] sm:text-[14px] font-medium text-primary">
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
                  className={`min-h-[48px] px-3 sm:px-4 py-2 rounded-2xl border text-left leading-tight active:scale-[0.98] transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-paper text-primary border-hairline hover:border-emerald/50'
                  }`}
                >
                  <span className="block text-[12.5px] sm:text-[14px] font-medium">
                    {unit.label}
                  </span>
                  <span
                    className={`block text-[10.5px] sm:text-[11.5px] leading-snug tabular-nums mt-0.5 ${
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

      <button type="submit" className="btn-coral w-full !text-[14px] sm:!text-[15px]">
        <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
        <span>Lanjut ke WhatsApp Admin</span>
      </button>
    </form>
  );
}
