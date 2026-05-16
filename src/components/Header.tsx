import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { NAV, PROMO } from '@/lib/constants';
import { useScrolled } from '@/hooks/useScrolled';
import { useCart } from '@/context/CartContext';
import Logo from './Logo';
import Magnetic from './Magnetic';
import MarqueeRow from './MarqueeRow';
import { IconCart, IconSearch, IconUser, IconMenu, IconClose } from './icons';

export default function Header({ onSearch }: { onSearch: () => void }) {
  const scrolled = useScrolled(30);
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);

  return (
    <>
      {/* promo ticker */}
      <div className="relative z-[60] border-b border-line bg-bg-soft py-1.5">
        <MarqueeRow
          speed="46s"
          items={PROMO.map((p) => (
            <span className="font-mono text-[0.66rem] tracking-[0.1em] text-ink-soft">
              {p}
            </span>
          ))}
          sep={<span className="text-cyan/50">●</span>}
        />
      </div>

      <header
        className={`sticky top-0 z-[60] transition-all duration-500 ease-glide ${
          scrolled
            ? 'border-b border-line bg-bg/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-6">
          <Link to="/" aria-label="ALLUVI home" data-cursor>
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-cyan'
                      : 'text-ink-soft hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-cyan/30 bg-cyan/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onSearch}
              aria-label="Search"
              className="grid h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-cyan"
            >
              <IconSearch />
            </button>
            <button
              aria-label="Account"
              className="hidden h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-cyan sm:grid"
            >
              <IconUser />
            </button>

            <Magnetic strength={0.25}>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open cart"
                className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                <IconCart />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-br from-cyan to-violet px-1 font-mono text-[0.6rem] font-semibold text-bg"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </Magnetic>

            <button
              onClick={() => setMenu((m) => !m)}
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
            >
              {menu ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {menu && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden"
            >
              <div className="shell flex flex-col py-3">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMenu(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-line/60 py-3.5 font-display text-lg ${
                          isActive ? 'text-cyan' : 'text-ink'
                        }`
                      }
                    >
                      {item.label}
                      <span className="font-mono text-xs text-ink-dim">
                        0{i + 1}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
