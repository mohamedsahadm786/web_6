import { Link } from 'react-router-dom';
import type { Product, Tint } from '@/data/products';
import { price } from '@/lib/format';
import { useCart } from '@/context/CartContext';
import Img from './Img';
import Stars from './Stars';
import TiltCard from './TiltCard';
import { IconArrow, IconCart } from './icons';

const tintGlow: Record<Tint, string> = {
  cyan: 'rgb(var(--cyan)/0.32)',
  violet: 'rgb(var(--violet)/0.32)',
  lime: 'rgb(var(--lime)/0.3)',
  amber: 'rgb(var(--amber)/0.3)',
  rose: 'rgb(var(--rose)/0.32)',
};

const tintText: Record<Tint, string> = {
  cyan: 'text-cyan',
  violet: 'text-violet',
  lime: 'text-lime',
  amber: 'text-amber',
  rose: 'text-rose',
};

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add } = useCart();
  const onSale = product.compareAt != null;

  return (
    <TiltCard className="group relative h-full" max={7}>
      <div className="card-surface frame-glow relative flex h-full flex-col overflow-hidden">
        {/* media */}
        <Link
          to={`/product/${product.slug}`}
          className="relative block aspect-square overflow-hidden bg-bg-soft"
        >
          <div
            className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(70% 65% at 50% 38%, ${tintGlow[product.tint]}, transparent 72%)`,
            }}
          />
          <Img
            slot={`products/${product.slug}`}
            alt={product.name}
            wrapClass="absolute inset-0"
            className="h-full w-full object-contain p-5 transition-transform duration-[700ms] ease-glide group-hover:scale-[1.09] group-hover:-rotate-2"
            label={product.name}
          />

          {/* corner badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            <span className="chip border-line/80 bg-bg/90 backdrop-blur">
              {product.dose}
            </span>
            {onSale && (
              <span className="chip border-rose/50 bg-rose/15 text-rose">
                Sale
              </span>
            )}
          </div>

          <span className="absolute right-3 top-3 font-mono text-[0.6rem] text-ink-dim">
            {String(index + 1).padStart(2, '0')}
          </span>
        </Link>

        {/* body */}
        <div className="flex flex-1 flex-col p-5">
          <span className={`font-mono text-[0.62rem] uppercase tracking-[0.18em] ${tintText[product.tint]}`}>
            {product.short}
          </span>
          <Link to={`/product/${product.slug}`} className="mt-1.5">
            <h3 className="font-display text-[1.2rem] leading-tight text-ink transition-colors group-hover:text-cyan">
              {product.name}
            </h3>
          </Link>

          <div className="mt-2 flex items-center gap-2">
            <Stars value={product.rating} size={12} />
            <span className="font-mono text-[0.66rem] text-ink-dim">
              {product.rating.toFixed(1)} · {product.reviews}
            </span>
          </div>

          <p className="mt-3 line-clamp-2 text-[0.86rem] leading-relaxed text-ink-soft">
            {product.blurb}
          </p>

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div className="flex flex-col">
              {onSale && (
                <span className="font-mono text-[0.7rem] text-ink-dim line-through">
                  {price(product.compareAt!)}
                </span>
              )}
              <span className="font-display text-xl text-ink">
                {price(product.price)}
              </span>
            </div>

            <button
              onClick={() =>
                add({ slug: product.slug, name: product.name, price: product.price })
              }
              aria-label={`Add ${product.name} to cart`}
              className="group/btn relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-bg-soft text-ink transition-colors hover:border-cyan/60 hover:text-cyan"
            >
              <IconCart className="h-[18px] w-[18px] transition-transform duration-300 group-hover/btn:-translate-y-7" />
              <IconArrow className="absolute h-[18px] w-[18px] translate-y-7 transition-transform duration-300 group-hover/btn:translate-y-0" />
            </button>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
