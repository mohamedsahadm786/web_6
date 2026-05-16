import { useEffect, useRef, useState } from 'react';
import { useFinePointer, useReducedMotion } from '@/hooks/useMediaQuery';

/** Custom glow cursor — a dot + lagging ring that grows over interactives. */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const [hot, setHot] = useState(false);

  useEffect(() => {
    if (!fine || reduced) return;
    document.body.style.cursor = 'none';

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    function move(e: PointerEvent) {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;

      const el = e.target as HTMLElement;
      setHot(!!el.closest('a,button,[data-cursor]'));
    }
    function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    }
    window.addEventListener('pointermove', move);
    raf = requestAnimationFrame(loop);
    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[120] h-1.5 w-1.5 rounded-full bg-cyan"
        style={{ boxShadow: '0 0 12px rgb(var(--cyan))' }}
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[119] rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-glide ${
          hot
            ? 'h-12 w-12 border-cyan/70 bg-cyan/10'
            : 'h-8 w-8 border-ink-soft/40'
        }`}
      />
    </>
  );
}
