import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { PRODUCTS } from '@/data/products';
import { price } from '@/lib/format';
import Img from './Img';
import { IconSearch, IconClose, IconArrow } from './icons';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const SUGGEST = ['Retatrutide', 'Tirzepatide', 'BPC-157', 'NAD+', 'Blends'];

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [q, setQ] = useState('');

  useEffect(() => {
    if (open) setQ('');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.short.toLowerCase().includes(term) ||
        p.family.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term),
    );
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-bg/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -28, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mt-[12vh] w-[min(640px,92vw)]"
          >
            <div className="glass overflow-hidden rounded-2xl">
              <div className="flex items-center gap-3 border-b border-line px-5 py-4">
                <IconSearch className="h-5 w-5 text-cyan" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search peptides, blends, research families…"
                  className="flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-dim"
                />
                <button
                  onClick={onClose}
                  aria-label="Close search"
                  className="grid h-8 w-8 place-items-center rounded-full text-ink-soft hover:text-cyan"
                >
                  <IconClose className="h-4 w-4" />
                </button>
              </div>

              {!q && (
                <div className="flex flex-wrap gap-2 px-5 pt-4">
                  {SUGGEST.map((s) => (
                    <button
                      key={s}
                      onClick={() => setQ(s)}
                      className="chip hover:border-cyan/50 hover:text-cyan"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div className="max-h-[46vh] overflow-y-auto p-3">
                {results.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-ink-dim">
                    No peptides match “{q}”.
                  </p>
                ) : (
                  results.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/product/${p.slug}`}
                      onClick={onClose}
                      className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-surface"
                    >
                      <Img
                        slot={`products/${p.slug}`}
                        alt={p.name}
                        wrapClass="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-bg-soft"
                        className="h-full w-full object-contain p-1.5"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[0.98rem] text-ink group-hover:text-cyan">
                          {p.name}
                        </p>
                        <p className="font-mono text-[0.66rem] uppercase tracking-wide text-ink-dim">
                          {p.category}
                        </p>
                      </div>
                      <span className="font-display text-sm text-ink-soft">
                        {price(p.price)}
                      </span>
                      <IconArrow className="h-4 w-4 -translate-x-2 text-cyan opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
