import { useEffect, useId, useState, type ReactNode } from 'react';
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

const EXIT_DURATION_MS = 210;

export default function ResponsiveSheet({
  isOpen,
  onClose,
  title,
  eyebrow,
  children,
  footer,
}: ResponsiveSheetProps) {
  const titleId = useId();
  const [rendered, setRendered] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setClosing(false);
      return;
    }

    if (!rendered) return;
    setClosing(true);
    const timer = window.setTimeout(() => {
      setRendered(false);
      setClosing(false);
    }, EXIT_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen, rendered]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!rendered || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className={`fixed inset-0 bg-[#22312A]/30 backdrop-blur-xs ${
          closing ? 'animate-sheet-backdrop-out' : 'animate-sheet-backdrop'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`fixed inset-x-0 bottom-0 max-h-[86dvh] rounded-t-[28px] md:inset-x-auto md:inset-y-0 md:right-0 md:max-h-none md:w-full md:max-w-[460px] md:rounded-t-none md:rounded-l-[24px] bg-paper shadow-[var(--shadow-sheet)] flex flex-col overflow-hidden ${
          closing ? 'animate-sheet-panel-out' : 'animate-sheet-panel'
        }`}
      >
        <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
          <span className="w-10 h-1 rounded-full bg-handle" aria-hidden="true" />
        </div>

        <div className="px-5 sm:px-7 pt-4 pb-4 md:pt-7 border-b border-hairline bg-paper flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            {eyebrow && (
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-emerald mb-1.5">
                {eyebrow}
              </p>
            )}
            <h3
              id={titleId}
              className="font-serif text-[22px] sm:text-[26px] font-normal leading-snug text-primary"
            >
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-hairline bg-white hover:bg-emerald hover:border-emerald hover:text-white active:scale-95 text-primary transition-all shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-7 bg-paper">{children}</div>

        {footer && (
          <div className="px-5 sm:px-7 pt-4 pb-[calc(1.1rem+env(safe-area-inset-bottom))] border-t border-hairline bg-white shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
