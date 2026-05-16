import { motion, type Variants } from 'motion/react';
import type { ReactNode } from 'react';

type Dir = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealProps {
  children: ReactNode;
  dir?: Dir;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'span';
  amount?: number;
}

const offset: Record<Dir, { x?: number; y?: number }> = {
  up: { y: 34 },
  down: { y: -34 },
  left: { x: 40 },
  right: { x: -40 },
  none: {},
};

/** Scroll-reveal wrapper: fade + slide + slight blur, plays once. */
export default function Reveal({
  children,
  dir = 'up',
  delay = 0,
  className = '',
  as = 'div',
  amount = 0.25,
}: RevealProps) {
  const variants: Variants = {
    hidden: { opacity: 0, filter: 'blur(8px)', ...offset[dir] },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </MotionTag>
  );
}
