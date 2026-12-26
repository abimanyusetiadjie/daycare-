import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export interface ResponsiveSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  footer?: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export default function ResponsiveSheet({
  isOpen,
  onClose,
  title,
  eyebrow,
  children,
  footer,
}: ResponsiveSheetProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !panelRef.current.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !panelRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end"
      role="presentation"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-sheet-backdrop fixed inset-0 bg-[#0D3B2A]/45 backdrop-blur-[2px] cursor-pointer"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-sheet-panel fixed inset-x-0 bottom-0 z-10 flex max-h-[88dvh] w-full flex-col rounded-t-[28px] bg-white border-t border-hairline shadow-sheet md:inset-y-0 md:left-auto md:right-0 md:h-dvh md:max-h-dvh md:max-w-lg md:rounded-l-[28px] md:rounded-tr-none md:border-t-0 md:border-l"
      >
        <div className="flex justify-center pt-3 pb-1 md:hidden" aria-hidden="true">
          <span className="h-1.5 w-11 rounded-full bg-handle" />
        </div>

        <div className="flex items-start justify-between gap-3 border-b border-hairline bg-mint-soft/75 px-6 pt-3 pb-4 md:pt-6 md:rounded-tl-[28px]">
          <div className="min-w-0 space-y-1.5">
            {eyebrow && (
              <p className="inline-flex items-center rounded-full bg-mint px-3 py-1 text-[10.5px] uppercase tracking-[0.12em] font-bold text-emerald">
                {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className="font-serif text-[21px] md:text-[24px] leading-[1.25] tracking-[-0.015em] text-primary"
            >
              {title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center -mr-2 -mt-1 rounded-full text-emerald/75 hover:bg-mint hover:text-emerald transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5 bg-white">
          {children}
        </div>

        {footer && (
          <div className="shrink-0 border-t border-hairline bg-paper px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:rounded-bl-[28px]">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
