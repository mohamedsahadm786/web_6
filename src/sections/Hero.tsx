import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { gsap } from '@/lib/gsap';
import { PRODUCTS } from '@/data/products';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import Img from '@/components/Img';
import MoleculeField from '@/components/MoleculeField';
import TiltCard from '@/components/TiltCard';
import Magnetic from '@/components/Magnetic';
import { IconArrow, IconArrowDown, IconShield, IconFlask } from '@/components/icons';

const word = {
  hidden: { opacity: 0, y: '0.5em', filter: 'blur(10px)' },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, delay: 0.15 + i * 0.085, ease: [0.22, 1, 0.36, 1] },
  }),
};

const HEADLINE = ['Engineered', 'peptides', 'for', 'precise', 'research.'];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const strip = PRODUCTS.slice(0, 5);

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.hero-bg-layer', {
        yPercent: 24,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-product', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 1.4 },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden">
      {/* background layers */}
      <div className="hero-bg-layer pointer-events-none absolute inset-0 -z-10">
        <div className="hex-grid absolute inset-0 opacity-50" />
        <div
          className="absolute -left-32 -top-24 h-[36rem] w-[36rem] animate-aurora rounded-full opacity-60 blur-3xl"
          style={{ background: 'radial-gradient(circle,rgb(var(--cyan)/0.3),transparent 65%)' }}
        />
        <div
          className="absolute -right-32 top-20 h-[34rem] w-[34rem] animate-float-slow rounded-full opacity-60 blur-3xl"
          style={{ background: 'radial-gradient(circle,rgb(var(--violet)/0.34),transparent 65%)' }}
        />
      </div>
      <MoleculeField className="-z-10" density={11000} />

      <div className="shell relative grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        {/* copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="chip mb-6 border-cyan/30 bg-cyan/10 text-cyan"
          >
            <span className="h-1.5 w-1.5 animate-pulseglow rounded-full bg-cyan" />
            cGMP-certified · 99%+ verified purity
          </motion.div>

          <h1 className="text-[clamp(2.7rem,6.4vw,5rem)] leading-[1.02]">
            {HEADLINE.map((w, i) => (
              <motion.span
                key={w}
                custom={i}
                variants={word}
                initial="hidden"
                animate="show"
                className={`mr-[0.22em] inline-block ${
                  w === 'precise' ? 'text-grad' : 'text-ink'
                }`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink-soft"
          >
            ALLUVI HEALTHCARE supplies the highest-quality research peptides and
            blends — synthesised in cGMP facilities and verified on every batch
            by independent analytics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link to="/shop" className="btn btn-primary">
                Buy Peptides <IconArrow className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.2}>
              <Link to="/about" className="btn btn-ghost">
                Why ALLUVI
              </Link>
            </Magnetic>
          </motion.div>

          {/* mini trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-9 flex flex-wrap gap-x-7 gap-y-3"
          >
            {[
              { Icon: IconShield, t: 'HPLC + mass-spec released' },
              { Icon: IconFlask, t: '8 research-grade compounds' },
            ].map(({ Icon, t }) => (
              <span key={t} className="flex items-center gap-2 text-sm text-ink-soft">
                <Icon className="h-4 w-4 text-cyan" /> {t}
              </span>
            ))}
          </motion.div>
        </div>

        {/* product showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 14 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.45, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="hero-product relative"
        >
          <TiltCard max={11} className="relative">
            <div className="card-surface frame-glow relative aspect-[4/5] overflow-hidden">
              <div className="hex-grid absolute inset-0 opacity-50" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(60% 55% at 50% 40%,rgb(var(--cyan)/0.22),transparent 72%)',
                }}
              />
              {/* scanline */}
              <div className="absolute inset-x-0 -top-1/2 h-1/2 animate-scan bg-gradient-to-b from-transparent via-cyan/20 to-transparent" />

              <Img
                slot="hero/home-hero-product-image"
                alt="ALLUVI research peptide pen"
                wrapClass="absolute inset-0"
                className="h-full w-full object-contain p-8"
                eager
                label="ALLUVI peptide"
              />

              {/* floating stat tiles */}
              <div className="absolute left-4 top-4 animate-float">
                <div className="glass rounded-xl px-3 py-2">
                  <p className="font-display text-lg text-cyan">99.4%</p>
                  <p className="font-mono text-[0.55rem] uppercase tracking-wider text-ink-dim">
                    peak purity
                  </p>
                </div>
              </div>
              <div className="absolute bottom-5 right-4 animate-float-slow">
                <div className="glass rounded-xl px-3 py-2">
                  <p className="font-display text-lg text-violet">2–8°C</p>
                  <p className="font-mono text-[0.55rem] uppercase tracking-wider text-ink-dim">
                    cold-chain
                  </p>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* product strip */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="shell relative pb-12"
      >
        <div className="card-surface flex items-center gap-3 overflow-x-auto p-3 no-scrollbar">
          <span className="shrink-0 pl-2 pr-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-dim">
            Featured →
          </span>
          {strip.map((p) => (
            <Link
              key={p.slug}
              to={`/product/${p.slug}`}
              className="group flex shrink-0 items-center gap-3 rounded-xl border border-line bg-bg-soft px-3 py-2 transition-colors hover:border-cyan/50"
            >
              <Img
                slot={`products/${p.slug}`}
                alt={p.name}
                wrapClass="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-bg"
                className="h-full w-full object-contain p-1"
              />
              <span className="whitespace-nowrap text-sm text-ink-soft group-hover:text-cyan">
                {p.name}
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a href="#catalog" className="flex flex-col items-center gap-1.5 text-ink-dim">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em]">
              Scroll
            </span>
            <IconArrowDown className="h-4 w-4 animate-float text-cyan" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
