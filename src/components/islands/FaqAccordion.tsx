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
    <div className="divide-y divide-hairline border-y border-hairline bg-white">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="font-sans">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-cream/60 transition-colors cursor-pointer"
              >
                <span className="flex items-start gap-3.5">
                  <span className="text-xs font-semibold text-gold tabular-nums mt-0.5 shrink-0">
                    0{index + 1}
                  </span>
                  <span className="text-[14.5px] sm:text-[15.5px] font-medium leading-snug text-emerald">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-gold transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 sm:px-6 pb-5 pt-0.5"
            >
              <p className="pl-7 text-[14.5px] leading-relaxed text-secondary tabular-nums">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
