import { useState } from 'react';
import { BRAND } from '@/lib/constants';
import { whatsappLink } from '@/lib/format';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import MoleculeField from '@/components/MoleculeField';
import { FAQS } from '@/data/faqs';
import Accordion from '@/components/Accordion';
import {
  IconMail,
  IconPhone,
  IconPin,
  IconClock,
  IconWhatsapp,
  IconArrow,
} from '@/components/icons';

const CONTACT_CARDS = [
  { Icon: IconMail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
  { Icon: IconPhone, label: 'Phone', value: BRAND.phone, href: `tel:${BRAND.phone}` },
  { Icon: IconPin, label: 'Lab address', value: BRAND.address },
  { Icon: IconClock, label: 'Hours', value: BRAND.hours },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Order', message: '' });

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Hello ${BRAND.name}, research enquiry from ${form.name || 'a researcher'}.\n` +
      `Topic: ${form.topic}\nEmail: ${form.email}\n\n${form.message}`;
    window.open(whatsappLink(msg), '_blank');
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact ALLUVI"
        title={
          <>
            Talk to our <span className="text-grad">research team</span>
          </>
        }
        intro="Orders, custom synthesis, shipping or analytical questions — reach us directly and we reply within one business day."
      />

      <section className="shell section-pad">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* form */}
          <Reveal dir="right">
            <div className="card-surface frame-glow relative overflow-hidden p-7 md:p-9">
              <MoleculeField interactive={false} density={20000} opacity={0.5} />
              <div className="relative">
                <h2 className="font-display text-2xl">Send an enquiry</h2>
                <p className="mt-1.5 text-sm text-ink-soft">
                  This form opens WhatsApp with your message pre-filled.
                </p>

                <form onSubmit={submit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name">
                      <input
                        required
                        value={form.name}
                        onChange={(e) => set('name', e.target.value)}
                        placeholder="Dr. Jane Researcher"
                        className="alluvi-input"
                      />
                    </Field>
                    <Field label="Email">
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        placeholder="lab@institution.edu"
                        className="alluvi-input"
                      />
                    </Field>
                  </div>

                  <Field label="Topic">
                    <div className="flex flex-wrap gap-2">
                      {['Order', 'Custom synthesis', 'Shipping', 'Other'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => set('topic', t)}
                          className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                            form.topic === t
                              ? 'border-cyan/60 bg-cyan/10 text-cyan'
                              : 'border-line text-ink-soft hover:text-ink'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field label="Message">
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                      placeholder="Tell us about the compounds, quantities or sequence you need…"
                      className="alluvi-input resize-none"
                    />
                  </Field>

                  <button type="submit" className="btn btn-primary w-full">
                    <IconWhatsapp className="h-5 w-5" /> Send via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </Reveal>

          {/* details */}
          <Reveal dir="left" delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {CONTACT_CARDS.map((c) => {
                  const inner = (
                    <>
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg-soft text-cyan">
                        <c.Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-dim">
                          {c.label}
                        </p>
                        <p className="mt-0.5 text-sm text-ink">{c.value}</p>
                      </div>
                    </>
                  );
                  return c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      className="card-surface flex items-start gap-3 p-4 transition-colors hover:border-cyan/40"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={c.label} className="card-surface flex items-start gap-3 p-4">
                      {inner}
                    </div>
                  );
                })}
              </div>

              {/* map-style panel */}
              <div className="card-surface relative flex-1 overflow-hidden p-6">
                <div className="hex-grid absolute inset-0 opacity-60" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(50% 60% at 70% 30%,rgb(var(--cyan)/0.16),transparent 70%)',
                  }}
                />
                {/* faux radar */}
                <div className="absolute right-6 top-6 h-28 w-28">
                  <div className="absolute inset-0 rounded-full border border-cyan/30" />
                  <div className="absolute inset-4 rounded-full border border-cyan/20" />
                  <div className="absolute inset-8 rounded-full border border-cyan/10" />
                  <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 animate-pulseglow rounded-full bg-cyan" />
                </div>
                <div className="relative">
                  <p className="eyebrow">Find us</p>
                  <p className="mt-3 font-display text-xl leading-snug">
                    Dubai Science Park
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">{BRAND.address}</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan"
                  >
                    Open in maps <IconArrow className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* faq */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
            Before you <span className="text-grad">reach out</span>
          </h2>
          <div className="card-surface px-6 py-2">
            <Accordion items={FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ink-dim">
        {label}
      </span>
      {children}
    </label>
  );
}
