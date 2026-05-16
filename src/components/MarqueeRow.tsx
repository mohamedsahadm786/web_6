import type { ReactNode } from 'react';

interface MarqueeRowProps {
  items: ReactNode[];
  reverse?: boolean;
  speed?: string;       // CSS duration, e.g. "40s"
  className?: string;
  sep?: ReactNode;
}

/** Seamless infinite marquee — duplicates content for a continuous loop. */
export default function MarqueeRow({
  items,
  reverse = false,
  speed = '38s',
  className = '',
  sep,
}: MarqueeRowProps) {
  const row = (
    <div
      className={`flex shrink-0 items-center gap-10 pr-10 ${
        reverse ? 'animate-marquee-rev' : 'animate-marquee'
      }`}
      style={{ ['--marquee-dur' as string]: speed }}
    >
      {items.map((it, i) => (
        <span key={i} className="flex shrink-0 items-center gap-10">
          {it}
          {sep ?? <span className="text-cyan/40">◆</span>}
        </span>
      ))}
    </div>
  );

  return (
    <div className={`mask-fade-x flex overflow-hidden ${className}`}>
      {row}
      {row}
    </div>
  );
}
