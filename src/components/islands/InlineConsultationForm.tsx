import { useState, type SyntheticEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import type {
  AgeGroupId,
  AgeOptionSlim,
  DaycareUnitOption,
  TourBookingOption,
  VisitSlotId,
} from '../../data/types';
import { buildWhatsappMessage, buildWhatsappUrl } from '../../utils/whatsapp';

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
  const [parentName, setParentName] = useState('');
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>('toddler');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(unitOptions[0]?.id ?? 'dahlia-loka');
  const [selectedVisitSlot, setSelectedVisitSlot] = useState<VisitSlotId>('weekday-morning');
  const [customNote, setCustomNote] = useState('');

  const activeProgram = ageOptions.find((p) => p.id === selectedAge) ?? ageOptions[0];
  const activeOption =
    bookingOptions.find((o) => o.id === selectedVisitSlot) ?? bookingOptions[0];
  const activeUnit = unitOptions.find((u) => u.id === selectedUnitId) ?? unitOptions[0];

  const ageLabel = `${activeProgram.tabLabel} (${activeProgram.ageBadge})`;
  const resolvedVisitPhrase =
    selectedVisitSlot === 'ask-fee-only'
      ? ''
      : [activeOption?.messagePhrase, activeUnit?.messageSuffix].filter(Boolean).join(' ');

  const messageParams = {
    brandName,
    ageLabel,
    visitSlotId: selectedVisitSlot,
    visitPhrase: resolvedVisitPhrase,
    parentName,
    customNote,
  };

  const previewText = buildWhatsappMessage(messageParams);
  const whatsappUrl = buildWhatsappUrl({
    whatsappNumber,
    ...messageParams,
  });

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-hairline p-6 sm:p-8 space-y-5"
      aria-label="Formulir jadwal kunjungan dan konsultasi WhatsApp"
    >
      <div className="space-y-1.5">
        <h3 className="sentia-section-heading text-lg sm:text-[21px]">
          JADWALKAN KUNJUNGAN ATAU TANYA KAMI!
        </h3>
        <p className="text-sm text-secondary leading-relaxed">
          Pilih usia anak dan waktu kunjungan yang nyaman — pesan akan langsung tersusun rapi di WhatsApp admin kami.
        </p>
      </div>

      {/* Parent Name */}
      <div className="space-y-1.5">
        <label htmlFor="consult-parent-name" className="block text-xs font-semibold uppercase tracking-[0.1em] text-emerald">
          Nama Ayah / Bunda <span className="font-normal text-muted normal-case">(opsional)</span>
        </label>
        <input
          id="consult-parent-name"
          type="text"
          value={parentName}
          onChange={(e) => setParentName(e.target.value)}
          placeholder="Misal: Bunda Nadia / Ayah Dimas"
          className="w-full min-h-11 px-3.5 py-2.5 bg-cream/60 border border-hairline text-sm text-primary placeholder:text-muted focus:border-emerald focus:bg-white focus:outline-none transition-colors"
        />
      </div>

      {/* Age Group Pills */}
      <fieldset className="space-y-2">
        <legend className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald">
          Usia Buah Hati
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
                className={`min-h-11 px-2 py-2 border text-center transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald text-white border-emerald'
                    : 'bg-cream/60 text-primary border-hairline hover:border-emerald/50'
                }`}
              >
                <span className="block text-xs font-semibold">{program.tabLabel.replace('Kelas ', '')}</span>
                <span className={`block text-[10.5px] tabular-nums ${active ? 'text-blush' : 'text-muted'}`}>
                  {program.ageBadge}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Visit Slot Options */}
      <fieldset className="space-y-2">
        <legend className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald">
          Rencana Kunjungan / Kebutuhan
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

      {/* Graha Raya Unit Selector (Hidden when asking fee only) */}
      {selectedVisitSlot !== 'ask-fee-only' && unitOptions.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald">
            Pilihan Unit Graha Raya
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
                  className={`min-h-11 px-3 py-2 border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald text-white border-emerald'
                      : 'bg-cream/60 text-primary border-hairline hover:border-emerald/50'
                  }`}
                >
                  <span className="block text-xs font-semibold">{unit.label}</span>
                  <span className={`block text-[10.5px] tabular-nums ${active ? 'text-blush' : 'text-muted'}`}>
                    {unit.shortArea}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Optional Note */}
      <div className="space-y-1.5">
        <label htmlFor="consult-note" className="block text-xs font-semibold uppercase tracking-[0.1em] text-emerald">
          Pesan / Pertanyaan Tambahan <span className="font-normal text-muted normal-case">(opsional)</span>
        </label>
        <textarea
          id="consult-note"
          rows={2}
          value={customNote}
          onChange={(e) => setCustomNote(e.target.value)}
          placeholder="Misal: Rencana mulai bulan depan, ingin tanya prosedur ASIP atau paket harian..."
          className="w-full px-3.5 py-2.5 bg-cream/60 border border-hairline text-sm text-primary placeholder:text-muted focus:border-emerald focus:bg-white focus:outline-none transition-colors resize-none"
        />
      </div>

      {/* Live Preview */}
      <div className="bg-emerald-soft/75 border border-emerald/15 p-3.5 space-y-1">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-emerald">
          Pratinjau Pesan WhatsApp
        </p>
        <p className="text-xs leading-relaxed text-secondary tabular-nums">{previewText}</p>
      </div>

      <button type="submit" className="sentia-btn-gold w-full">
        <MessageCircle className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
        <span>Kirim Pesan via WhatsApp</span>
      </button>
    </form>
  );
}
