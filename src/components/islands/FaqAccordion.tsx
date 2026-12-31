import { useState } from 'react';
import { Plus } from 'lucide-react';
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
                  className="w-full min-h-[72px] py-6 sm:py-7 flex items-center justify-between gap-5 text-left cursor-pointer group"
                >
                  <span className="flex items-baseline gap-4 sm:gap-5">
                    <span className="text-xs font-medium tracking-[0.12em] text-muted tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-[19px] sm:text-[22px] font-normal leading-snug text-primary group-hover:text-emerald transition-colors">
                      {item.question}
                    </span>
                  </span>
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full border shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'border-emerald bg-mint text-emerald'
                        : 'border-hairline text-emerald group-hover:border-emerald'
                    }`}
                  >
                    <Plus
                      className={`w-4 h-4 transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </h3>

              {/* Silky Smooth CSS Grid Accordion Expand/Collapse */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-7 pl-9 sm:pl-10 pr-4 text-[15.5px] leading-[1.85] text-secondary tabular-nums max-w-2xl">
                    {item.answer}
                  </p>
                </div>
              </div>
          </div>
        );
      })}
    </div>
  );
}
