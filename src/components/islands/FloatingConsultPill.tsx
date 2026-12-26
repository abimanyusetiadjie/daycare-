import { useEffect, useState } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { openTourSheet } from '../../stores/uiStore';

export default function FloatingConsultPill() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('beranda');
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      {/* Mobile / Tablet (< lg): Compact Tour + WhatsApp Pill */}
      <div className="flex lg:hidden items-center gap-1.5 shadow-[0_8px_24px_rgba(1,59,50,0.22)] bg-emerald p-1.5 border border-white/15">
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="inline-flex items-center gap-2 min-h-11 px-4 bg-gold hover:bg-gold-hover text-white text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
          <span>Jadwalkan Kunjungan</span>
        </button>

        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'ask-fee-only')}
          aria-label="Tanya biaya via WhatsApp"
          className="inline-flex items-center justify-center w-11 h-11 bg-emerald-dark hover:bg-white/15 text-blush transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      {/* Desktop (lg+): Unobtrusive circular WhatsApp trigger only (Navbar already has sticky Gold CTA) */}
      <button
        type="button"
        onClick={() => openTourSheet(undefined, 'ask-fee-only')}
        aria-label="Konsultasi cepat via WhatsApp"
        title="Tanya Biaya atau Jadwalkan Kunjungan via WhatsApp"
        className="hidden lg:inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald hover:bg-emerald-dark text-blush shadow-[0_8px_24px_rgba(1,59,50,0.25)] border border-white/20 transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}
