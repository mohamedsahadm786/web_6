import { Link } from 'react-router-dom';
import { BRAND, FOOTER_LINKS, DISCLAIMER } from '@/lib/constants';
import Logo from './Logo';
import Reveal from './Reveal';
import MoleculeField from './MoleculeField';
import { IconArrow, IconMail, IconPhone, IconPin } from './icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-soft">
      <MoleculeField interactive={false} density={22000} opacity={0.5} />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg,transparent,rgb(var(--cyan)/0.7),rgb(var(--violet)/0.7),transparent)',
        }}
      />

      <div className="shell relative">
        {/* CTA strip */}
        <Reveal>
          <div className="card-surface frame-glow -mt-16 mb-16 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
            <div>
              <span className="eyebrow">Research enquiries</span>
              <h3 className="mt-2 text-balance text-[clamp(1.5rem,3vw,2.2rem)]">
                Need a custom sequence or bulk batch?
              </h3>
            </div>
            <Link to="/contact" className="btn btn-primary shrink-0">
              Talk to our lab team <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* columns */}
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">
              {BRAND.full} — high-purity research peptides and blends, synthesised
              under cGMP controls and verified on every batch.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink-soft">
              <li className="flex items-center gap-2.5">
                <IconPin className="h-4 w-4 shrink-0 text-cyan" />
                {BRAND.address}
              </li>
              <li className="flex items-center gap-2.5">
                <IconMail className="h-4 w-4 shrink-0 text-cyan" />
                <a href={`mailto:${BRAND.email}`} className="link-underline">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <IconPhone className="h-4 w-4 shrink-0 text-cyan" />
                {BRAND.phone}
              </li>
            </ul>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-dim">
                {heading}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-cyan"
                    >
                      <span className="link-underline">{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* disclaimer */}
        <div className="rounded-2xl border border-line bg-bg/60 p-5">
          <p className="text-[0.78rem] leading-relaxed text-ink-dim">
            <span className="font-mono uppercase tracking-wider text-amber">
              Research use only ·{' '}
            </span>
            {DISCLAIMER}
          </p>
        </div>

        {/* bottom */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 text-xs text-ink-dim md:flex-row">
          <p>
            © {year} {BRAND.full}. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">
            {BRAND.domain} · Dubai Science Park, UAE
          </p>
        </div>
      </div>
    </footer>
  );
}
