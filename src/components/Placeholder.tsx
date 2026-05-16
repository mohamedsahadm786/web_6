import { IconAtom } from './icons';

/** Shown when an image slot has no file — keeps layout intact. */
export default function Placeholder({ label }: { label?: string }) {
  return (
    <div className="hex-grid relative flex h-full w-full items-center justify-center overflow-hidden bg-bg-soft">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 40%, rgb(var(--cyan)/0.12), transparent 70%)',
        }}
      />
      <div className="relative flex flex-col items-center gap-2 text-ink-dim">
        <IconAtom className="h-8 w-8 animate-spin-slow text-cyan/60" />
        {label && (
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
