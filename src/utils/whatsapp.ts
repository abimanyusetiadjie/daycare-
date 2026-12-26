import type { VisitSlotId } from '../data/types';

export interface WhatsappMessageParams {
  brandName: string;
  ageLabel: string;
  visitSlotId: VisitSlotId;
  visitPhrase?: string;
  parentName?: string;
  customNote?: string;
}

export interface WhatsappUrlParams extends WhatsappMessageParams {
  whatsappNumber: string;
}

const FALLBACK_VISIT_PHRASES: Record<Exclude<VisitSlotId, 'ask-fee-only'>, string> = {
  'weekday-morning': 'hari kerja pagi',
  'weekday-afternoon': 'hari kerja sore',
  saturday: 'hari Sabtu',
};

export function normalizeWhatsappNumber(rawNumber: string): string {
  const digitsOnly = rawNumber.replace(/\D/g, '');
  if (digitsOnly.startsWith('0')) {
    return `62${digitsOnly.slice(1)}`;
  }
  return digitsOnly;
}

export function buildWhatsappMessage({
  brandName,
  ageLabel,
  visitSlotId,
  visitPhrase,
  parentName,
  customNote,
}: WhatsappMessageParams): string {
  const safeBrandName = brandName.trim();
  const safeAgeLabel = ageLabel.trim();
  const cleanName = parentName?.trim();
  const cleanNote = customNote?.trim();

  const intro = cleanName
    ? `Halo Admin ${safeBrandName}, saya ${cleanName}.`
    : `Halo Admin ${safeBrandName},`;

  let body: string;

  if (visitSlotId === 'ask-fee-only') {
    body = `${intro} Saya tertarik dengan program ${safeAgeLabel}. Boleh dibantu info brosur, rincian biaya, kuota yang tersedia, dan prosedur kunjungan lokasinya?`;
  } else {
    const trimmedPhrase = visitPhrase?.trim();
    const resolvedVisitPhrase =
      trimmedPhrase && trimmedPhrase.length > 0
        ? trimmedPhrase
        : FALLBACK_VISIT_PHRASES[visitSlotId];

    body = `${intro} Saya ingin menjadwalkan kunjungan untuk melihat langsung suasana daycare. Anak saya usia ${safeAgeLabel}, rencananya ingin berkunjung pada ${resolvedVisitPhrase}. Mohon info ketersediaan jadwal dan rincian biayanya.`;
  }

  if (cleanNote) {
    return `${body} Catatan tambahan: ${cleanNote}. Terima kasih.`;
  }

  return `${body} Terima kasih.`;
}

export function buildWhatsappUrl(params: WhatsappUrlParams): string {
  const normalizedNumber = normalizeWhatsappNumber(params.whatsappNumber);
  const message = buildWhatsappMessage(params);
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${normalizedNumber}?text=${encodedMessage}`;
}

export const buildWhatsAppMessage = buildWhatsappMessage;
export const buildWhatsAppUrl = buildWhatsappUrl;
