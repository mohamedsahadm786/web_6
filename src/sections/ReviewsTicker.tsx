import { TICKER_REVIEWS } from '@/data/reviews';
import MarqueeRow from '@/components/MarqueeRow';
import { IconStar } from '@/components/icons';

/** Thin auto-scrolling strip of proof points above the hero. */
export default function ReviewsTicker() {
  return (
    <div className="relative z-10 border-y border-line bg-bg-soft/70 py-2.5 backdrop-blur">
      <MarqueeRow
        speed="52s"
        items={TICKER_REVIEWS.map((r) => (
          <span className="flex items-center gap-2 text-[0.78rem] text-ink-soft">
            <IconStar className="h-3 w-3 text-amber" />
            {r}
          </span>
        ))}
        sep={<span className="text-cyan/40">/</span>}
      />
    </div>
  );
}
