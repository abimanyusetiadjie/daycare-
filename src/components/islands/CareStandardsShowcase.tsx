import { useStore } from '@nanostores/react';
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Milk,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { CareStandardItem, SopId } from '../../data/types';
import { activeSopStore, closeSopSheet, openSopSheet, openTourSheet } from '../../stores/uiStore';
import type { OptimizedImageAsset } from '../../utils/images';
import ResponsiveSheet from '../ui/ResponsiveSheet';

export interface CareStandardsShowcaseProps {
  items: CareStandardItem[];
  images: Record<string, OptimizedImageAsset>;
}

function StandardIcon({ name }: { name: CareStandardItem['iconName'] }) {
  switch (name) {
    case 'milk':
      return <Milk className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />;
  }
}

export default function CareStandardsShowcase({ items, images }: CareStandardsShowcaseProps) {
  const activeSopId = useStore(activeSopStore);
  const activeItem = items.find((item) => item.id === activeSopId) ?? null;

  const handleOpen = (id: SopId) => openSopSheet(id);

  return (
    <>
      {/* Modern 2x2 Elevated Rounded-3xl Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {items.map((item, idx) => {
          const img = images[item.imageKey];
          const isPortrait = item.imageKey === 'tim-pengasuh-1' || item.imageKey === 'tim-pengasuh-2';

          return (
            <article
              key={item.id}
              className="modern-card modern-card-hover group overflow-hidden flex flex-col"
            >
              {/* Rounded Photo Header with Floating Frosted Category Pill */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-mint-soft">
                {img && (
                  <img
                    src={img.src}
                    alt={item.imageAlt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                      isPortrait ? 'object-[50%_18%]' : 'object-center'
                    }`}
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D3B2A]/40 via-transparent to-transparent"
                />

                <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-emerald shadow-sm">
                  <span className="text-coral">
                    <StandardIcon name={item.iconName} />
                  </span>
                  <span>{item.editorialTag}</span>
                </span>

                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0D3B2A]/70 backdrop-blur-md text-[11px] font-bold text-white tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-serif text-[21px] sm:text-[23px] font-medium leading-snug text-primary group-hover:text-emerald transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-secondary">{item.cardSummary}</p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => handleOpen(item.id)}
                    aria-haspopup="dialog"
                    className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-mint-soft hover:bg-emerald text-emerald hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Lihat SOP &amp; Contoh Menu</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Modern Rounded Action Strip */}
      <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
        <a href="/program" className="btn-emerald">
          <span>Lihat Semua Program &amp; Jadwal</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="btn-coral"
        >
          Jadwalkan Kunjungan Lokasi
        </button>
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'ask-fee-only')}
          className="btn-soft"
        >
          Tanya Kuota &amp; Biaya
        </button>
      </div>

      {/* Smooth Modern SOP Drawer */}
      <ResponsiveSheet
        isOpen={activeItem !== null}
        onClose={closeSopSheet}
        eyebrow={activeItem ? `SOP · ${activeItem.editorialTag}` : undefined}
        title={activeItem?.sheetTitle ?? ''}
        footer={
          activeItem ? (
            <div className="space-y-2.5">
              <p className="text-xs leading-relaxed text-secondary">
                Ingin melihat langsung ruangan &amp; berdiskusi bersama Miss di Graha Raya?
              </p>
              <button
                type="button"
                onClick={() => openTourSheet(undefined, 'weekday-morning')}
                className="btn-coral w-full"
              >
                <span>Jadwalkan Kunjungan Lokasi</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          ) : undefined
        }
      >
        {activeItem && (
          <div className="space-y-5">
            <p className="text-[15px] leading-relaxed text-secondary">{activeItem.sheetIntro}</p>

            <div className="space-y-3">
              {activeItem.sopHighlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="rounded-2xl bg-paper border border-hairline p-4 space-y-1.5"
                >
                  <h4 className="text-sm font-semibold text-emerald">{highlight.label}</h4>
                  <p className="text-[13.5px] leading-relaxed text-secondary tabular-nums">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>

            {activeItem.sampleBox && (
              <div className="rounded-2xl bg-mint-soft border border-emerald/15 p-4 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald">
                  {activeItem.sampleBox.title}
                </p>
                <ul className="space-y-2.5">
                  {activeItem.sampleBox.items.map((sample) => (
                    <li
                      key={sample}
                      className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-primary tabular-nums"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5 text-emerald"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{sample}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </ResponsiveSheet>
    </>
  );
}
