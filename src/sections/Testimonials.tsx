import { REVIEWS } from '@/data/reviews';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import Stars from '@/components/Stars';
import Img from '@/components/Img';
import { IconUser } from '@/components/icons';

/** "What researchers say" — testimonial grid. */
export default function Testimonials() {
  return (
    <section className="shell section-pad">
      <SectionHeading
        eyebrow="Research Voices"
        align="center"
        title={
          <>
            Trusted at the <span className="text-grad">bench</span>
          </>
        }
        intro="Laboratories and investigators on what working with ALLUVI is like."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <Reveal key={r.name} delay={(i % 3) * 0.09}>
            <TiltCard max={6} className="h-full">
              <figure className="card-surface frame-glow flex h-full flex-col p-6">
                <Stars value={r.rating} />
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  {r.avatar ? (
                    <Img
                      slot={r.avatar}
                      alt={r.name}
                      wrapClass="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-line"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-bg-soft text-cyan">
                      <IconUser className="h-5 w-5" />
                    </span>
                  )}
                  <div>
                    <p className="font-display text-sm text-ink">{r.name}</p>
                    <p className="font-mono text-[0.62rem] uppercase tracking-wide text-ink-dim">
                      {r.role}
                    </p>
                  </div>
                  <span className="ml-auto font-mono text-[0.62rem] text-ink-dim">
                    {r.date}
                  </span>
                </figcaption>
              </figure>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
