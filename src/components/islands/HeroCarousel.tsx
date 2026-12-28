import { useEffect, useRef, useState, type TouchEvent } from 'react';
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
  const touchStartXRef = useRef<number | null>(null);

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

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    setIsPaused(false);
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 42) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <section
      id="beranda"
      aria-label="Sorotan Utama Watermelon Islamic Daycare"
      className="relative w-full h-[100dvh] min-h-[600px] max-h-[960px] overflow-hidden bg-cream"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Edge-to-Edge Photographic Slides (High Focal Crop Keeps Faces Above Text on Mobile) */}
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
              className={`w-full h-full object-cover object-[50%_18%] sm:object-[50%_26%] transition-transform duration-[6500ms] ease-out motion-reduce:transition-none ${
                isActive ? 'scale-100' : 'scale-[1.04]'
              }`}
            />
          </div>
        );
      })}

      {/* Light Top Vignette (Transparent Header Legibility Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-32 z-20 bg-gradient-to-b from-black/32 via-black/10 to-transparent"
      />

      {/* Low Bottom-Only Daylight Vignette (Top ~64% of Mobile Photo Stays 100% Unobstructed & Bright) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] sm:h-[48%] z-20 bg-gradient-to-t from-[#1D352A]/82 via-[#1D352A]/34 to-transparent"
      />

      {/* Compact Bottom Editorial Anchor with Soft Staggered Entrance Choreography */}
      <div className="relative z-30 h-full max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-10 pb-6 sm:pb-12 lg:pb-16 pt-24 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8">
          <div className="max-w-[700px] space-y-2.5 sm:space-y-4">
            <p className="hero-enter-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 tabular-nums">
              Graha Raya · Usia 3 Bln – 6 Thn
              <span className="hidden sm:inline"> · Tangerang Selatan</span>
            </p>

            <h1 className="hero-enter-2 font-serif text-[27px] sm:text-[46px] lg:text-[56px] font-light leading-[1.12] tracking-[-0.015em] text-white">
              Rumah kedua yang{' '}
              <em className="italic font-normal text-[#FBECE5]">hangat &amp; Islami</em>
              <span className="hidden sm:inline"> untuk tumbuh kembang ananda</span>.
            </h1>

            {/* Concise 1-line subtitle on tablet/desktop only */}
            <p className="hero-enter-3 hidden sm:block text-[15.5px] leading-relaxed text-white/88 max-w-lg font-normal">
              Hommy, Friendly, and Care! · Binaan TAMASYA &amp; DP3AP2KB Tangsel.
            </p>

            {/* Single-Row Compact CTA Strip on Mobile, Full Pill Actions on Desktop */}
            <div className="hero-enter-3 pt-1 sm:pt-2 flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => openTourSheet(undefined, 'weekday-morning')}
                className="btn-light-hero !min-h-11 sm:!min-h-12 !px-4 sm:!px-7 !py-2.5 !text-[12.5px] sm:!text-[13.5px] whitespace-nowrap group"
              >
                <span>Jadwalkan Kunjungan</span>
                <ArrowRight
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </button>

              <a
                href={reelsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tonton Reels 27,9K tayangan di Instagram"
                className="btn-ghost-hero !min-h-11 sm:!min-h-12 !px-3.5 sm:!px-6 !py-2.5 !text-[12.5px] sm:!text-[13.5px] whitespace-nowrap"
              >
                <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current shrink-0" aria-hidden="true" />
                <span className="sm:hidden">Reels</span>
                <span className="hidden sm:inline">Tonton Reels 27,9K</span>
              </a>
            </div>
          </div>

          {/* Ultra-Slim Live Story Progress Bar + Gentle Desktop Scroll Cue */}
          <div className="hero-enter-4 flex items-center justify-between lg:justify-end gap-4 pt-1 sm:pt-0">
            <div className="space-y-1">
              <p className="hidden sm:block text-[11px] font-medium tracking-[0.06em] text-white/80">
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
                        className={`block h-[2.5px] rounded-full overflow-hidden transition-all duration-300 ${
                          active
                            ? 'w-10 sm:w-12 bg-white/30'
                            : 'w-4 sm:w-5 bg-white/35 hover:bg-white/65'
                        }`}
                      >
                        {active && (
                          <span
                            key={`progress-${activeIndex}`}
                            className="block w-full h-full rounded-full bg-white animate-hero-progress"
                            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
                <span className="ml-1.5 text-[10.5px] sm:text-[11px] font-medium text-white/75 tabular-nums">
                  0{activeIndex + 1} / 0{slides.length}
                </span>
              </div>
            </div>

            <span className="sm:hidden text-[10px] font-medium tracking-[0.1em] uppercase text-white/65">
              Geser foto &rarr;
            </span>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto sebelumnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/35 bg-black/15 hover:bg-white hover:text-emerald-dark text-white backdrop-blur-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Foto berikutnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/35 bg-black/15 hover:bg-white hover:text-emerald-dark text-white backdrop-blur-xs transition-colors cursor-pointer"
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
