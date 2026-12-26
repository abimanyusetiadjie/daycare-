import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../data/types';

export interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-2xl border bg-white transition-all ${
              isOpen
                ? 'border-emerald/35 shadow-[0_8px_28px_rgba(20,83,60,0.08)]'
                : 'border-hairline shadow-xs hover:border-emerald/25'
            }`}
          >
            <h3 className="font-sans">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full min-h-[60px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="flex items-start gap-3.5">
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold tabular-nums shrink-0 mt-0.5 transition-colors ${
                      isOpen ? 'bg-emerald text-white' : 'bg-mint-soft text-emerald'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="text-[14.5px] sm:text-[15.5px] font-semibold leading-snug text-primary pt-0.5">
                    {item.question}
                  </span>
                </span>
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors ${
                    isOpen ? 'bg-coral-soft text-coral' : 'bg-paper text-secondary'
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 sm:px-6 pb-5 pt-0.5"
            >
              <p className="pl-10 text-[14.5px] leading-relaxed text-secondary tabular-nums">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
