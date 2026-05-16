import { NavLink } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { IconAtom, IconFlask, IconUser, IconCart, IconMail } from './icons';

const ITEMS = [
  { to: '/', label: 'Home', Icon: IconAtom, end: true },
  { to: '/shop', label: 'Shop', Icon: IconFlask, end: false },
  { to: '/about', label: 'About', Icon: IconUser, end: false },
  { to: '/contact', label: 'Contact', Icon: IconMail, end: false },
];

/** Floating glass bottom navigation — mobile / tablet only. */
export default function BottomNav() {
  const { count, setOpen } = useCart();

  return (
    <nav className="fixed inset-x-0 bottom-3 z-[58] flex justify-center px-4 lg:hidden">
      <div className="glass flex items-center gap-1 rounded-full p-1.5 shadow-2xl shadow-black/50">
        {ITEMS.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-full px-4 py-2 transition-colors ${
                isActive ? 'bg-cyan/15 text-cyan' : 'text-ink-soft'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span className="font-mono text-[0.55rem] uppercase tracking-wider">
              {label}
            </span>
          </NavLink>
        ))}
        <button
          onClick={() => setOpen(true)}
          aria-label="Open cart"
          className="relative flex flex-col items-center gap-0.5 rounded-full px-4 py-2 text-ink-soft"
        >
          <IconCart className="h-5 w-5" />
          <span className="font-mono text-[0.55rem] uppercase tracking-wider">
            Cart
          </span>
          {count > 0 && (
            <span className="absolute right-2 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-cyan px-1 font-mono text-[0.55rem] font-semibold text-bg">
              {count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
