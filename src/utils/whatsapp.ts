import type { VisitSlotId } from '../data/types';

export interface WhatsappMessageParams {
  brandName: string;
  ageLabel: string;
  visitSlotId: VisitSlotId;
  visitPhrase?: string;
}

export interface WhatsappUrlParams extends WhatsappMessageParams {
  whatsappNumber: string;
}

const FALLBACK_VISIT_PHRASES: Record<Exclude<VisitSlotId, 'ask-fee-only'>, string> = {
  'weekday-morning': 'hari kerja pagi',
  'weekday-afternoon': 'hari kerja sore',
  saturday: 'hari Sabtu',
};

/**
 * Normalizes a WhatsApp phone number to international digits-only format
 * without a leading '+' (e.g. "6281234567890").
 */
export function normalizeWhatsappNumber(rawNumber: string): string {
  const digitsOnly = rawNumber.replace(/\D/g, '');
  if (digitsOnly.startsWith('0')) {
    return `62${digitsOnly.slice(1)}`;
  }
  return digitsOnly;
}

/**
 * Builds the structured pre-filled WhatsApp message according to the contract
 * defined in docs/schema.md.
 */
export function buildWhatsappMessage({
  brandName,
  ageLabel,
  visitSlotId,
  visitPhrase,
}: WhatsappMessageParams): string {
  const safeBrandName = brandName.trim();
  const safeAgeLabel = ageLabel.trim();

  if (visitSlotId === 'ask-fee-only') {
    return `Halo Admin ${safeBrandName}, saya tertarik dengan program ${safeAgeLabel}. Boleh dibantu info rincian biaya, kuota yang tersedia, dan prosedur kunjungan lokasinya? Terima kasih.`;
  }

  const trimmedPhrase = visitPhrase?.trim();
  const resolvedVisitPhrase =
    trimmedPhrase && trimmedPhrase.length > 0
      ? trimmedPhrase
      : FALLBACK_VISIT_PHRASES[visitSlotId];

  return `Halo Admin ${safeBrandName}, saya ingin menjadwalkan kunjungan untuk melihat suasana daycare. Anak saya usia ${safeAgeLabel}, rencananya ingin berkunjung pada ${resolvedVisitPhrase}. Mohon info ketersediaan jadwal dan rincian biayanya. Terima kasih.`;
}

/**
 * Generates a safely URL-encoded https://wa.me/... link with the pre-filled message.
 */
export function buildWhatsappUrl(params: WhatsappUrlParams): string {
  const normalizedNumber = normalizeWhatsappNumber(params.whatsappNumber);
  const message = buildWhatsappMessage(params);
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${normalizedNumber}?text=${encodedMessage}`;
}

export const buildWhatsAppMessage = buildWhatsappMessage;
export const buildWhatsAppUrl = buildWhatsappUrl;
