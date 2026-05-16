import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IconPlus } from './icons';
import type { Faq } from '@/data/faqs';

/** Expandable Q&A list. */
export default function Accordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="group">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center gap-5 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-mono text-xs text-cyan/70">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={`flex-1 font-display text-lg transition-colors ${
                  isOpen ? 'text-cyan' : 'text-ink group-hover:text-ink'
                }`}
              >
                {item.q}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-glide ${
                  isOpen
                    ? 'rotate-[135deg] border-cyan/60 bg-cyan/10 text-cyan'
                    : 'border-line text-ink-soft'
                }`}
              >
                <IconPlus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 pl-9 text-[0.97rem] leading-relaxed text-ink-soft">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
