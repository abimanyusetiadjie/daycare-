import { useEffect, useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { openTourSheet } from '../../stores/uiStore';

export default function FloatingConsultPill() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setHeroVisible(false);
      return;
    }

    const heroEl = document.getElementById('beranda');
    const footerEl = document.querySelector('footer');

    let heroObs: IntersectionObserver | null = null;
    let footerObs: IntersectionObserver | null = null;

    if (heroEl) {
      heroObs = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setHeroVisible(entry.isIntersecting);
        },
        { threshold: 0.16 }
      );
      heroObs.observe(heroEl);
    } else {
      setHeroVisible(false);
    }

    if (footerEl) {
      footerObs = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setFooterVisible(entry.isIntersecting);
        },
        { threshold: 0.08 }
      );
      footerObs.observe(footerEl);
    }

    return () => {
      heroObs?.disconnect();
      footerObs?.disconnect();
    };
  }, []);

  const visible = !heroVisible && !footerVisible;

  return (
    <>
      {/* Mobile & Tablet (< lg): Bright Frosted Ivory Thumb Pill (Auto-Hides at Hero & Footer) */}
      <div
        className={`lg:hidden fixed inset-x-4 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] z-30 flex justify-center pointer-events-none transition-all duration-300 ease-out ${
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
            className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full text-xs font-semibold text-emerald hover:bg-mint-soft active:scale-95 transition-all"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald" strokeWidth={1.9} aria-hidden="true" />
            <span>Lokasi</span>
          </a>

          <span className="h-5 w-px bg-hairline" aria-hidden="true" />

          <button
            type="button"
            onClick={() => openTourSheet(undefined, 'weekday-morning')}
            className="inline-flex items-center justify-center min-h-11 px-4 rounded-full bg-coral hover:bg-coral-hover active:scale-95 text-white text-xs font-semibold whitespace-nowrap transition-all cursor-pointer"
          >
            Jadwalkan Kunjungan
          </button>

          <button
            type="button"
            onClick={() => openTourSheet(undefined, 'ask-fee-only')}
            aria-label="Konsultasi via WhatsApp"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-mint hover:bg-emerald active:scale-95 text-emerald hover:text-white transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop (lg+): Bright Frosted Botanical Floating Pill (Auto-Hides at Hero & Footer) */}
      <div
        className={`hidden lg:block fixed bottom-6 right-7 z-30 transition-all duration-300 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="inline-flex items-center gap-2.5 min-h-12 pl-4 pr-5 rounded-full bg-white/95 hover:bg-coral active:scale-95 text-emerald hover:text-white text-xs font-semibold tracking-[0.015em] shadow-[0_12px_30px_rgba(45,98,76,0.16)] border border-emerald/15 hover:border-coral backdrop-blur-md transition-all cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
          <span>Jadwalkan Kunjungan</span>
        </button>
      </div>
    </>
  );
}
