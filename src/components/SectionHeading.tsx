import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

/** Eyebrow + display title + optional intro paragraph. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const center = align === 'center';
  return (
    <div
      className={`${center ? 'mx-auto text-center' : ''} ${
        center ? 'max-w-2xl' : 'max-w-xl'
      } ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={`mb-4 flex items-center gap-2.5 ${
              center ? 'justify-center' : ''
            }`}
          >
            <span className="h-px w-7 bg-gradient-to-r from-cyan to-transparent" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2 className="text-balance text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.03]">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 text-[1.02rem] leading-relaxed text-ink-soft ${
              center ? 'mx-auto' : ''
            }`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
