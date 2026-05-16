import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import MoleculeField from '@/components/MoleculeField';

const STATS = [
  { to: 99.4, suffix: '%', decimals: 1, label: 'Peak verified purity' },
  { to: 14000, suffix: '+', label: 'Research pens shipped' },
  { to: 8, suffix: '', label: 'Catalogue compounds' },
  { to: 100, suffix: '%', label: 'Batch-tested releases' },
];

/** Count-up statistics band. */
export default function StatsBand() {
  return (
    <section className="shell">
      <div className="card-surface relative overflow-hidden p-8 md:p-12">
        <MoleculeField interactive={false} density={20000} opacity={0.6} />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(80% 120% at 50% 0%,rgb(var(--violet)/0.14),transparent 70%)',
          }}
        />
        <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.09}>
              <div className="text-center">
                <p className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-grad">
                  <Counter
                    to={s.to}
                    suffix={s.suffix}
                    decimals={s.decimals ?? 0}
                  />
                </p>
                <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-soft">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
