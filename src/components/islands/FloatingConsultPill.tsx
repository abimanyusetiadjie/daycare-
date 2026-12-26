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
      {/* Mobile & Tablet (< lg): Bright Frosted Ivory Thumb Pill */}
      <div
        className={`lg:hidden fixed inset-x-4 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] z-30 flex justify-center pointer-events-none transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div
          className={`inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md p-1.5 shadow-[0_12px_32px_rgba(45,98,76,0.18)] border border-emerald/15 ${
            visible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <a
            href="/#lokasi"
            className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full text-xs font-semibold text-emerald hover:bg-mint-soft transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald" strokeWidth={1.9} aria-hidden="true" />
            <span>Lokasi</span>
          </a>

          <span className="h-5 w-px bg-hairline" aria-hidden="true" />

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
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-mint hover:bg-emerald text-emerald hover:text-white transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop (lg+): Bright Frosted Botanical Floating Pill */}
      <div
        className={`hidden lg:block fixed bottom-6 right-7 z-30 transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="inline-flex items-center gap-2.5 min-h-12 pl-4 pr-5 rounded-full bg-white/95 hover:bg-coral text-emerald hover:text-white text-xs font-semibold tracking-[0.015em] shadow-[0_12px_30px_rgba(45,98,76,0.16)] border border-emerald/15 hover:border-coral backdrop-blur-md transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
          <span>Jadwalkan Survey</span>
        </button>
      </div>
    </>
  );
}
