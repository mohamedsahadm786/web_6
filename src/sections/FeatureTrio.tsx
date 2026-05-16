import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import { IconTruck, IconShield, IconHeadset } from '@/components/icons';

const FEATURES = [
  {
    Icon: IconTruck,
    title: 'Free express delivery',
    text: 'Complimentary cold-chain shipping on every research order over $200, dispatched within one business day.',
    accent: 'text-cyan',
    glow: 'rgb(var(--cyan)/0.22)',
  },
  {
    Icon: IconShield,
    title: 'Highest-quality peptides',
    text: 'Synthesised in cGMP-certified facilities and released only after independent HPLC and mass-spectrometry verification.',
    accent: 'text-violet',
    glow: 'rgb(var(--violet)/0.22)',
  },
  {
    Icon: IconHeadset,
    title: 'Expert online support',
    text: 'A research-literate team on email and WhatsApp to answer analytical, storage and protocol questions before you order.',
    accent: 'text-lime',
    glow: 'rgb(var(--lime)/0.2)',
  },
];

/** Three feature boxes — mirrors the corepeptides feature row. */
export default function FeatureTrio() {
  return (
    <section className="shell relative -mt-2 grid gap-5 pb-8 md:grid-cols-3">
      {FEATURES.map((f, i) => (
        <Reveal key={f.title} delay={i * 0.1}>
          <TiltCard max={6} className="h-full">
            <div className="card-surface frame-glow group relative h-full overflow-hidden p-6">
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: f.glow }}
              />
              <div className="relative flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-bg-soft">
                  <f.Icon className={`h-6 w-6 ${f.accent}`} />
                </span>
                <div>
                  <h3 className="font-display text-lg leading-tight text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                    {f.text}
                  </p>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </section>
  );
}
