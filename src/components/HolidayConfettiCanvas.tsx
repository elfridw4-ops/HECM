import React, { useEffect, useRef, useState } from 'react';

interface HolidayConfettiCanvasProps {
  burstKey: number;
  reducedMotion: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  exploded: boolean;
}

interface FireworkSpark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  vr: number;
  color: string;
  alpha: number;
}

const HECM_FESTIVE_COLORS = ['#FFF2B8', '#D4AF37', '#00C964', '#E33B46', '#F6F3EC'];

/**
 * Spectacle pyrotechnique multi-vagues (fusées + gerbes chrysanthème + confettis or)
 * aux couleurs officielles de HECM, déclenché à la demande de l'utilisateur.
 */
export const HolidayConfettiCanvas: React.FC<HolidayConfettiCanvasProps> = ({
  burstKey,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isBursting, setIsBursting] = useState(false);

  useEffect(() => {
    if (burstKey <= 0 || reducedMotion) {
      setIsBursting(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rockets: Rocket[] = [];
    const sparks: FireworkSpark[] = [];
    const confetti: ConfettiPiece[] = [];

    const spawnRocket = (xRatio: number, targetYRatio: number, color: string) => {
      rockets.push({
        x: width * xRatio,
        y: height * 0.92,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(11 + Math.random() * 4),
        targetY: height * targetYRatio,
        color,
        exploded: false,
      });
    };

    const explodeRocket = (rx: number, ry: number, primaryColor: string) => {
      const sparkCount = 58;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (i / sparkCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const speed = 2.4 + Math.random() * 6.5;
        const color =
          i % 3 === 0
            ? primaryColor
            : HECM_FESTIVE_COLORS[i % HECM_FESTIVE_COLORS.length];
        sparks.push({
          x: rx,
          y: ry,
          prevX: rx,
          prevY: ry,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          size: 1.8 + Math.random() * 2.2,
        });
      }

      for (let j = 0; j < 26; j++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 4.5;
        confetti.push({
          x: rx,
          y: ry,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          w: 6 + Math.random() * 5,
          h: 3.5 + Math.random() * 3.5,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.25,
          color: HECM_FESTIVE_COLORS[j % HECM_FESTIVE_COLORS.length],
          alpha: 1,
        });
      }
    };

    // Vague 1 immédiate + 2 vagues décalées pour un véritable effet "waouh"
    spawnRocket(0.5, 0.26, '#F7D97E');
    const wave2Timer = window.setTimeout(() => {
      spawnRocket(0.28, 0.32, '#E33B46');
      spawnRocket(0.72, 0.30, '#00C964');
    }, 280);
    const wave3Timer = window.setTimeout(() => {
      spawnRocket(0.38, 0.22, '#FFF2B8');
      spawnRocket(0.62, 0.24, '#D4AF37');
    }, 640);

    setIsBursting(true);
    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      // Fusées ascendantes
      for (const r of rockets) {
        if (r.exploded) continue;
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.14;

        ctx.save();
        ctx.fillStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -1.2) {
          r.exploded = true;
          explodeRocket(r.x, r.y, r.color);
        }
      }

      // Gerbes d'étincelles lumineuses avec traînées
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.prevX = s.x;
        s.prevY = s.y;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.965;
        s.vy *= 0.965;
        s.vy += 0.085;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.prevX, s.prevY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        ctx.restore();
      }

      // Confettis festifs en pluie douce
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.16;
        c.vx *= 0.99;
        c.rotation += c.vr;
        if (elapsed > 2400) c.alpha = Math.max(0, c.alpha - 0.02);

        if (c.y > height + 30 || c.alpha <= 0.02) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      const activeWork =
        rockets.some((r) => !r.exploded) || sparks.length > 0 || confetti.length > 0;
      if (activeWork && elapsed < 4400) {
        rafId = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, width, height);
        setIsBursting(false);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.clearTimeout(wave2Timer);
      window.clearTimeout(wave3Timer);
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
      setIsBursting(false);
    };
  }, [burstKey, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="holiday-confetti-canvas"
      data-confetti-active={isBursting ? 'true' : 'false'}
      data-burst-count={String(burstKey)}
      className="fixed inset-0 w-full h-full pointer-events-none z-[450]"
    />
  );
};
