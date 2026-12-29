import { useEffect, useRef } from 'react';

interface MotionBackgroundProps {
  isDark: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface OrbitCircle {
  /** Normalized anchor coordinates (0..1) so resizing keeps side balance */
  nx: number;
  ny: number;
  /** Radius in CSS px (small: 36-62, medium: 90-136) */
  r: number;
  angle: number;
  /** Angular speed in rad/frame (signed for CW/CCW variety) */
  speed: number;
  dotSize: number;
  lineWidth: number;
  colorIndex: number;
  /** Extra slight depth parallax factor */
  depth: number;
  /** Occasional dashed thread for graphic texture */
  dashed: boolean;
}

interface ClickBurst {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

const DARK_COLORS = ['#facc15', '#fb923c', '#f9a8d4', '#38bdf8'];
const LIGHT_COLORS = ['#eab308', '#f97316', '#ec4899', '#0284c7'];

const INITIAL_ORBITS: OrbitCircle[] = [
  // Left side medium & small circular threads
  { nx: 0.08, ny: 0.22, r: 108, angle: 0.4, speed: 0.011, dotSize: 4.5, lineWidth: 1.4, colorIndex: 0, depth: 1.0, dashed: false },
  { nx: 0.14, ny: 0.34, r: 48, angle: 2.3, speed: -0.022, dotSize: 3.4, lineWidth: 1.2, colorIndex: 2, depth: 0.7, dashed: true },
  { nx: 0.07, ny: 0.62, r: 62, angle: 1.2, speed: 0.018, dotSize: 3.8, lineWidth: 1.25, colorIndex: 3, depth: 0.85, dashed: false },
  { nx: 0.12, ny: 0.82, r: 122, angle: 4.1, speed: -0.009, dotSize: 4.6, lineWidth: 1.35, colorIndex: 1, depth: 1.1, dashed: false },
  { nx: 0.18, ny: 0.78, r: 40, angle: 5.2, speed: 0.025, dotSize: 3.2, lineWidth: 1.1, colorIndex: 0, depth: 0.6, dashed: false },

  // Right side medium & small circular threads
  { nx: 0.91, ny: 0.2, r: 128, angle: 2.8, speed: -0.0095, dotSize: 4.6, lineWidth: 1.4, colorIndex: 3, depth: 1.1, dashed: false },
  { nx: 0.85, ny: 0.31, r: 44, angle: 0.9, speed: 0.024, dotSize: 3.3, lineWidth: 1.15, colorIndex: 0, depth: 0.65, dashed: false },
  { nx: 0.93, ny: 0.56, r: 58, angle: 3.7, speed: -0.019, dotSize: 3.7, lineWidth: 1.25, colorIndex: 2, depth: 0.8, dashed: true },
  { nx: 0.88, ny: 0.79, r: 102, angle: 1.9, speed: 0.012, dotSize: 4.4, lineWidth: 1.35, colorIndex: 1, depth: 1.0, dashed: false },
  { nx: 0.82, ny: 0.68, r: 36, angle: 4.6, speed: -0.027, dotSize: 3.0, lineWidth: 1.1, colorIndex: 3, depth: 0.55, dashed: false },

  // Subtle smaller top/bottom flank accents
  { nx: 0.28, ny: 0.13, r: 38, angle: 0.2, speed: 0.02, dotSize: 3.0, lineWidth: 1.1, colorIndex: 1, depth: 0.5, dashed: false },
  { nx: 0.72, ny: 0.89, r: 46, angle: 3.1, speed: -0.017, dotSize: 3.2, lineWidth: 1.15, colorIndex: 2, depth: 0.55, dashed: false },
];

export function MotionBackground({ isDark }: MotionBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width * 0.5;
    let mouseY = height * 0.5;
    let rafId = 0;
    let speedBoost = 0;

    const palette = () => (isDarkRef.current ? DARK_COLORS : LIGHT_COLORS);

    const orbits: OrbitCircle[] = INITIAL_ORBITS.map((o) => ({ ...o }));

    const particles: Particle[] = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.22 + Math.random() * 0.45,
      vy: (Math.random() - 0.5) * 0.24,
      size: 1.3 + Math.random() * 2.0,
      alpha: 0.14 + Math.random() * 0.24,
      color: DARK_COLORS[i % DARK_COLORS.length],
    }));

    const bursts: ClickBurst[] = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleClick = (e: MouseEvent) => {
      if (prefersReduced) return;
      const colors = palette();
      speedBoost = 1.6;
      bursts.push({
        x: e.clientX,
        y: e.clientY,
        r: 12,
        maxR: 135,
        alpha: 0.55,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    const drawOrbit = (o: OrbitCircle, color: string, dark: boolean) => {
      const pxOffset = (mouseX / Math.max(1, width) - 0.5) * 20 * o.depth;
      const pyOffset = (mouseY / Math.max(1, height) - 0.5) * 20 * o.depth;
      const scale = Math.min(1, Math.max(0.62, width / 1280));
      const r = o.r * scale;
      const cx = o.nx * width + pxOffset;
      const cy = o.ny * height + pyOffset;

      // Full delicate circular thread
      ctx.save();
      ctx.beginPath();
      if (o.dashed) {
        ctx.setLineDash([4, 6]);
      }
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = dark ? 0.28 : 0.24;
      ctx.lineWidth = o.lineWidth;
      ctx.stroke();
      ctx.restore();

      // Smooth glowing comet trail arc behind the rotating dot
      const tailLen = o.speed >= 0 ? -0.95 : 0.95;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, o.angle, o.angle + tailLen, o.speed >= 0);
      ctx.strokeStyle = color;
      ctx.globalAlpha = dark ? 0.62 : 0.48;
      ctx.lineWidth = o.lineWidth + 0.9;
      ctx.lineCap = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = dark ? 14 : 6;
      ctx.stroke();
      ctx.restore();

      // Rotating glowing dot travelling along the circular thread
      const dotX = cx + Math.cos(o.angle) * r;
      const dotY = cy + Math.sin(o.angle) * r;

      ctx.save();
      // Outer soft halo
      ctx.beginPath();
      ctx.arc(dotX, dotY, o.dotSize * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = dark ? 0.22 : 0.18;
      ctx.fill();

      // Crisp bright orbiting dot
      ctx.beginPath();
      ctx.arc(dotX, dotY, o.dotSize, 0, Math.PI * 2);
      ctx.fillStyle = dark ? '#ffffff' : color;
      ctx.globalAlpha = dark ? 0.95 : 0.9;
      ctx.shadowColor = color;
      ctx.shadowBlur = dark ? 16 : 8;
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const colors = palette();
      const dark = isDarkRef.current;

      // Gently decay click boost
      if (speedBoost > 0.01) {
        speedBoost *= 0.95;
      } else {
        speedBoost = 0;
      }

      // Draw all small & medium side circular threads with rotating dots
      orbits.forEach((o) => {
        if (!prefersReduced) {
          o.angle += o.speed * (1 + speedBoost);
        }
        drawOrbit(o, colors[o.colorIndex % colors.length], dark);
      });

      // Flowing micro video particles drifting gently
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > width + 10) {
          p.x = -10;
          p.y = Math.random() * height;
        }
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = dark ? p.alpha : p.alpha * 0.65;
        ctx.fill();
        ctx.restore();
      });

      // Subtle cursor radial light halo painted onto the graphic canvas
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 240);
      if (dark) {
        grad.addColorStop(0, 'rgba(249, 168, 212, 0.11)');
        grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.05)');
        grad.addColorStop(1, 'transparent');
      } else {
        grad.addColorStop(0, 'rgba(251, 146, 60, 0.1)');
        grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.05)');
        grad.addColorStop(1, 'transparent');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(mouseX - 240, mouseY - 240, 480, 480);

      // Click-triggered expanding circular orbit ripple
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.r += 4.2;
        b.alpha *= 0.94;

        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([0.5, 9]);
        ctx.lineCap = 'round';
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = Math.max(0, b.alpha);
        ctx.lineWidth = 2.4;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();

        if (b.r >= b.maxR || b.alpha < 0.02) {
          bursts.splice(i, 1);
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
