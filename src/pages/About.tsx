import { Link } from 'react-router-dom';
import { DISCLAIMER } from '@/lib/constants';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import Img from '@/components/Img';
import Counter from '@/components/Counter';
import MoleculeField from '@/components/MoleculeField';
import StatsBand from '@/sections/StatsBand';
import ImageBand from '@/sections/ImageBand';
import {
  IconShield,
  IconFlask,
  IconHeadset,
  IconTruck,
  IconArrow,
  IconAtom,
  IconCheck,
} from '@/components/icons';

const WHY = [
  {
    Icon: IconShield,
    title: 'Top quality',
    text: 'Locally synthesised under cGMP controls with rigorous in-process quality control, then released only against independent analytics.',
    accent: 'text-cyan',
  },
  {
    Icon: IconFlask,
    title: 'Range of products',
    text: 'A focused catalogue spanning single-compound peptides, fixed-ratio blends and custom sequences synthesised to your specification.',
    accent: 'text-violet',
  },
  {
    Icon: IconHeadset,
    title: 'Expert customer service',
    text: 'A research-literate team committed to long-term relationships — analytical, storage and protocol support before and after purchase.',
    accent: 'text-lime',
  },
  {
    Icon: IconTruck,
    title: 'Fast & free delivery',
    text: 'Insulated cold-chain dispatch from Dubai Science Park within one business day, free on every research order over $200.',
    accent: 'text-amber',
  },
];

const PROCESS = [
  { step: 'Synthesis', text: 'Solid-phase synthesis in a cGMP-certified facility.' },
  { step: 'Verification', text: 'Independent HPLC and mass-spectrometry on every lot.' },
  { step: 'Pen-fill', text: 'Calibrated into pre-filled ALLUVI pens for exact dosing.' },
  { step: 'Cold-chain', text: 'Sealed, logged and shipped at 2–8 °C to your bench.' },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About ALLUVI"
        title={
          <>
            High-purity peptides, <span className="text-grad">engineered</span> for research.
          </>
        }
        intro="ALLUVI HEALTHCARE supplies high-quality peptides to laboratories, researchers and academic institutions — domestically synthesised, 99%+ pure, and verified on every batch."
      />

      {/* intro split */}
      <section className="shell section-pad">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal dir="right">
            <TiltCard max={8}>
              <div className="card-surface frame-glow relative aspect-[4/3] overflow-hidden">
                <div className="hex-grid absolute inset-0 opacity-50" />
                <Img
                  slot="about/home-about-stat-image"
                  alt="ALLUVI laboratory"
                  wrapClass="absolute inset-0"
                  className="h-full w-full object-cover"
                  label="ALLUVI lab"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/70 to-transparent" />
                <div className="absolute bottom-4 left-4 animate-float">
                  <div className="glass rounded-xl px-4 py-2.5">
                    <p className="font-display text-2xl text-grad">
                      <Counter to={99} suffix="%+" />
                    </p>
                    <p className="font-mono text-[0.58rem] uppercase tracking-wider text-ink-dim">
                      verified purity
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Our mandate"
              title={
                <>
                  A peptide supplier built around{' '}
                  <span className="text-grad">reproducibility</span>
                </>
              }
            />
            <Reveal delay={0.15}>
              <div className="mt-5 space-y-4 text-ink-soft">
                <p>
                  We exist to remove variability from peptide research. Every
                  ALLUVI compound is synthesised domestically under cGMP
                  controls, pen-calibrated for exact dosing, and released only
                  once independent analytics confirm its identity and purity.
                </p>
                <p>
                  Alongside our standard catalogue of peptides and blends, we
                  synthesise custom sequences for research groups — scoped
                  directly with our team and documented from synthesis to
                  delivery.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[
                  'cGMP-certified synthesis',
                  'Third-party HPLC + mass-spec',
                  'Pen-calibrated dosing',
                  'Cold-chain logistics',
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-ink">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.32}>
              <Link to="/shop" className="btn btn-primary mt-7">
                Explore the catalogue <IconArrow className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* why choose us */}
      <section className="shell">
        <SectionHeading
          eyebrow="Why choose us"
          align="center"
          title={
            <>
              Four reasons labs <span className="text-grad">stay with ALLUVI</span>
            </>
          }
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 4) * 0.08}>
              <TiltCard max={7} className="h-full">
                <div className="card-surface frame-glow group relative h-full overflow-hidden p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-bg-soft">
                    <w.Icon className={`h-6 w-6 ${w.accent}`} />
                  </span>
                  <h3 className="mt-4 font-display text-lg text-ink">{w.title}</h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">
                    {w.text}
                  </p>
                  <span className="mt-4 block font-mono text-[2.4rem] leading-none text-line transition-colors group-hover:text-cyan/20">
                    0{i + 1}
                  </span>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* process timeline */}
      <section className="shell section-pad">
        <div className="card-surface relative overflow-hidden p-8 md:p-12">
          <MoleculeField interactive={false} density={18000} opacity={0.6} />
          <div className="relative">
            <SectionHeading
              eyebrow="The process"
              title={
                <>
                  Every pen, the <span className="text-grad">same four steps</span>
                </>
              }
            />
            <div className="mt-10 grid gap-5 md:grid-cols-4">
              {PROCESS.map((p, i) => (
                <Reveal key={p.step} delay={i * 0.1}>
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-cyan/40 bg-cyan/10 font-mono text-sm text-cyan">
                        {i + 1}
                      </span>
                      {i < PROCESS.length - 1 && (
                        <span className="hidden h-px flex-1 bg-gradient-to-r from-cyan/50 to-transparent md:block" />
                      )}
                    </div>
                    <h4 className="mt-4 font-display text-lg text-ink">{p.step}</h4>
                    <p className="mt-1.5 text-sm text-ink-soft">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StatsBand />

      <div className="section-pad">
        <ImageBand
          slot="extra/E_3"
          eyebrow="Our facility"
          title="Research supply, end to end."
          text="From Dubai Science Park we run synthesis, verification, pen-fill and cold-chain dispatch under one roof — so accountability never leaves the building."
          cta={{ label: 'Get in touch', to: '/contact' }}
          label="ALLUVI facility"
        />
      </div>

      {/* disclaimer */}
      <section className="shell pb-24">
        <div className="flex items-start gap-3 rounded-2xl border border-line bg-bg-soft p-6">
          <IconAtom className="mt-0.5 h-6 w-6 shrink-0 text-cyan" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber">
              Legal disclaimer
            </p>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">
              {DISCLAIMER}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
