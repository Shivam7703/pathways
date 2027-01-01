"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuPlus } from "react-icons/lu";

export type Faq = { q: string; a: string };

type Props = { items?: Faq[]; defaultOpen?: number | null };

// Reusable: <FaqAccordion items={[{ q: "...", a: "..." }]} />
export default function FaqAccordion({ items = [], defaultOpen = 0 }: Props) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <div className="space-y-3">
      {items.map(({ q, a }, i) => {
        const isOpen = open === i;
        return (
          <div key={q} className={`rounded-xl border bg-white ${isOpen ? "border-[#b91c2e]/40" : "border-slate-200"}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-[#0b2344]"
              >
                {q}
                <LuPlus aria-hidden="true" className={`size-5 shrink-0 text-[#b91c2e] transition-transform ${isOpen ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 leading-7 text-slate-600">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}