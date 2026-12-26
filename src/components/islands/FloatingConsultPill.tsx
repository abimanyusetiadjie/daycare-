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
      {/* Mobile / Tablet (< lg): Floating Glass Pill Bar */}
      <div className="flex lg:hidden items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md p-1.5 shadow-[0_12px_32px_rgba(13,59,42,0.20)] border border-emerald/15">
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-coral hover:bg-coral-hover text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Jadwalkan Survey</span>
        </button>

        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'ask-fee-only')}
          aria-label="Tanya biaya via WhatsApp"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-emerald hover:bg-emerald-dark text-white transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {/* Desktop (lg+): Compact Sleek Emerald WhatsApp Orb */}
      <button
        type="button"
        onClick={() => openTourSheet(undefined, 'ask-fee-only')}
        aria-label="Konsultasi cepat via WhatsApp"
        title="Tanya Biaya atau Jadwalkan Kunjungan via WhatsApp"
        className="hidden lg:inline-flex items-center justify-center w-13 h-13 rounded-full bg-emerald hover:bg-coral text-white shadow-[0_10px_28px_rgba(13,59,42,0.24)] border-2 border-white transition-all hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
