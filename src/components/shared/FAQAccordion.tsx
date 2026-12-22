"use client";

import React, { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQItem } from "@/types/content";

interface FAQAccordionProps {
  items: FAQItem[];
  allowMultiple?: boolean;
}

export function FAQAccordion({ items, allowMultiple = false }: FAQAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(items[0] ? [items[0].id] : []);
  const baseId = useId();

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  }

  return (
    <div className="faq-list">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div key={item.id} className="faq-item">
            <h3>
              <button
                id={triggerId}
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="faq-panel"
            >
              <p className="type-body measure">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
