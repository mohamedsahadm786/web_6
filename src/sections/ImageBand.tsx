import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import Img from '@/components/Img';
import Reveal from '@/components/Reveal';
import { IconArrow } from '@/components/icons';

interface ImageBandProps {
  slot: string;
  eyebrow: string;
  title: string;
  text: string;
  cta?: { label: string; to: string };
  label?: string;
}

/** Full-bleed parallax media band with an overlaid caption. */
export default function ImageBand({
  slot,
  eyebrow,
  title,
  text,
  cta,
  label,
}: ImageBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.band-media',
        { yPercent: -16 },
        {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} className="shell">
      <div className="relative overflow-hidden rounded-3xl border border-line">
        <div className="band-media absolute inset-0 scale-125">
          <Img
            slot={slot}
            alt={title}
            wrapClass="absolute inset-0"
            className="h-full w-full object-cover"
            label={label}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/90 to-transparent" />
        <div className="hex-grid absolute inset-0 opacity-40" />

        <div className="relative flex min-h-[24rem] items-center p-8 md:min-h-[30rem] md:p-14">
          <div className="max-w-lg">
            <Reveal>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="mt-3 text-balance text-[clamp(1.8rem,4vw,3rem)] leading-tight">
                {title}
              </h3>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">
                {text}
              </p>
            </Reveal>
            {cta && (
              <Reveal delay={0.24}>
                <Link to={cta.to} className="btn btn-primary mt-6">
                  {cta.label} <IconArrow className="h-4 w-4" />
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
