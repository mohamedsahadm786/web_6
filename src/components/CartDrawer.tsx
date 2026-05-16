import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { price, whatsappLink, checkoutMessage } from '@/lib/format';
import Img from './Img';
import { IconClose, IconPlus, IconMinus, IconWhatsapp, IconFlask } from './icons';

export default function CartDrawer() {
  const { items, open, setOpen, count, subtotal, setQty, remove } = useCart();
  const freeShip = subtotal >= 200;
  const toFree = Math.max(0, 200 - subtotal);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] bg-bg/80 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[101] flex h-full w-[min(420px,100vw)] flex-col border-l border-line bg-bg-soft"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h3 className="font-display text-lg">Research Cart</h3>
                <p className="font-mono text-[0.66rem] uppercase tracking-wider text-ink-dim">
                  {count} {count === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft hover:border-cyan/50 hover:text-cyan"
              >
                <IconClose className="h-4 w-4" />
              </button>
            </div>

            {/* free-ship meter */}
            {count > 0 && (
              <div className="border-b border-line px-5 py-3">
                <p className="text-[0.78rem] text-ink-soft">
                  {freeShip ? (
                    <span className="text-lime">
                      ✓ Free express delivery unlocked
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <span className="font-semibold text-cyan">
                        {price(toFree)}
                      </span>{' '}
                      for free delivery
                    </>
                  )}
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan to-violet transition-all duration-500"
                    style={{ width: `${Math.min(100, (subtotal / 200) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full border border-line bg-surface text-cyan">
                    <IconFlask className="h-7 w-7" />
                  </div>
                  <p className="text-ink-soft">Your research cart is empty.</p>
                  <Link
                    to="/shop"
                    onClick={() => setOpen(false)}
                    className="btn btn-ghost"
                  >
                    Browse peptides
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((it) => (
                    <motion.li
                      key={it.slug}
                      layout
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      className="card-surface flex gap-3 p-3"
                    >
                      <Img
                        slot={`products/${it.slug}`}
                        alt={it.name}
                        wrapClass="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-bg-soft"
                        className="h-full w-full object-contain p-1.5"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/product/${it.slug}`}
                          onClick={() => setOpen(false)}
                          className="line-clamp-1 font-display text-sm text-ink hover:text-cyan"
                        >
                          {it.name}
                        </Link>
                        <p className="font-display text-sm text-cyan">
                          {price(it.price)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex items-center gap-1.5 rounded-full border border-line">
                            <button
                              onClick={() => setQty(it.slug, it.qty - 1)}
                              aria-label="Decrease"
                              className="grid h-7 w-7 place-items-center text-ink-soft hover:text-cyan"
                            >
                              <IconMinus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-5 text-center font-mono text-sm">
                              {it.qty}
                            </span>
                            <button
                              onClick={() => setQty(it.slug, it.qty + 1)}
                              aria-label="Increase"
                              className="grid h-7 w-7 place-items-center text-ink-soft hover:text-cyan"
                            >
                              <IconPlus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <button
                            onClick={() => remove(it.slug)}
                            className="ml-auto font-mono text-[0.66rem] uppercase tracking-wide text-ink-dim hover:text-rose"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* footer */}
            {items.length > 0 && (
              <div className="border-t border-line bg-bg px-5 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-soft">Subtotal</span>
                  <span className="font-display text-xl">{price(subtotal)}</span>
                </div>
                <p className="mt-1 text-[0.72rem] text-ink-dim">
                  Checkout completes over WhatsApp with our research team.
                </p>
                <a
                  href={whatsappLink(checkoutMessage(items))}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary mt-3 w-full"
                >
                  <IconWhatsapp className="h-5 w-5" />
                  Checkout via WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
