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
import ResponsiveSheet from '../ui/ResponsiveSheet';
import type { OptimizedImageAsset } from '../../utils/images';

export interface CareStandardsShowcaseProps {
  items: CareStandardItem[];
  images: Record<string, OptimizedImageAsset>;
}

function StandardIcon({ name }: { name: CareStandardItem['iconName'] }) {
  switch (name) {
    case 'milk':
      return <Milk className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />;
  }
}

export default function CareStandardsShowcase({ items, images }: CareStandardsShowcaseProps) {
  const activeSopId = useStore(activeSopStore);
  const activeItem = items.find((item) => item.id === activeSopId) ?? null;

  const handleOpen = (id: SopId) => {
    openSopSheet(id);
  };

  return (
    <>
      {/* Sentia "KEY COMPONENTS" 2x2 Large Editorial Photo Cards with Overlapping Emerald Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {items.map((item) => {
          const img = images[item.imageKey];

          return (
            <article key={item.id} className="group flex flex-col">
              {/* Photo + Sentia Overlapping Deep Emerald Block */}
              <div className="relative pb-6 sm:pr-6">
                <div className="aspect-[16/10] w-full overflow-hidden bg-cream">
                  {img && (
                    <img
                      src={img.src}
                      alt={item.imageAlt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                        item.imageKey === 'tim-pengasuh-1' || item.imageKey === 'tim-pengasuh-2'
                          ? 'object-[50%_18%]'
                          : 'object-center'
                      }`}
                    />
                  )}
                </div>

                {/* Sentia Signature Solid Emerald Floating Label Box */}
                <button
                  type="button"
                  onClick={() => handleOpen(item.id)}
                  className="absolute bottom-0 right-0 sm:bottom-3 sm:right-0 bg-emerald hover:bg-emerald-dark text-white px-5 py-3.5 sm:px-6 sm:py-4 min-h-11 inline-flex items-center gap-2.5 shadow-sm transition-colors cursor-pointer text-left"
                >
                  <span className="text-blush">
                    <StandardIcon name={item.iconName} />
                  </span>
                  <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.15em]">
                    {item.editorialTag}
                  </span>
                </button>
              </div>

              {/* Practical Lovely Sunshine Trust Summary + SOP Drawer Trigger */}
              <div className="pt-2 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <h3 className="font-serif text-[22px] sm:text-[24px] leading-[1.25] text-emerald">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-secondary">
                    {item.cardSummary}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpen(item.id)}
                    aria-haspopup="dialog"
                    className="inline-flex items-center gap-2 min-h-11 text-xs font-semibold uppercase tracking-[0.14em] text-emerald hover:text-gold transition-colors cursor-pointer"
                  >
                    <span>Lihat SOP Lengkap &amp; Contoh Menu</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Sentia Signature 3-Gold-Button Action Row */}
      <div className="mt-12 lg:mt-16 pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 lg:gap-8">
        <a href="/program" className="sentia-btn-gold sm:min-w-[230px]">
          Lihat Ruang &amp; Kelas
        </a>
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="sentia-btn-gold sm:min-w-[230px]"
        >
          Jadwalkan Kunjungan
        </button>
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'ask-fee-only')}
          className="sentia-btn-gold sm:min-w-[230px]"
        >
          Tanya Kuota &amp; Biaya
        </button>
      </div>

      {/* Detailed SOP Side Drawer / Bottom Sheet */}
      <ResponsiveSheet
        isOpen={activeItem !== null}
        onClose={closeSopSheet}
        eyebrow={activeItem ? `SOP · ${activeItem.editorialTag}` : undefined}
        title={activeItem?.sheetTitle ?? ''}
        footer={
          activeItem ? (
            <div className="space-y-2.5">
              <p className="text-xs leading-relaxed text-secondary">
                Ingin melihat langsung ruang dan standar pengasuhan kami di Graha Raya?
              </p>
              <button
                type="button"
                onClick={() => openTourSheet(undefined, 'weekday-morning')}
                className="sentia-btn-gold w-full"
              >
                <span>Jadwalkan Kunjungan Lokasi</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          ) : undefined
        }
      >
        {activeItem && (
          <div className="space-y-6">
            <p className="text-[15px] leading-relaxed text-secondary">{activeItem.sheetIntro}</p>

            <div className="space-y-3">
              {activeItem.sopHighlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="bg-cream border border-hairline p-4 space-y-1.5"
                >
                  <h4 className="text-sm font-semibold text-emerald">{highlight.label}</h4>
                  <p className="text-[13.5px] leading-relaxed text-secondary tabular-nums">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>

            {activeItem.sampleBox && (
              <div className="bg-emerald-soft border border-emerald/20 p-4 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald">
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
                        strokeWidth={1.6}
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
