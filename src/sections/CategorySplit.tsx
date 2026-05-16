import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/data/products';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import Img from '@/components/Img';
import { IconArrow } from '@/components/icons';

const CARDS = [
  {
    cat: 'Peptides',
    title: 'Peptides',
    text: 'Single-compound research pens — metabolic, longevity and energy-balance work.',
    to: '/shop?cat=Peptides',
    glow: 'rgb(var(--cyan)/0.3)',
  },
  {
    cat: 'Peptide Blends',
    title: 'Peptide Blends',
    text: 'Co-formulated multi-peptide pens at fixed ratios for recovery and regenerative study.',
    to: '/shop?cat=Peptide+Blends',
    glow: 'rgb(var(--rose)/0.3)',
  },
] as const;

/** Two-box category split — mirrors the corepeptides secondary marketing row. */
export default function CategorySplit() {
  return (
    <section className="shell section-pad">
      <div className="grid gap-5 md:grid-cols-2">
        {CARDS.map((c, i) => {
          const hero = PRODUCTS.find((p) => p.category === c.cat);
          const count = PRODUCTS.filter((p) => p.category === c.cat).length;
          return (
            <Reveal key={c.cat} delay={i * 0.12}>
              <TiltCard max={7} className="h-full">
                <Link
                  to={c.to}
                  className="card-surface frame-glow group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden p-7"
                >
                  <div
                    className="absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: c.glow }}
                  />
                  <Img
                    slot={hero ? `products/${hero.slug}` : ''}
                    alt={c.title}
                    wrapClass="absolute -right-6 bottom-0 h-44 w-44 opacity-70 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6"
                    className="h-full w-full object-contain"
                  />
                  <div className="relative">
                    <span className="chip border-line bg-bg/80">
                      {count} compounds
                    </span>
                    <h3 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.4rem)] text-ink">
                      {c.title}
                    </h3>
                    <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-ink-soft">
                      {c.text}
                    </p>
                  </div>
                  <span className="relative mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                    Shop now
                    <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
