import { IconStar } from './icons';

/** Five-star rating row; supports half-star rounding. */
export default function Stars({
  value = 5,
  className = '',
  size = 14,
}: {
  value?: number;
  className?: string;
  size?: number;
}) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${value} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <IconStar
          key={i}
          width={size}
          height={size}
          className={i < Math.round(value) ? 'text-amber' : 'text-line'}
        />
      ))}
    </span>
  );
}
