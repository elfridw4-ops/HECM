import { createValueNoise2D } from './passportTimeline';

export interface PaperRenderOptions {
  canvas: HTMLCanvasElement;
  logicalWidth?: number;
  logicalHeight?: number;
  onComplete?: (elapsedMs: number) => void;
}

/**
 * Generates warm archival paper texture in 48-row chunks after first paint:
 * - PRNG mulberry32(1999)
 * - 3 octaves of value noise (6, 26, 110 cells with weights 0.5 / 0.3 / 0.2)
 * - Resolution scaled 0.7x on low-core devices, capped at 1.5x
 * - Sinusoidal 5-curve border + 36-ellipse rosette watermark + light vignette
 */
export function renderPassportPaper({
  canvas,
  logicalWidth = 600,
  logicalHeight = 780,
  onComplete,
}: PaperRenderOptions): () => void {
  let cancelled = false;
  const startTime = performance.now();

  const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency
    ? navigator.hardwareConcurrency
    : 8;
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const resFactor = cores <= 4 ? 0.7 : Math.min(1.5, dpr);

  const width = Math.round(logicalWidth * resFactor);
  const height = Math.round(logicalHeight * resFactor);

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const nLow = createValueNoise2D(1999, 6);
  const nMid = createValueNoise2D(1999 + 17, 26);
  const nHigh = createValueNoise2D(1999 + 53, 110);

  const imgData = ctx.createImageData(width, height);
  const data = imgData.data;

  // Base warm ivory #F6F3EC -> (246, 243, 236)
  const baseR = 246;
  const baseG = 243;
  const baseB = 236;
  const chunkRows = 48;
  let currentRow = 0;

  const drawOrnaments = () => {
    ctx.save();
    ctx.scale(resFactor, resFactor);

    // Subtle light vignette
    const rad = ctx.createRadialGradient(
      logicalWidth * 0.5,
      logicalHeight * 0.48,
      logicalWidth * 0.22,
      logicalWidth * 0.5,
      logicalHeight * 0.5,
      logicalWidth * 0.78
    );
    rad.addColorStop(0, 'rgba(246, 243, 236, 0)');
    rad.addColorStop(1, 'rgba(11, 42, 28, 0.085)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, logicalWidth, logicalHeight);

    // 36-ellipse institutional rosette watermark echoing the HECM emblem
    ctx.save();
    ctx.translate(logicalWidth / 2, logicalHeight * 0.54);
    ctx.strokeStyle = 'rgba(0, 116, 58, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 36; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 36);
      ctx.beginPath();
      ctx.ellipse(0, -68, 22, 64, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Sinusoidal 5-curve border frame
    const pad = 22;
    const innerW = logicalWidth - pad * 2;
    const innerH = logicalHeight - pad * 2;
    ctx.strokeStyle = 'rgba(0, 116, 58, 0.22)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();

    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = pad + t * innerW;
      const y = pad + Math.sin(t * Math.PI * 5) * 2.2;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = logicalWidth - pad + Math.sin(t * Math.PI * 5) * 2.2;
      const y = pad + t * innerH;
      ctx.lineTo(x, y);
    }
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = logicalWidth - pad - t * innerW;
      const y = logicalHeight - pad - Math.sin(t * Math.PI * 5) * 2.2;
      ctx.lineTo(x, y);
    }
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = pad - Math.sin(t * Math.PI * 5) * 2.2;
      const y = logicalHeight - pad - t * innerH;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // Hairline 2x2 grid lines for the 4 stamp zones
    ctx.strokeStyle = 'rgba(20, 24, 26, 0.08)';
    ctx.lineWidth = 1;
    const gridTop = 148;
    const gridBottom = 602;
    const midX = logicalWidth / 2;
    const midY = (gridTop + gridBottom) / 2;
    ctx.beginPath();
    ctx.moveTo(midX, gridTop);
    ctx.lineTo(midX, gridBottom);
    ctx.moveTo(44, midY);
    ctx.lineTo(logicalWidth - 44, midY);
    ctx.stroke();

    ctx.restore();
  };

  const processChunk = () => {
    if (cancelled) return;
    const endRow = Math.min(height, currentRow + chunkRows);

    for (let y = currentRow; y < endRow; y++) {
      const v = y / height;
      for (let x = 0; x < width; x++) {
        const u = x / width;
        const n =
          nLow(u, v) * 0.5 +
          nMid(u, v) * 0.3 +
          nHigh(u, v) * 0.2;
        const delta = (n - 0.5) * 18;
        const idx = (y * width + x) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(baseR + delta)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(baseG + delta * 0.96)));
        data[idx + 2] = Math.max(0, Math.min(255, Math.round(baseB + delta * 0.9)));
        data[idx + 3] = 255;
      }
    }

    currentRow = endRow;
    if (currentRow < height) {
      requestAnimationFrame(processChunk);
    } else {
      ctx.putImageData(imgData, 0, 0);
      drawOrnaments();
      const elapsed = Math.round(performance.now() - startTime);
      console.info(`[passeport] papier généré en ${elapsed} ms`);
      onComplete?.(elapsed);
    }
  };

  const rafId = requestAnimationFrame(processChunk);

  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
  };
}
