import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { getProduct, relatedProducts } from '@/data/products';
import { productFaqs } from '@/data/faqs';
import { REVIEWS } from '@/data/reviews';
import { price, whatsappLink } from '@/lib/format';
import { BRAND } from '@/lib/constants';
import { useCart } from '@/context/CartContext';
import { useScrolled } from '@/hooks/useScrolled';
import ProductGallery from '@/components/ProductGallery';
import ProductCard from '@/components/ProductCard';
import Accordion from '@/components/Accordion';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import Stars from '@/components/Stars';
import Magnetic from '@/components/Magnetic';
import Logo from '@/components/Logo';
import {
  IconCart,
  IconWhatsapp,
  IconCheck,
  IconShield,
  IconTruck,
  IconArrow,
  IconStar,
  IconAtom,
  IconPlus,
  IconMinus,
} from '@/components/icons';

export default function ProductPage() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  const scrolled = useScrolled(620);
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <section className="shell flex min-h-[60vh] flex-col items-center justify-center text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full border border-line bg-bg-soft text-cyan">
          <IconAtom className="h-9 w-9 animate-spin-slow" />
        </span>
        <h1 className="mt-6 font-display text-3xl">Compound not found</h1>
        <p className="mt-2 text-ink-soft">
          That research peptide isn’t in our catalogue.
        </p>
        <Link to="/shop" className="btn btn-primary mt-6">
          Back to catalogue <IconArrow className="h-4 w-4" />
        </Link>
      </section>
    );
  }

  const related = relatedProducts(slug);
  const faqs = productFaqs(product.name);
  const onSale = product.compareAt != null;

  function addToCart() {
    add(
      { slug: product!.slug, name: product!.name, price: product!.price },
      qty,
    );
  }

  return (
    <>
      {/* sticky add-to-cart bar */}
      <motion.div
        initial={false}
        animate={{ y: scrolled ? 0 : -90, opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[55] border-b border-line bg-bg/90 backdrop-blur-xl"
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden font-display text-base text-ink sm:block">
              {product.name}
            </span>
            <span className="font-display text-lg text-cyan">
              {price(product.price)}
            </span>
          </div>
          <button onClick={addToCart} className="btn btn-primary py-2.5">
            <IconCart className="h-4 w-4" /> Add to cart
          </button>
        </div>
      </motion.div>

      {/* breadcrumb */}
      <div className="shell pt-8">
        <nav className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-dim">
          <Link to="/" className="hover:text-cyan">Home</Link>
          <span className="text-cyan/50">/</span>
          <Link to="/shop" className="hover:text-cyan">Catalogue</Link>
          <span className="text-cyan/50">/</span>
          <span className="text-cyan">{product.name}</span>
        </nav>
      </div>

      {/* main */}
      <section className="shell grid gap-10 py-8 lg:grid-cols-2 lg:py-12">
        <Reveal dir="right">
          <ProductGallery product={product} />
        </Reveal>

        <Reveal dir="left" delay={0.08}>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip border-cyan/40 bg-cyan/10 text-cyan">
                {product.category}
              </span>
              <span className="chip">{product.family}</span>
              {onSale && (
                <span className="chip border-rose/50 bg-rose/15 text-rose">
                  On sale
                </span>
              )}
            </div>

            <h1 className="mt-4 text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
              {product.name}
            </h1>
            <p className="mt-1.5 font-mono text-sm uppercase tracking-[0.14em] text-violet">
              {product.short}
            </p>

            <div className="mt-3 flex items-center gap-3">
              <Stars value={product.rating} />
              <span className="font-mono text-xs text-ink-soft">
                {product.rating.toFixed(1)} · {product.reviews} research reviews
              </span>
            </div>

            <p className="mt-5 text-[1rem] leading-relaxed text-ink-soft">
              {product.description[0]}
            </p>

            {/* price + qty */}
            <div className="mt-6 flex flex-wrap items-end gap-5">
              <div>
                {onSale && (
                  <span className="font-mono text-sm text-ink-dim line-through">
                    {price(product.compareAt!)}
                  </span>
                )}
                <p className="font-display text-[2.4rem] leading-none text-grad">
                  {price(product.price)}
                </p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-line bg-bg-soft p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:text-cyan"
                >
                  <IconMinus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-display text-lg">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:text-cyan"
                >
                  <IconPlus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <button
                  onClick={() => {
                    addToCart();
                  }}
                  className="btn btn-primary"
                >
                  <IconCart className="h-4 w-4" /> Add to cart
                </button>
              </Magnetic>
              <button
                onClick={() => {
                  addToCart();
                  setOpen(true);
                }}
                className="btn btn-ghost"
              >
                Buy now
              </button>
              <a
                href={whatsappLink(
                  `Hello ${BRAND.name}, I'd like to enquire about ${product.name}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <IconWhatsapp className="h-5 w-5" /> Enquire
              </a>
            </div>

            {/* assurances */}
            <div className="mt-7 grid gap-2.5 sm:grid-cols-3">
              {[
                { Icon: IconShield, t: `${product.purity} purity` },
                { Icon: IconCheck, t: 'Batch certificate' },
                { Icon: IconTruck, t: 'Free over $200' },
              ].map(({ Icon, t }) => (
                <div
                  key={t}
                  className="flex items-center gap-2 rounded-xl border border-line bg-bg-soft px-3 py-2.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-cyan" />
                  <span className="text-[0.78rem] text-ink-soft">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* details: description + specs */}
      <section className="shell grid gap-6 pb-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="card-surface p-7 md:p-9">
            <h2 className="font-display text-2xl">About this compound</h2>
            <div className="mt-4 space-y-4 text-ink-soft">
              {product.description.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card-surface frame-glow p-7">
            <h3 className="font-display text-xl">Specification</h3>
            <dl className="mt-4 divide-y divide-line">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-wide text-ink-dim">
                    {s.label}
                  </dt>
                  <dd className="text-right text-sm text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* benefits */}
      <section className="shell section-pad">
        <SectionHeading
          eyebrow="Why researchers choose it"
          title={
            <>
              Built for <span className="text-grad">reproducible</span> results
            </>
          }
        />
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {product.benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <div className="card-surface frame-glow h-full p-6">
                <span className="font-mono text-sm text-cyan">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-lg text-ink">{b.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                  {b.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* reviews */}
      <section className="shell pb-6">
        <div className="card-surface relative overflow-hidden p-7 md:p-10">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 100% at 100% 0%,rgb(var(--violet)/0.12),transparent 70%)',
            }}
          />
          <div className="relative grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <span className="eyebrow">What researchers say</span>
              <p className="mt-3 font-display text-[clamp(2.6rem,5vw,3.6rem)] leading-none text-grad">
                {product.rating.toFixed(1)}
              </p>
              <Stars value={product.rating} size={18} className="mt-2" />
              <p className="mt-2 text-sm text-ink-soft">
                from {product.reviews} verified research reviews
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {REVIEWS.slice(0, 4).map((r) => (
                <Reveal key={r.name}>
                  <figure className="rounded-2xl border border-line bg-bg-soft p-5">
                    <div className="flex items-center gap-1 text-amber">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <IconStar key={i} className="h-3.5 w-3.5" />
                      ))}
                    </div>
                    <blockquote className="mt-2.5 text-[0.86rem] leading-relaxed text-ink-soft">
                      “{r.quote}”
                    </blockquote>
                    <figcaption className="mt-3 font-mono text-[0.64rem] uppercase tracking-wide text-ink-dim">
                      {r.name} · {r.role}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* product faq */}
      <section className="shell section-pad">
        <SectionHeading
          eyebrow="Product FAQ"
          title={
            <>
              {product.name} — <span className="text-grad">the details</span>
            </>
          }
        />
        <div className="card-surface mt-8 px-6 py-2">
          <Accordion items={faqs} />
        </div>
      </section>

      {/* related */}
      <section className="shell pb-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)]">
            Related <span className="text-grad">compounds</span>
          </h2>
          <Link
            to="/shop"
            className="hidden items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan sm:flex"
          >
            All peptides <IconArrow className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-3">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>

        {/* watermark sign-off */}
        <div className="mt-14 flex flex-col items-center gap-3 border-t border-line pt-10 text-center">
          <Logo />
          <p className="max-w-md text-[0.78rem] text-ink-dim">
            Supplied strictly for laboratory and analytical research. Not for
            human or animal consumption.
          </p>
        </div>
      </section>
    </>
  );
}
