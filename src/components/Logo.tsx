import { img } from '@/lib/images';
import { BRAND } from '@/lib/constants';

/** ALLUVI logo — uses the uploaded site-logo file if present, else a wordmark. */
export default function Logo({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const file = img('logo/site-logo');

  if (file) {
    return <img src={file} alt={BRAND.full} className={`h-8 w-auto ${className}`} />;
  }

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center">
        <svg viewBox="0 0 40 40" className="h-9 w-9">
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="rgb(var(--cyan))" />
              <stop offset="1" stopColor="rgb(var(--violet))" />
            </linearGradient>
          </defs>
          <path
            d="M20 5 L33 33 H27 L24.4 27 H15.6 L13 33 H7 Z M17.4 22 H22.6 L20 15.6 Z"
            fill="url(#lg)"
          />
          <circle cx="20" cy="9" r="2.1" fill="rgb(var(--cyan))" />
        </svg>
        <span className="absolute inset-0 -z-10 rounded-full bg-cyan/25 blur-md" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.32rem] font-semibold tracking-[0.02em] text-ink">
          ALLUVI
        </span>
        {!compact && (
          <span className="font-mono text-[0.52rem] tracking-[0.34em] text-ink-dim">
            HEALTHCARE
          </span>
        )}
      </span>
    </span>
  );
}
