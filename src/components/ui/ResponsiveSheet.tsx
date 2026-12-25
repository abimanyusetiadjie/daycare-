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
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-sheet-backdrop fixed inset-0 bg-[#2B2A28]/35 cursor-pointer"
      />

      {/* Sheet / Side Drawer Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-sheet-panel fixed inset-x-0 bottom-0 z-10 flex max-h-[82dvh] w-full flex-col rounded-t-3xl bg-white border-t border-hairline shadow-sheet md:inset-y-0 md:left-auto md:right-0 md:h-dvh md:max-h-dvh md:max-w-md md:rounded-none md:border-t-0 md:border-l"
      >
        {/* Mobile Drag Handle */}
        <div className="flex justify-center pt-3 pb-1 md:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-handle" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-hairline px-5 pt-2 pb-4 md:pt-5">
          <div className="min-w-0 space-y-1">
            {eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.08em] font-semibold text-sage">
                {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className="font-serif text-[20px] md:text-[22px] leading-[1.25] tracking-[-0.015em] text-primary"
            >
              {title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center -mr-2 -mt-1 rounded-full text-secondary hover:bg-subtle hover:text-primary transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          {children}
        </div>

        {/* Optional Sticky Footer */}
        {footer && (
          <div className="shrink-0 border-t border-hairline bg-paper px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
