import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../data/types';

export interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="rounded-2xl bg-surface border border-hairline divide-y divide-hairline overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="font-sans">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-3 min-h-11 px-4 sm:px-5 py-2.5 sm:py-3.5 text-left hover:bg-paper/70 transition-colors cursor-pointer"
              >
                <span className="text-[13.5px] sm:text-[15px] font-semibold leading-snug text-primary">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4.5 w-4.5 shrink-0 text-sage transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 pb-4 pt-0.5 text-[14px] leading-[1.65] text-secondary tabular-nums"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
