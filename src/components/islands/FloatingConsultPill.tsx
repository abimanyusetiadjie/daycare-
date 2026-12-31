import { openTourSheet } from '../../stores/uiStore';
import WhatsAppIcon from '../ui/WhatsAppIcon';

export default function FloatingConsultPill() {
  return (
    <div className="fixed right-3.5 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] sm:right-5 sm:bottom-5 z-40">
      <button
        type="button"
        onClick={() => openTourSheet(undefined, 'weekday-morning')}
        aria-label="Chat WhatsApp Admin Watermelon Islamic Daycare"
        title="Jadwalkan Kunjungan atau Tanya Biaya via WhatsApp"
        className="group relative inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-95 text-white p-3 sm:pl-3.5 sm:pr-4.5 sm:py-2.5 shadow-[0_10px_26px_rgba(37,211,102,0.34)] ring-2 ring-white/95 transition-all duration-200 cursor-pointer"
      >
        {/* Subtle Positive Breathing Ring */}
        <span
          aria-hidden="true"
          className="play-breathe-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]/65"
        />

        <WhatsAppIcon className="relative w-6 h-6 sm:w-[22px] sm:h-[22px] shrink-0" />

        <span className="relative hidden sm:inline text-[13.5px] font-medium tracking-[0.005em] whitespace-nowrap">
          Chat WhatsApp
        </span>
      </button>
    </div>
  );
}
