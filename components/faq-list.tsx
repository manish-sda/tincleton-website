"use client";

import { useId, useState } from "react";
import type { Faq } from "@/content/types";
import { Icon } from "./icons";

/** One answer open at a time. Closed answers stay in the HTML so search engines can read them. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left font-heading text-[17px] font-semibold leading-7 text-ink lg:text-xl"
              >
                {f.question}
                <span className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-500 group-hover:bg-sun ${isOpen ? "bg-sun" : "bg-sand"}`}>
                  <Icon name="arrowDown" className={`size-3 transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`} />
                </span>
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} inert={!isOpen} className={`grid transition-[grid-template-rows,opacity] duration-[600ms] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden"><p className="pb-7 pr-14 leading-[1.9]">{f.answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
