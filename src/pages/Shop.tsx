import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { DISCLAIMER } from '@/lib/constants';
import { CATEGORIES } from '@/data/products';
import PageHeader from '@/components/PageHeader';
import ProductGrid from '@/components/ProductGrid';
import { IconShield } from '@/components/icons';

type Filter = 'All' | 'Peptides' | 'Peptide Blends';

export default function Shop() {
  const [params] = useSearchParams();
  const initial = (params.get('cat') as Filter) || 'All';
  const [filter, setFilter] = useState<Filter>(
    ['Peptides', 'Peptide Blends'].includes(initial) ? initial : 'All',
  );

  const filters: Filter[] = ['All', ...CATEGORIES];

  return (
    <>
      <PageHeader
        eyebrow="The Catalogue"
        title={
          <>
            Peptides <span className="text-grad">for sale</span>
          </>
        }
        intro="Pen-calibrated, cGMP-synthesised research compounds — each released against independent HPLC and mass-spectrometry analytics."
      />

      <section className="shell section-pad">
        {/* category pills */}
        <div className="mb-7 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                filter === f
                  ? 'border-cyan/60 text-cyan'
                  : 'border-line text-ink-soft hover:text-ink'
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="shop-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-cyan/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {f}
            </button>
          ))}
        </div>

        <ProductGrid category={filter} />

        {/* disclaimer strip */}
        <div className="mt-12 flex items-start gap-3 rounded-2xl border border-amber/30 bg-amber/[0.06] p-5">
          <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
          <p className="text-[0.82rem] leading-relaxed text-ink-soft">
            <span className="font-mono uppercase tracking-wider text-amber">
              Research use only —{' '}
            </span>
            {DISCLAIMER}
          </p>
        </div>
      </section>
    </>
  );
}
