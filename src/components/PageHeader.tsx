import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import MoleculeField from './MoleculeField';
import { NAV } from '@/lib/constants';

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}

/** Compact hero band for inner pages, with a breadcrumb. */
export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  const { pathname } = useLocation();
  const current = NAV.find((n) => n.to === pathname);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="hex-grid absolute inset-0 opacity-50" />
      <MoleculeField className="-z-0" density={14000} opacity={0.85} />
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 animate-aurora rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle,rgb(var(--cyan)/0.3),transparent 65%)' }}
      />

      <div className="shell relative py-14 md:py-20">
        <motion.nav
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-dim"
        >
          <Link to="/" className="hover:text-cyan">
            Home
          </Link>
          <span className="text-cyan/50">/</span>
          <span className="text-cyan">{current?.label ?? 'Page'}</span>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-3 max-w-3xl text-balance text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.03]">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-xl text-[1.04rem] leading-relaxed text-ink-soft">
              {intro}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
