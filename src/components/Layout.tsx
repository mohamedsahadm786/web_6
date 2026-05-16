import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLenis } from '@/hooks/useLenis';
import Header from './Header';
import Footer from './Footer';
import BottomNav from './BottomNav';
import CartDrawer from './CartDrawer';
import SearchOverlay from './SearchOverlay';
import Cursor from './Cursor';
import ScrollManager from './ScrollManager';
import WhatsappButton from './WhatsappButton';
import CookieBanner from './CookieBanner';

/** Global shell — mounts header/footer/nav/cart/overlays around every page. */
export default function Layout({ children }: { children: ReactNode }) {
  useLenis();
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <Cursor />
      <ScrollManager />
      <Header onSearch={() => setSearch(true)} />

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>

      <Footer />
      <BottomNav />
      <WhatsappButton />
      <CartDrawer />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
      <CookieBanner />
    </div>
  );
}
