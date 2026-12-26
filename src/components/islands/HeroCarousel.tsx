import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { openTourSheet } from '../../stores/uiStore';

export interface ResolvedHeroSlide {
  id: string;
  imageAlt: string;
  src: string;
  width: number;
  height: number;
  captionTag: string;
}

export interface HeroCarouselProps {
  slides: ResolvedHeroSlide[];
  reelsUrl: string;
}

export default function HeroCarousel({ slides, reelsUrl }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      id="beranda"
      aria-label="Sorotan Utama Watermelon Islamic Daycare"
      className="relative w-full h-[100dvh] min-h-[620px] max-h-[960px] overflow-hidden bg-emerald-dark"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Bleed Edge-to-Edge Photographic Slides */}
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.imageAlt}
              width={slide.width}
              height={slide.height}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding={index === 0 ? 'sync' : 'async'}
              className={`w-full h-full object-cover object-[50%_26%] transition-transform duration-[6500ms] ease-out motion-reduce:transition-none ${
                isActive ? 'scale-100' : 'scale-[1.05]'
              }`}
            />
          </div>
        );
      })}

      {/* Subtle Top Vignette (Keeps Transparent Header Razor-Legible) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 z-20 bg-gradient-to-b from-black/50 via-black/20 to-transparent"
      />

      {/* Serene Bottom Vignette (Middle 60% of Photo Remains Completely Open) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] z-20 bg-gradient-to-t from-[#0E2C21]/88 via-[#0E2C21]/38 to-transparent"
      />

      {/* Quiet Editorial Typography Anchored Calmly at Bottom Edge */}
      <div className="relative z-30 h-full max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-10 pb-9 sm:pb-14 lg:pb-16 pt-28 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[720px] space-y-4 sm:space-y-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 tabular-nums">
              Graha Raya, Tangerang Selatan · Usia 3 Bulan – 6 Tahun
            </p>

            <h1 className="font-serif text-[34px] sm:text-[48px] lg:text-[58px] font-light leading-[1.09] tracking-[-0.015em] text-white">
              Rumah kedua yang{' '}
              <em className="italic font-normal text-[#F7E7DF]">hangat &amp; Islami</em> untuk
              tumbuh kembang ananda.
            </h1>

            <p className="text-[14.5px] sm:text-[16.5px] leading-relaxed text-white/85 max-w-xl font-normal">
              Hommy, Friendly, and Care! — Binaan Program TAMASYA &amp; DP3AP2KB Tangsel.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openTourSheet(undefined, 'weekday-morning')}
                className="btn-light-hero"
              >
                <span>Jadwalkan Kunjungan</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>

              <a
                href={reelsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-hero"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Tonton Reels 27,9K</span>
              </a>
            </div>
          </div>

          {/* Minimalist Aman-Style Slide Counter & Subtle Controls */}
          <div className="flex items-center justify-between lg:justify-end gap-5 pt-2 lg:pt-0 border-t border-white/15 lg:border-t-0">
            <div className="space-y-1.5">
              <p className="text-[11px] font-medium tracking-[0.06em] text-white/75">
                {slides[activeIndex]?.captionTag}
              </p>
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Pilih foto sorotan"
              >
                {slides.map((slide, index) => {
                  const active = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Tampilkan foto ${index + 1}`}
                      onClick={() => setActiveIndex(index)}
                      className="py-2 cursor-pointer"
                    >
                      <span
                        className={`block h-[2px] rounded-full transition-all duration-300 ${
                          active ? 'w-10 bg-white' : 'w-5 bg-white/35 hover:bg-white/65'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-[11px] font-medium text-white/70 tabular-nums">
                  0{activeIndex + 1} / 0{slides.length}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto sebelumnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/30 bg-black/15 hover:bg-white hover:text-emerald-dark text-white backdrop-blur-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Foto berikutnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/30 bg-black/15 hover:bg-white hover:text-emerald-dark text-white backdrop-blur-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
