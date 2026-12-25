import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, PlayCircle, Quote } from 'lucide-react';
import type { FounderNote, ParentTestimonial, SpaceGalleryItem } from '../../data/types';
import type { OptimizedImageAsset } from './DailyTimeline';

export interface SpaceAndStoriesProps {
  galleryItems: SpaceGalleryItem[];
  testimonials: ParentTestimonial[];
  images: Record<string, OptimizedImageAsset>;
  founderNote?: FounderNote;
}

type GalleryMode = 'spaces' | 'stories';

const DESKTOP_VISIBLE_COUNT = 3;

export default function SpaceAndStories({
  galleryItems,
  testimonials,
  images,
  founderNote,
}: SpaceAndStoriesProps) {
  const [mode, setMode] = useState<GalleryMode>('spaces');
  const [desktopOffset, setDesktopOffset] = useState<number>(0);

  const activeCount = mode === 'spaces' ? galleryItems.length : testimonials.length;
  const maxOffset = Math.max(0, activeCount - DESKTOP_VISIBLE_COUNT);
  const clampedOffset = Math.min(desktopOffset, maxOffset);

  const handleModeChange = (nextMode: GalleryMode) => {
    setMode(nextMode);
    setDesktopOffset(0);
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Top Controls: 2-Mode Toggle + Subtle Desktop Pagination Arrows */}
      <div className="flex items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Pilih tampilan ruang atau cerita orang tua"
          className="grid grid-cols-2 w-full sm:w-auto sm:inline-grid rounded-full bg-subtle border border-hairline p-1 gap-1"
        >
          <button
            type="button"
            role="tab"
            id="stories-tab-spaces"
            aria-selected={mode === 'spaces'}
            aria-controls="stories-tabpanel"
            onClick={() => handleModeChange('spaces')}
            className={`inline-flex items-center justify-center min-h-11 rounded-full px-4 sm:px-5 text-[13px] sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'spaces'
                ? 'bg-terracotta text-white'
                : 'text-secondary hover:text-primary'
            }`}
          >
            Suasana &amp; Tim
          </button>
          <button
            type="button"
            role="tab"
            id="stories-tab-stories"
            aria-selected={mode === 'stories'}
            aria-controls="stories-tabpanel"
            onClick={() => handleModeChange('stories')}
            className={`inline-flex items-center justify-center min-h-11 rounded-full px-4 sm:px-5 text-[13px] sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'stories'
                ? 'bg-terracotta text-white'
                : 'text-secondary hover:text-primary'
            }`}
          >
            Cerita Orang Tua
          </button>
        </div>

        {/* Desktop Arrow Navigation (only when items exceed 3 columns) */}
        {maxOffset > 0 && (
          <div className="hidden lg:inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDesktopOffset((prev) => Math.max(0, prev - 1))}
              disabled={clampedOffset === 0}
              aria-label="Lihat kartu sebelumnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface border border-hairline text-primary hover:bg-subtle disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setDesktopOffset((prev) => Math.min(maxOffset, prev + 1))}
              disabled={clampedOffset >= maxOffset}
              aria-label="Lihat kartu berikutnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface border border-hairline text-primary hover:bg-subtle disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Cards Track: Mobile Horizontal Snap-Scroll (w-[82%] peek ~15%) | Desktop 3-Column Grid */}
      <div
        id="stories-tabpanel"
        role="tabpanel"
        aria-labelledby={mode === 'spaces' ? 'stories-tab-spaces' : 'stories-tab-stories'}
      >
        {mode === 'spaces' ? (
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 -mx-4 px-4 pb-1 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0">
            {galleryItems.map((item, index) => {
              const optimized = images[item.id];
              const isHiddenOnDesktop =
                index < clampedOffset || index >= clampedOffset + DESKTOP_VISIBLE_COUNT;

              return (
                <article
                  key={item.id}
                  className={`w-[82%] shrink-0 snap-start lg:w-auto flex flex-col rounded-2xl bg-surface border border-hairline overflow-hidden ${
                    isHiddenOnDesktop ? 'lg:hidden' : ''
                  }`}
                >
                  {/* Visual Media Header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-subtle">
                    <img
                      src={optimized?.src ?? item.imageSrc}
                      width={optimized?.width ?? (item.category === 'tim' ? 600 : 800)}
                      height={optimized?.height ?? 600}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={
                        item.category === 'tim'
                          ? 'w-full h-full object-cover object-[50%_18%] block'
                          : 'w-full h-full object-cover block'
                      }
                    />
                    {item.badge && (
                      <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-surface/95 border border-hairline px-2.5 py-1 text-[11px] font-semibold text-sage">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Text */}
                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-1 sm:gap-2">
                    <div className="space-y-1">
                      <p className="text-[11px] uppercase tracking-[0.06em] font-semibold text-sage tabular-nums">
                        {item.subtitle}
                      </p>
                      <h3 className="font-serif text-[17px] lg:text-[18px] leading-[1.3] text-primary">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] leading-[1.55] text-secondary line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 -mx-4 px-4 pb-1 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0">
            {testimonials.map((item, index) => {
              const isHiddenOnDesktop =
                index < clampedOffset || index >= clampedOffset + DESKTOP_VISIBLE_COUNT;

              return (
                <article
                  key={item.id}
                  className={`w-[82%] shrink-0 snap-start lg:w-auto flex flex-col justify-between gap-4 rounded-2xl bg-surface border border-sage/25 p-5 sm:p-6 min-h-[212px] ${
                    isHiddenOnDesktop ? 'lg:hidden' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-2 text-terracotta/80"
                    >
                      <Quote className="h-5 w-5" strokeWidth={1.5} />
                      <span className="h-px w-8 bg-hairline" />
                    </span>
                    <blockquote className="font-serif text-[15px] sm:text-[16px] leading-[1.58] text-primary line-clamp-4">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <footer className="border-t border-hairline pt-3 space-y-0.5">
                    <p className="font-serif italic text-[15px] font-medium text-sage">
                      — {item.parentName}
                    </p>
                    <p className="text-xs text-muted tabular-nums">{item.childContext}</p>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Sentia Philosophy & Real Reels Tour Bar (0 KB Virtual Tour Alternative) */}
      {founderNote && (
        <div className="rounded-2xl bg-subtle border border-hairline px-3.5 py-3 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-6">
          <div className="space-y-0.5 sm:space-y-1 max-w-2xl">
            <p className="font-serif text-[13.5px] sm:text-[16px] leading-[1.4] sm:leading-[1.45] text-primary">
              &ldquo;{founderNote.quote}&rdquo;
            </p>
            <p className="text-[11px] sm:text-xs text-secondary">
              <span className="font-serif italic font-medium text-sage">
                — {founderNote.authorName}
              </span>
              <span className="text-muted"> · {founderNote.authorRole}</span>
            </p>
          </div>

          <a
            href={founderNote.reelsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-11 shrink-0 rounded-full bg-surface hover:bg-paper border border-hairline px-4 text-[13px] font-semibold text-primary hover:text-sage transition-colors"
          >
            <PlayCircle className="h-4 w-4 text-sage shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{founderNote.reelsLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
