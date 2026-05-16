import { Link } from 'react-router-dom';
import { BRAND } from '@/lib/constants';
import { whatsappLink } from '@/lib/format';
import Reveal from '@/components/Reveal';
import Img from '@/components/Img';
import { IconArrow, IconWhatsapp, IconMail, IconPhone } from '@/components/icons';

/** Dark contact CTA band closing the home page. */
export default function ContactCTA() {
  return (
    <section id="contact" className="shell pb-24">
      <div className="relative overflow-hidden rounded-3xl border border-line">
        <Img
          slot="extra/E_2"
          alt=""
          wrapClass="absolute inset-0"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-bg via-bg/92 to-bg/70" />
        <div
          className="absolute -right-20 top-0 h-80 w-80 animate-aurora rounded-full opacity-50 blur-3xl"
          style={{ background: 'radial-gradient(circle,rgb(var(--violet)/0.4),transparent 65%)' }}
        />

        <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <span className="eyebrow">Let’s talk research</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-3 text-balance text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05]">
                Ready to source <span className="text-grad">precision peptides?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 max-w-md text-ink-soft">
                Place an order, request a custom synthesis, or ask our team an
                analytical question — we reply within one business day.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(`Hello ${BRAND.name}, I have a research enquiry.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <IconWhatsapp className="h-5 w-5" /> WhatsApp us
                </a>
                <Link to="/contact" className="btn btn-ghost">
                  Contact page <IconArrow className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} dir="left">
            <div className="grid gap-3">
              {[
                { Icon: IconMail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
                { Icon: IconPhone, label: 'Phone', value: BRAND.phone, href: `tel:${BRAND.phone}` },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="glass group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-cyan/50"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-bg-soft text-cyan">
                    <c.Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-ink-dim">
                      {c.label}
                    </p>
                    <p className="font-display text-lg text-ink group-hover:text-cyan">
                      {c.value}
                    </p>
                  </div>
                  <IconArrow className="ml-auto h-5 w-5 text-cyan opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
              <div className="glass rounded-2xl p-5">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-ink-dim">
                  Lab & dispatch
                </p>
                <p className="mt-1 text-sm text-ink-soft">{BRAND.address}</p>
                <p className="mt-1 font-mono text-[0.7rem] text-cyan">{BRAND.hours}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
