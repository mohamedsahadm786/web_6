import { useMemo, useState } from 'react';
import { PRODUCTS, type Product } from '@/data/products';
import ProductCard from './ProductCard';
import Reveal from './Reveal';

export type SortKey = 'popularity' | 'price-asc' | 'price-desc' | 'title';

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'popularity', label: 'Popularity' },
  { key: 'price-asc', label: 'Price ↑' },
  { key: 'price-desc', label: 'Price ↓' },
  { key: 'title', label: 'A–Z' },
];

function sortProducts(list: Product[], key: SortKey): Product[] {
  const copy = [...list];
  switch (key) {
    case 'price-asc':
      return copy.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    case 'price-desc':
      return copy.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    case 'title':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy.sort((a, b) => b.popularity - a.popularity);
  }
}

interface ProductGridProps {
  /** restrict to a category, or show all */
  category?: 'Peptides' | 'Peptide Blends' | 'All';
  showSort?: boolean;
}

/** Product grid with a sort control — shared by Home catalogue & Shop. */
export default function ProductGrid({
  category = 'All',
  showSort = true,
}: ProductGridProps) {
  const [sort, setSort] = useState<SortKey>('popularity');

  const items = useMemo(() => {
    const base =
      category === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category);
    return sortProducts(base, sort);
  }, [category, sort]);

  return (
    <div>
      {showSort && (
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-dim">
            {items.length} compounds
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="hidden font-mono text-[0.66rem] uppercase tracking-wider text-ink-dim sm:inline">
              Sort
            </span>
            {SORTS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSort(s.key)}
                className={`rounded-full border px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-wide transition-colors ${
                  sort === s.key
                    ? 'border-cyan/60 bg-cyan/10 text-cyan'
                    : 'border-line text-ink-soft hover:text-ink'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
        {items.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 0.07}>
            <ProductCard product={p} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
