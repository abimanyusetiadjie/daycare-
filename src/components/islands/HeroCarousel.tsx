import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  ShieldCheck,
  Star,
} from 'lucide-react';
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
  reviewUrl: string;
}

const QUICK_STATS = [
  { value: '07.00–19.00', label: 'Senin – Jumat (WIB)' },
  { value: '2 Unit', label: 'Dahlia & Gardenia Loka' },
  { value: '3 Bln–6 Thn', label: 'WMD-1 s/d Preschool' },
  { value: '3.665+', label: 'Followers IG Resmi' },
];

export default function HeroCarousel({ slides, reelsUrl, reviewUrl }: HeroCarouselProps) {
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
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-mint-soft/85 via-paper to-paper pt-6 sm:pt-10 lg:pt-14 pb-12 lg:pb-16"
    >
      {/* Subtle Organic Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-mint/60 blur-3xl opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-[320px] h-[320px] rounded-full bg-coral-soft/70 blur-3xl opacity-60"
      />

      <div className="relative max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[52%_1fr] gap-10 lg:gap-12 items-center">
          {/* LEFT: Modern Dynamic Editorial Copy & Proof */}
          <div className="space-y-6">
            {/* Live Verified Mint Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-emerald/15 px-3.5 py-1.5 shadow-xs">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-65" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-lime" />
              </span>
              <span className="text-[11.5px] sm:text-xs font-semibold text-emerald tracking-[0.01em]">
                Binaan TAMASYA &amp; DP3AP2KB Tangsel · Graha Raya
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-[34px] sm:text-[44px] lg:text-[50px] font-medium leading-[1.12] tracking-[-0.02em] text-primary">
                Rumah kedua yang{' '}
                <em className="italic font-normal text-coral">hangat &amp; Islami</em>{' '}
                untuk ananda tumbuh ceria.
              </h1>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.7] text-secondary max-w-xl">
                <strong className="font-semibold text-emerald">Hommy, Friendly, and Care!</strong>{' '}
                Support system tenang bagi orang tua bekerja — dilengkapi akses CCTV, jadwal makan
                gizi seimbang, laporan harian, Unit Bayi WMD-1, dan bimbingan Miss-miss yang sabar.
              </p>
            </div>

            {/* Dual Modern Pill Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openTourSheet(undefined, 'weekday-morning')}
                className="btn-coral"
              >
                <span>Jadwalkan Kunjungan</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <a
                href={reelsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-soft group"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-coral-soft text-coral group-hover:bg-coral group-hover:text-white transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>Tonton Reels 27,9K</span>
              </a>
            </div>

            {/* 4-Metric Quick Trust Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-hairline/90">
              {QUICK_STATS.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <p className="font-serif text-[19px] sm:text-[21px] font-semibold text-emerald tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-[11.5px] leading-snug text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Interactive Rounded-3xl Photo Stage + Floating Glass Trust Cards */}
          <div className="relative">
            <div
              className="relative overflow-hidden rounded-[28px] bg-emerald-dark aspect-[4/3] sm:aspect-[16/11] lg:h-[515px] lg:aspect-auto shadow-[0_24px_60px_rgba(20,83,60,0.14)] ring-1 ring-emerald/10"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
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
                      className="w-full h-full object-cover object-[50%_26%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D3B2A]/55 to-transparent"
                    />
                  </div>
                );
              })}

              {/* Top-Left Floating Glass Badge: Live CCTV Trust */}
              <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-md px-3.5 py-2 shadow-md border border-white/80">
                <ShieldCheck className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="text-xs font-semibold text-primary">Akses CCTV Orang Tua</span>
              </div>

              {/* Top-Right Compact Arrows */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Foto sebelumnya"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-white text-emerald shadow-sm transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Foto berikutnya"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-white text-emerald shadow-sm transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Bottom Slide Indicator Pills */}
              <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full bg-[#0D3B2A]/75 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-medium text-white">
                  {slides[activeIndex]?.captionTag}
                </span>

                <div
                  className="flex items-center gap-1.5 rounded-full bg-[#0D3B2A]/60 backdrop-blur-md px-2.5 py-1.5"
                  role="tablist"
                  aria-label="Pilih foto suasana"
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
                        className="inline-flex items-center justify-center p-1 cursor-pointer"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all ${
                            active ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Floating Verified 5-Star Parent Review Glass Card (Anchored Cleanly Below/Overlap Left on Desktop) */}
            <a
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-left-6 z-20 flex items-start gap-3 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-[0_14px_36px_rgba(20,83,60,0.14)] border border-emerald/12 max-w-sm hover:-translate-y-0.5 transition-transform"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-coral-soft text-coral shrink-0 mt-0.5">
                <Star className="w-5 h-5 fill-current" aria-hidden="true" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-emerald">
                  ★★★★★ Review Asli IG · 4,2K Views
                </p>
                <p className="text-xs leading-snug text-primary font-medium">
                  “Hommy banget feel-nya. Ada laporan harian, CCTV, Miss-nya sabar &amp; ramah!”
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
