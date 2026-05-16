import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { img } from '@/lib/images';
import type { Product } from '@/data/products';
import Img from './Img';
import { IconShield, IconCheck } from './icons';

/** Product-page image gallery: main view, 4 thumbnails, floating proof badges. */
export default function ProductGallery({ product }: { product: Product }) {
  // candidate slots — gallery files first, fall back to the product image
  const slots = [
    `product-gallery/${product.slug}_1`,
    `product-gallery/${product.slug}_2`,
    `product-gallery/${product.slug}_3`,
    `product-gallery/${product.slug}_4`,
  ];
  const resolved = slots.filter((s) => img(s));
  const views = resolved.length ? resolved : [`products/${product.slug}`];
  const [active, setActive] = useState(0);

  return (
    <div className="relative">
      {/* main */}
      <div className="card-surface frame-glow relative aspect-square overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(65% 60% at 50% 36%, rgb(var(--cyan)/0.16), transparent 72%)',
          }}
        />
        <div className="hex-grid absolute inset-0 opacity-40" />

        <AnimatePresence mode="wait">
          <motion.div
            key={views[active]}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Img
              slot={views[active]}
              alt={product.name}
              wrapClass="absolute inset-0"
              className="h-full w-full object-contain p-8"
              eager
              label={product.name}
            />
          </motion.div>
        </AnimatePresence>

        {/* floating proof badges */}
        <div className="absolute right-4 top-4 animate-float">
          <div className="glass flex items-center gap-2 rounded-full px-3 py-1.5">
            <IconShield className="h-4 w-4 text-cyan" />
            <span className="font-mono text-[0.62rem] tracking-wide text-ink">
              {product.purity} purity
            </span>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 animate-float-slow">
          <div className="glass flex items-center gap-2 rounded-full px-3 py-1.5">
            <IconCheck className="h-4 w-4 text-lime" />
            <span className="font-mono text-[0.62rem] tracking-wide text-ink">
              cGMP verified batch
            </span>
          </div>
        </div>

        <span className="absolute left-4 top-4 chip border-line/80 bg-bg/90">
          {product.dose}
        </span>
      </div>

      {/* thumbnails */}
      {views.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {views.map((v, i) => (
            <button
              key={v}
              onClick={() => setActive(i)}
              aria-label={`View ${i + 1}`}
              className={`relative aspect-square overflow-hidden rounded-xl border bg-bg-soft transition-all duration-300 ${
                active === i
                  ? 'border-cyan/70 glow-cyan'
                  : 'border-line opacity-60 hover:opacity-100'
              }`}
            >
              <Img
                slot={v}
                alt={`${product.name} view ${i + 1}`}
                wrapClass="absolute inset-0"
                className="h-full w-full object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
