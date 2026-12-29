import { openTourSheet } from '../../stores/uiStore';
import WhatsAppIcon from '../ui/WhatsAppIcon';

export default function FloatingConsultPill() {
  return (
    <div className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 z-40">
      <button
        type="button"
        onClick={() => openTourSheet(undefined, 'weekday-morning')}
        aria-label="Chat WhatsApp Admin Watermelon Islamic Daycare"
        title="Jadwalkan Kunjungan atau Tanya Biaya via WhatsApp"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-95 text-white p-3.5 sm:pl-4 sm:pr-5 sm:py-3 shadow-[0_12px_30px_rgba(37,211,102,0.38)] ring-2 ring-white/90 transition-all duration-200 cursor-pointer"
      >
        {/* Subtle Positive Breathing Ring */}
        <span
          aria-hidden="true"
          className="play-breathe-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]/65"
        />

        <WhatsAppIcon className="relative w-7 h-7 sm:w-6 sm:h-6 shrink-0" />

        <span className="relative hidden sm:inline text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap">
          Chat WhatsApp
        </span>
      </button>
    </div>
  );
}
