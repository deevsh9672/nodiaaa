import React, { useState } from "react";

export interface FaqEntry {
  question: string;
  answer: string;
}

export function FaqAccordion({
  items,
  defaultOpenIndex = -1,
}: {
  items: FaqEntry[];
  defaultOpenIndex?: number;
}) {
  const [openIdx, setOpenIdx] = useState<number>(defaultOpenIndex);

  return (
    <div className="faq-accordion-wrap">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div className={`faq-card${isOpen ? " open" : ""}`} key={idx}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              <span className="faq-icon">+</span>
            </button>
            <div className="faq-panel" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
