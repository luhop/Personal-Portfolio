import { useEffect, useRef } from 'react';

interface DotTopoProps {
  /** Punktfarbe als "r, g, b" */
  rgb?: string;
  className?: string;
  /** Rasterabstand in CSS-Pixeln */
  spacing?: number;
}

/**
 * Höhenlinien als Punktraster. Jeder Punkt liegt auf einem festen Raster;
 * Punkte nahe einer Höhenlinie leuchten, der Rest bleibt blass. Der Zeiger
 * hebt das Gelände lokal an, die Linien weichen aus und federn zurück.
 * Beim Scrollen wandern die Linien leicht, das funktioniert auch auf Touch.
 */
export function DotTopo({ rgb = '255, 255, 255', className = '', spacing = 11 }: DotTopoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    // ── Value Noise ──
    const permSize = 512;
    const perm = new Float32Array(permSize);
    let seed = 4211;
    for (let i = 0; i < permSize; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      perm[i] = seed / 0x7fffffff;
    }
    const lattice = (ix: number, iy: number) => perm[(((ix * 73856093) ^ (iy * 19349663)) >>> 0) % permSize];
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const noise = (x: number, y: number) => {
      const x0 = Math.floor(x);
      const y0 = Math.floor(y);
      const fx = smooth(x - x0);
      const fy = smooth(y - y0);
      const a = lattice(x0, y0) + (lattice(x0 + 1, y0) - lattice(x0, y0)) * fx;
      const b = lattice(x0, y0 + 1) + (lattice(x0 + 1, y0 + 1) - lattice(x0, y0 + 1)) * fx;
      return a + (b - a) * fy;
    };
    const fbm = (x: number, y: number) => 0.66 * noise(x, y) + 0.34 * noise(x * 2.3 + 7, y * 2.3 + 3);

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let base = new Float32Array(0);
    const freq = 0.0017;
    const levels = 16;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      base = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          base[j * cols + i] = fbm(i * spacing * freq, j * spacing * freq);
        }
      }
    };

    const mouse = { x: -9999, y: -9999 };
    let influence = 0;
    let phase = 0;
    let targetPhase = 0;
    const radius = 170;
    const r2 = 2 * radius * radius;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let j = 0; j < rows; j++) {
        const y = j * spacing;
        for (let i = 0; i < cols; i++) {
          const x = i * spacing;
          let v = base[j * cols + i] + phase;
          if (influence > 0.002) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            v += influence * Math.exp(-(dx * dx + dy * dy) / r2);
          }
          const band = v * levels;
          const f = band - Math.floor(band);
          const d = f < 0.5 ? f : 1 - f; // Abstand zur nächsten Höhenlinie
          const t = d > 0.2 ? 0 : 1 - d / 0.2;
          const alpha = 0.07 + 0.88 * t * t;
          const size = 1.2 + 1.8 * t;
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    };

    let rafId = 0;
    let running = false;
    const tick = () => {
      influence *= 0.93;
      phase += (targetPhase - phase) * 0.12;
      draw();
      if (influence > 0.002 || Math.abs(targetPhase - phase) > 0.0005) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const wake = () => {
      if (!running && !reducedMotion) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < -80 || x > width + 80 || y < -80 || y > height + 80) return;
      mouse.x = x;
      mouse.y = y;
      influence = 0.11;
      wake();
    };

    const onScroll = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      targetPhase = window.scrollY * 0.00009;
      wake();
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        draw();
      }, 120);
    });

    build();
    draw();
    ro.observe(canvas);
    if (!coarse) window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      ro.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [rgb, spacing]);

  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} aria-hidden="true" />;
}
