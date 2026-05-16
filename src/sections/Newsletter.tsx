import { useState } from 'react';
import { motion } from 'motion/react';
import Reveal from '@/components/Reveal';
import MoleculeField from '@/components/MoleculeField';
import { IconArrow, IconCheck, IconMail } from '@/components/icons';

/** Newsletter signup band — promotions & discounts. */
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (email.includes('@')) setDone(true);
  }

  return (
    <section className="shell section-pad">
      <Reveal>
        <div className="card-surface frame-glow relative overflow-hidden p-8 md:p-14">
          <MoleculeField density={15000} opacity={0.7} />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(70% 130% at 80% 0%,rgb(var(--cyan)/0.18),transparent 65%)',
            }}
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow">Research Signal</span>
              <h2 className="mt-3 text-balance text-[clamp(1.9rem,4vw,3rem)] leading-tight">
                Promotions, new compounds &{' '}
                <span className="text-grad">batch drops</span>
              </h2>
              <p className="mt-3 max-w-md text-ink-soft">
                Join the ALLUVI research list for early access to new peptides,
                restock alerts and members-only discounts.
              </p>
            </div>

            <div>
              {done ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 rounded-2xl border border-lime/40 bg-lime/10 p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-lime/20 text-lime">
                    <IconCheck className="h-5 w-5" />
                  </span>
                  <p className="text-sm text-ink">
                    You’re on the list — watch your inbox for the next drop.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-3">
                  <div className="flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-1.5">
                    <IconMail className="h-5 w-5 shrink-0 text-cyan" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="lab@institution.edu"
                      className="flex-1 bg-transparent py-2.5 text-sm text-ink outline-none placeholder:text-ink-dim"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="btn btn-primary px-4 py-2.5"
                    >
                      Join <IconArrow className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="px-2 font-mono text-[0.66rem] text-ink-dim">
                    No spam · research updates only · unsubscribe anytime
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
