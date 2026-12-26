import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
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
    <div className="divide-y divide-hairline border-y border-hairline">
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
                className="w-full min-h-[64px] py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-muted tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-[18px] sm:text-[20px] font-normal leading-snug text-primary group-hover:text-emerald transition-colors">
                    {item.question}
                  </span>
                </span>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline text-emerald shrink-0 transition-colors group-hover:border-emerald">
                  {isOpen ? (
                    <Minus className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <Plus className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-6 pl-8 sm:pl-9 pr-4"
            >
              <p className="text-[14.5px] leading-[1.8] text-secondary tabular-nums max-w-2xl">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
