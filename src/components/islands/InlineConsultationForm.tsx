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
      className="editorial-panel p-7 sm:p-10 space-y-7"
      aria-label="Formulir cepat kunjungan dan tanya biaya WhatsApp"
    >
      <div className="space-y-2.5">
        <span className="editorial-kicker">KUNJUNGAN &amp; INFO BIAYA · TANPA KETIK</span>
        <h3 className="font-serif text-[26px] sm:text-[30px] font-normal text-primary leading-snug">
          Jadwalkan Kunjungan atau Tanya Biaya
        </h3>
      </div>

      {/* Tap 1: Age Group */}
      <fieldset className="space-y-3">
        <legend className="text-[14px] font-medium text-primary">1. Usia Ananda</legend>
        <div className="grid grid-cols-3 gap-3">
          {ageOptions.map((program) => {
            const active = program.id === selectedAge;
            return (
              <button
                key={program.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedAge(program.id)}
                className={`min-h-[56px] px-2.5 py-2.5 rounded-2xl border text-center active:scale-[0.98] transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald text-white border-emerald'
                    : 'bg-paper text-primary border-hairline hover:border-emerald/50'
                }`}
              >
                <span className="block text-[14px] font-medium">
                  {program.tabLabel.replace('Kelas ', '')}
                </span>
                <span className={`block text-[11.5px] tabular-nums mt-0.5 ${active ? 'text-white/85' : 'text-muted'}`}>
                  {program.ageBadge}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Tap 2: Need / Slot */}
      <fieldset className="space-y-3">
        <legend className="text-[14px] font-medium text-primary">2. Kebutuhan</legend>
        <div className="grid grid-cols-2 gap-3">
          {bookingOptions.map((option) => {
            const active = option.id === selectedVisitSlot;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedVisitSlot(option.id)}
                className={`min-h-[50px] px-4 py-2.5 rounded-2xl border text-[14px] font-medium active:scale-[0.98] transition-all cursor-pointer ${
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
        <fieldset className="space-y-3">
          <legend className="text-[14px] font-medium text-primary">3. Unit Graha Raya</legend>
          <div className="grid grid-cols-2 gap-3">
            {unitOptions.map((unit) => {
              const active = unit.id === selectedUnitId;
              return (
                <button
                  key={unit.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedUnitId(unit.id)}
                  className={`min-h-[56px] px-4 py-2.5 rounded-2xl border text-left active:scale-[0.98] transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-paper text-primary border-hairline hover:border-emerald/50'
                  }`}
                >
                  <span className="block text-[14px] font-medium">{unit.label}</span>
                  <span className={`block text-[11.5px] tabular-nums mt-0.5 ${active ? 'text-white/85' : 'text-muted'}`}>
                    {unit.shortArea}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <button type="submit" className="btn-coral w-full">
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>Lanjut ke WhatsApp Admin</span>
      </button>
    </form>
  );
}
