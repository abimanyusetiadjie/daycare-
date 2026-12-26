import { useStore } from '@nanostores/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { CareStandardItem, SopId } from '../../data/types';
import { activeSopStore, closeSopSheet, openSopSheet, openTourSheet } from '../../stores/uiStore';
import type { OptimizedImageAsset } from '../../utils/images';
import ResponsiveSheet from '../ui/ResponsiveSheet';

export interface CareStandardsShowcaseProps {
  items: CareStandardItem[];
  images: Record<string, OptimizedImageAsset>;
}

export default function CareStandardsShowcase({ items, images }: CareStandardsShowcaseProps) {
  const activeSopId = useStore(activeSopStore);
  const activeItem = items.find((item) => item.id === activeSopId) ?? null;

  const handleOpen = (id: SopId) => openSopSheet(id);

  return (
    <>
      {/* Mobile: Edge-to-Edge Full-Image Swipe Lookbook | Desktop: Large 2x2 Architectural Gallery */}
      <div className="-mx-5 px-5 sm:mx-0 sm:px-0 flex md:grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0">
        {items.map((item, idx) => {
          const img = images[item.imageKey];
          const isPortrait =
            item.imageKey === 'tim-pengasuh-1' || item.imageKey === 'tim-pengasuh-2';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleOpen(item.id)}
              aria-haspopup="dialog"
              className="group relative shrink-0 w-[85vw] max-w-[360px] md:w-auto md:max-w-none snap-center text-left overflow-hidden rounded-2xl bg-emerald-dark aspect-[4/5] md:aspect-[4/3] cursor-pointer focus-visible:outline-offset-2"
            >
              {img && (
                <img
                  src={img.src}
                  alt={item.imageAlt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    isPortrait ? 'object-[50%_18%]' : 'object-center'
                  }`}
                />
              )}

              {/* Quiet Editorial Bottom Scrim Only — Photo Breathes Completely Above */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E2C21]/92 via-[#0E2C21]/28 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white space-y-2.5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/75 tabular-nums">
                  0{idx + 1} · {item.editorialTag}
                </p>
                <h3 className="font-serif text-[23px] sm:text-[27px] font-light leading-[1.2] text-white">
                  {item.title}
                </h3>
                <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-white/85 max-w-md">
                  {item.cardSummary}
                </p>
                <span className="inline-flex items-center gap-2 pt-2 text-xs font-semibold tracking-[0.04em] text-white border-b border-white/45 group-hover:border-white pb-0.5 transition-colors">
                  <span>Baca SOP &amp; Rincian</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle Mobile Swipe Cue */}
      <p className="md:hidden text-center text-[11px] font-medium tracking-[0.12em] uppercase text-muted mt-3">
        Geser untuk melihat 4 pilar &rarr;
      </p>

      {/* Quiet Editorial Action Row */}
      <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() => openTourSheet(undefined, 'weekday-morning')}
          className="btn-emerald"
        >
          <span>Jadwalkan Kunjungan Lokasi</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <a href="/program" className="btn-soft">
          Lihat Program &amp; Jadwal
        </a>
      </div>

      {/* Clean iOS-Native Feeling SOP Drawer */}
      <ResponsiveSheet
        isOpen={activeItem !== null}
        onClose={closeSopSheet}
        eyebrow={activeItem ? `SOP · ${activeItem.editorialTag}` : undefined}
        title={activeItem?.sheetTitle ?? ''}
        footer={
          activeItem ? (
            <div className="space-y-2.5">
              <p className="text-xs leading-relaxed text-secondary">
                Ingin melihat langsung fasilitas &amp; berdiskusi bersama Miss di Graha Raya?
              </p>
              <button
                type="button"
                onClick={() => openTourSheet(undefined, 'weekday-morning')}
                className="btn-coral w-full"
              >
                <span>Jadwalkan Kunjungan Lokasi</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          ) : undefined
        }
      >
        {activeItem && (
          <div className="space-y-5">
            <p className="text-[14.5px] leading-relaxed text-secondary">{activeItem.sheetIntro}</p>

            <div className="divide-y divide-hairline border-y border-hairline">
              {activeItem.sopHighlights.map((highlight) => (
                <div key={highlight.label} className="py-4 space-y-1">
                  <h4 className="font-sans text-sm font-semibold text-emerald">
                    {highlight.label}
                  </h4>
                  <p className="text-[13.5px] leading-relaxed text-secondary tabular-nums">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>

            {activeItem.sampleBox && (
              <div className="rounded-2xl bg-cream/85 border border-hairline p-5 space-y-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-emerald">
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
