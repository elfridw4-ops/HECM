import React, { useEffect, useRef } from 'react';

interface HolidaySparklesProps {
  active: boolean;
  reducedMotion: boolean;
  density?: 'hero' | 'footer';
  interactive?: boolean;
  testId?: string;
}

interface BokehOrb {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  color: string;
  baseAlpha: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  phase: number;
  twinkleSpeed: number;
  kind: 'dot' | 'star' | 'crystal';
  rotation: number;
  vr: number;
  color: string;
}

interface TrailSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const STAR_PALETTE = ['#FFF3C4', '#F7D97E', '#D4AF37', '#F6F3EC'];
const BOKEH_COLORS = ['247, 217, 126', '212, 175, 55', '25, 195, 106', '246, 243, 236'];

/**
 * Ambiance féerique multi-couches sur surfaces sombres (#0B2A1C) :
 * - halos bokeh chauds en arrière-plan
 * - cristaux de neige, étoiles à 4 branches et poussière d'or
 * - traînée d'étincelles au passage de la souris sur le Hero
 */
export const HolidaySparkles: React.FC<HolidaySparklesProps> = ({
  active,
  reducedMotion,
  density = 'hero',
  interactive = false,
  testId = 'holiday-sparkles',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const shouldAnimate = active && !reducedMotion;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!shouldAnimate) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let rafId = 0;
    let width = 0;
    let height = 0;
    let orbs: BokehOrb[] = [];
    let particles: SparkleParticle[] = [];
    const trail: TrailSpark[] = [];
    let lastTrailAt = 0;

    const createScene = (w: number, h: number) => {
      const orbCount = density === 'hero' ? 14 : 7;
      orbs = Array.from({ length: orbCount }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: (density === 'hero' ? 18 : 14) + Math.random() * 30,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.08 - Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2,
        color: BOKEH_COLORS[idx % BOKEH_COLORS.length],
        baseAlpha: 0.045 + Math.random() * 0.065,
      }));

      const count = density === 'hero' ? 44 : 22;
      particles = Array.from({ length: count }, (_, idx) => {
        const mod = idx % 7;
        const kind: SparkleParticle['kind'] =
          mod === 0 ? 'crystal' : mod === 2 || mod === 5 ? 'star' : 'dot';
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size: kind === 'crystal' ? 3.2 + Math.random() * 2.4 : 1.4 + Math.random() * 2.3,
          vy: 0.24 + Math.random() * 0.48,
          vx: (Math.random() - 0.5) * 0.24,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.02 + Math.random() * 0.03,
          kind,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.015,
          color: STAR_PALETTE[idx % STAR_PALETTE.length],
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createScene(width, height);
    };

    const onPointerMove = (e: MouseEvent) => {
      if (!interactive) return;
      const now = performance.now();
      if (now - lastTrailAt < 28) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return;
      }
      lastTrailAt = now;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      for (let i = 0; i < 3; i++) {
        trail.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -0.4 - Math.random() * 0.8,
          life: 0,
          maxLife: 28 + Math.random() * 16,
          size: 1.8 + Math.random() * 2.2,
          color: STAR_PALETTE[i % STAR_PALETTE.length],
        });
      }
      if (trail.length > 75) trail.splice(0, trail.length - 75);
    };

    const drawFourPointStar = (
      x: number,
      y: number,
      radius: number,
      alpha: number,
      color: string,
      rotation: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const inner = radius * 0.28;
      ctx.moveTo(0, -radius * 2.1);
      ctx.lineTo(inner, -inner);
      ctx.lineTo(radius * 2.1, 0);
      ctx.lineTo(inner, inner);
      ctx.lineTo(0, radius * 2.1);
      ctx.lineTo(-inner, inner);
      ctx.lineTo(-radius * 2.1, 0);
      ctx.lineTo(-inner, -inner);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawCrystalSnowflake = (
      x: number,
      y: number,
      radius: number,
      alpha: number,
      color: string,
      rotation: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.9;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(-radius, 0);
        ctx.lineTo(radius, 0);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Orbes bokeh dorées et émeraude
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        orb.phase += 0.012;
        if (orb.y < -orb.radius * 2) orb.y = height + orb.radius;
        if (orb.x < -orb.radius) orb.x = width + orb.radius;
        if (orb.x > width + orb.radius) orb.x = -orb.radius;

        const alpha = orb.baseAlpha * (0.65 + 0.35 * Math.sin(orb.phase));
        const grad = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius
        );
        grad.addColorStop(0, `rgba(${orb.color}, ${alpha})`);
        grad.addColorStop(0.55, `rgba(${orb.color}, ${alpha * 0.45})`);
        grad.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Cristaux, étoiles et particules d'or
      for (const p of particles) {
        p.y += p.vy;
        p.phase += p.twinkleSpeed;
        p.rotation += p.vr;
        p.x += p.vx + Math.sin(p.phase * 0.8) * 0.18;

        if (p.y > height + 12) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 10;
        if (p.x > width + 12) p.x = -10;

        const alpha = 0.28 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase));

        if (p.kind === 'crystal') {
          drawCrystalSnowflake(p.x, p.y, p.size, alpha, p.color, p.rotation);
        } else if (p.kind === 'star') {
          drawFourPointStar(p.x, p.y, p.size, alpha, p.color, p.rotation * 0.5);
        } else {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 3. Traînée interactive au passage du pointeur
      for (let i = trail.length - 1; i >= 0; i--) {
        const s = trail[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;
        if (s.life >= s.maxLife) {
          trail.splice(i, 1);
          continue;
        }
        const progress = s.life / s.maxLife;
        const alpha = (1 - progress) * 0.9;
        drawFourPointStar(s.x, s.y, s.size * (1 - progress * 0.4), alpha, s.color, progress * 2);
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    rafId = window.requestAnimationFrame(render);

    if (interactive) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
    }

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => resize())
        : null;
    observer?.observe(canvas);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (interactive) {
        window.removeEventListener('mousemove', onPointerMove);
      }
      observer?.disconnect();
    };
  }, [shouldAnimate, density, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid={testId}
      data-active={shouldAnimate ? 'true' : 'false'}
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
};
