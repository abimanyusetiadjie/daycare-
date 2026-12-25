import { useStore } from '@nanostores/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  HeartHandshake,
  Milk,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { CareStandardItem } from '../../data/types';
import {
  activeSopStore,
  closeSopSheet,
  openSopSheet,
  openTourSheet,
} from '../../stores/uiStore';
import ResponsiveSheet from '../ui/ResponsiveSheet';

export interface CareStandardsBentoProps {
  items: CareStandardItem[];
}

function CareIcon({ name }: { name: CareStandardItem['iconName'] }) {
  switch (name) {
    case 'milk':
      return <Milk className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />;
  }
}

export default function CareStandardsBento({ items }: CareStandardsBentoProps) {
  const activeSopId = useStore(activeSopStore);
  const activeItem = items.find((item) => item.id === activeSopId) ?? null;

  const handleScheduleFromSop = () => {
    closeSopSheet();
    openTourSheet();
  };

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openSopSheet(item.id)}
            aria-haspopup="dialog"
            aria-expanded={activeSopId === item.id}
            className="group relative flex flex-col justify-between gap-2.5 sm:gap-3 rounded-xl bg-surface border border-hairline hover:border-sage/55 p-3.5 sm:p-5 text-left transition-colors cursor-pointer min-h-[144px] sm:min-h-[180px]"
          >
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-sage-soft text-sage">
                  <CareIcon name={item.iconName} />
                </span>
                <span
                  aria-hidden="true"
                  className="tabular-nums text-[11px] font-semibold tracking-[0.06em] text-muted"
                >
                  0{index + 1}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-[16px] sm:text-[17px] leading-[1.3] text-primary">
                  {item.title}
                </h3>
                <p className="text-[12.5px] sm:text-[13px] leading-[1.45] text-secondary">
                  {item.cardSummary}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-sage group-hover:text-primary transition-colors">
              <span>Lihat SOP</span>
              <ChevronRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
          </button>
        ))}
      </div>

      <ResponsiveSheet
        isOpen={activeItem !== null}
        onClose={closeSopSheet}
        eyebrow="STANDAR PROSEDUR OPERASIONAL"
        title={activeItem?.sheetTitle ?? ''}
        footer={
          <div className="space-y-2.5">
            <p className="text-xs text-secondary">
              Ingin melihat langsung penerapan standar ini saat berkunjung?
            </p>
            <button
              type="button"
              onClick={handleScheduleFromSop}
              className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Jadwalkan Kunjungan</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        }
      >
        {activeItem && (
          <div className="space-y-5">
            <p className="text-[14.5px] leading-relaxed text-secondary">{activeItem.sheetIntro}</p>

            {/* Detailed SOP Highlights */}
            <ul className="space-y-3.5">
              {activeItem.sopHighlights.map((highlight) => (
                <li
                  key={highlight.label}
                  className="flex items-start gap-2.5 rounded-xl bg-paper border border-hairline p-3.5"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-sage shrink-0 mt-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="space-y-1 min-w-0">
                    <p className="text-sm font-semibold text-primary">{highlight.label}</p>
                    <p className="text-[13.5px] leading-relaxed text-secondary tabular-nums">
                      {highlight.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Sample Box (Menu 3 Hari / Protokol ASIP / Jadwal Sterilisasi / Sertifikasi) */}
            {activeItem.sampleBox && (
              <div className="rounded-xl bg-subtle border border-hairline p-4 space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.08em] font-semibold text-sage">
                  {activeItem.sampleBox.title}
                </p>
                <ul className="space-y-2">
                  {activeItem.sampleBox.items.map((sample) => (
                    <li
                      key={sample}
                      className="flex items-start gap-2 text-[13.5px] leading-relaxed text-primary tabular-nums"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-sage shrink-0"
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
