import { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, MapPin, MessageCircle } from 'lucide-react';
import { openTourSheet } from '../../stores/uiStore';

export interface ResolvedHeroSlide {
  id: string;
  imageAlt: string;
  src: string;
  width: number;
  height: number;
}

export interface HeroCarouselProps {
  slides: ResolvedHeroSlide[];
  trustBadges: string[];
  instagramUrl: string;
  googleMapsUrl: string;
  whatsappUrl: string;
}

export default function HeroCarousel({
  slides,
  trustBadges,
  instagramUrl,
  googleMapsUrl,
  whatsappUrl,
}: HeroCarouselProps) {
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

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="beranda" aria-label="Galeri Sorotan Watermelon Islamic Daycare" className="bg-paper">
      {/* 100% Pure Sentia Early Learning Uncluttered Full-Bleed Photo Stage */}
      <div className="max-w-[1240px] mx-auto px-0 sm:px-6 lg:px-8 pt-0 sm:pt-4">
        <div
          className="relative overflow-hidden bg-emerald-dark aspect-[4/3] sm:aspect-[16/9] lg:h-[600px] lg:aspect-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Pure Editorial Photographs — Zero Text Covering Faces */}
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ${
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
                  className="w-full h-full object-cover object-[50%_28%]"
                />
                {/* Very subtle bottom edge vignette only for slide indicators & scroll cue */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#012922]/45 to-transparent"
                />
              </div>
            );
          })}

          {/* Sentia Signature Top-Right Floating Gold CTA & Deep Emerald Social Icons */}
          <div className="hidden md:flex items-center gap-2.5 absolute top-6 right-8 z-20">
            <button
              type="button"
              onClick={() => openTourSheet(undefined, 'weekday-morning')}
              className="sentia-btn-gold shadow-sm !min-h-[44px] !py-2.5 !px-6"
            >
              Jadwalkan Kunjungan
            </button>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Watermelon Islamic Daycare"
              className="inline-flex items-center justify-center w-11 h-11 bg-emerald hover:bg-emerald-dark text-white transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Admin Watermelon Islamic Daycare"
              className="inline-flex items-center justify-center w-11 h-11 bg-emerald hover:bg-emerald-dark text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lokasi Graha Raya di Google Maps"
              className="inline-flex items-center justify-center w-11 h-11 bg-emerald hover:bg-emerald-dark text-white transition-colors"
            >
              <MapPin className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          {/* Left / Right Subtle Editorial Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Slide sebelumnya"
            className="inline-flex items-center justify-center w-11 h-11 absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 text-white/90 hover:text-white bg-[#013B32]/25 hover:bg-[#013B32]/55 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Slide berikutnya"
            className="inline-flex items-center justify-center w-11 h-11 absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 text-white/90 hover:text-white bg-[#013B32]/25 hover:bg-[#013B32]/55 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Bottom Bar: Slide Indicators + Sentia Centered Scroll Chevron */}
          <div className="absolute inset-x-0 bottom-3 sm:bottom-5 z-20 px-4 sm:px-8 flex items-center justify-between">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih foto sorotan">
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan slide ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    className="inline-flex items-center justify-center min-h-11 px-1 cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 transition-all ${
                        isActive ? 'w-7 bg-gold' : 'w-3 bg-white/60 hover:bg-white/90'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <a
              href="#tentang"
              aria-label="Gulir ke pengantar Watermelon Islamic Daycare"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 text-white/90 hover:text-white transition-colors"
            >
              <ChevronDown className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => openTourSheet(undefined, 'weekday-morning')}
              className="sentia-btn-gold md:hidden !min-h-11 !py-2 !px-4 !text-[10.5px]"
            >
              Jadwalkan Kunjungan
            </button>
          </div>
        </div>

        {/* Calm Editorial Trust Ribbon Directly Underneath Pure Hero Photo */}
        <div className="bg-cream border-x border-b border-hairline px-4 sm:px-8 py-4">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-medium tracking-[0.04em] text-emerald">
            {trustBadges.map((badge, index) => (
              <li key={badge} className="inline-flex items-center gap-3">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-gold"
                  />
                )}
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
