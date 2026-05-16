import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useMediaQuery';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

interface MoleculeFieldProps {
  className?: string;
  density?: number;        // lower = more nodes
  interactive?: boolean;   // react to the pointer
  opacity?: number;
}

/**
 * Canvas peptide-chain constellation: drifting nodes linked by bonds,
 * with an optional pointer-reactive hub. Pure 2D — no three.js.
 */
export default function MoleculeField({
  className = '',
  density = 13000,
  interactive = true,
  opacity = 1,
}: MoleculeFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;

    const cyan = '52,245,228';
    const violet = '155,108,255';

    function build() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + 'px';
      canvas!.style.height = h + 'px';
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(14, Math.min(64, Math.floor((w * h) / density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: Math.random() * 1.8 + 1,
      }));
    }

    function frame() {
      ctx!.clearRect(0, 0, w, h);
      const linkDist = Math.min(170, w / 6);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        if (interactive && pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < 140 && d > 0.1) {
            n.x += (dx / d) * 0.7;
            n.y += (dy / d) * 0.7;
          }
        }
      }

      // bonds
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const t = 1 - d / linkDist;
            ctx!.strokeStyle = `rgba(${j % 3 === 0 ? violet : cyan},${t * 0.32 * opacity})`;
            ctx!.lineWidth = 0.7;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // pointer hub
      if (interactive && pointer.active) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < 190) {
            const t = 1 - d / 190;
            ctx!.strokeStyle = `rgba(${cyan},${t * 0.5 * opacity})`;
            ctx!.lineWidth = 0.8;
            ctx!.beginPath();
            ctx!.moveTo(n.x, n.y);
            ctx!.lineTo(pointer.x, pointer.y);
            ctx!.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        ctx!.fillStyle = `rgba(${cyan},${0.85 * opacity})`;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = `rgba(${cyan},${0.1 * opacity})`;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
        ctx!.fill();
      }

      raf = requestAnimationFrame(frame);
    }

    function onMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }
    function onLeave() {
      pointer.active = false;
    }

    build();
    if (reduced) {
      // single static frame
      frame();
      cancelAnimationFrame(raf);
    } else {
      frame();
    }

    const ro = new ResizeObserver(build);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    if (interactive) {
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [density, interactive, opacity, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}
