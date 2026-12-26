import { useEffect, useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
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
      { threshold: 0.18 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Mobile & Tablet (< lg): Centered Ultra-Slim Floating Glass Thumb Pill */}
      <div
        className={`lg:hidden fixed inset-x-4 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] z-30 flex justify-center pointer-events-none transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div
          className={`inline-flex items-center gap-1 rounded-full bg-[#0E2C21]/92 backdrop-blur-md p-1.5 shadow-[0_14px_34px_rgba(14,44,33,0.34)] border border-white/15 ${
            visible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <a
            href="/#lokasi"
            className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full text-xs font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-white/75" strokeWidth={1.8} aria-hidden="true" />
            <span>Lokasi</span>
          </a>

          <span className="h-5 w-px bg-white/15" aria-hidden="true" />

          <button
            type="button"
            onClick={() => openTourSheet(undefined, 'weekday-morning')}
            className="inline-flex items-center justify-center min-h-11 px-5 rounded-full bg-coral hover:bg-coral-hover text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Jadwalkan Survey
          </button>

          <button
            type="button"
            onClick={() => openTourSheet(undefined, 'ask-fee-only')}
            aria-label="Konsultasi via WhatsApp"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop (lg+): Subtle Refined Bottom-Right Pill */}
      <div
        className={`hidden lg:block fixed bottom-6 right-7 z-30 transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="inline-flex items-center gap-2.5 min-h-12 pl-4 pr-5 rounded-full bg-emerald-dark/95 hover:bg-coral text-white text-xs font-semibold tracking-[0.02em] shadow-[0_12px_32px_rgba(14,44,33,0.28)] border border-white/15 backdrop-blur-md transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Jadwalkan Survey</span>
        </button>
      </div>
    </>
  );
}
