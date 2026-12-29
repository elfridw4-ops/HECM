import {
  HeritageEpochId,
  HeritageMilestone,
} from '../data/heritage';

/** Filtre les étapes chronologiques selon le thème sélectionné */
export function filterHeritageMilestones(
  milestones: readonly HeritageMilestone[],
  epoch: HeritageEpochId
): HeritageMilestone[] {
  if (epoch === 'toutes') {
    return [...milestones];
  }
  return milestones.filter((item) => item.epoch === epoch);
}

/** Compte le nombre d’étapes par filtre pour afficher des repères fiables */
export function countMilestonesByEpoch(
  milestones: readonly HeritageMilestone[]
): Record<HeritageEpochId, number> {
  const counts: Record<HeritageEpochId, number> = {
    toutes: milestones.length,
    fondation: 0,
    gouvernance: 0,
    certifications: 0,
  };

  for (const item of milestones) {
    counts[item.epoch] += 1;
  }

  return counts;
}

export type MilestoneSide = 'left' | 'right';

export interface SerpentineAnchor {
  topX: number;
  topY: number;
  bottomX: number;
  bottomY: number;
  side: MilestoneSide;
}

/** Alterne les cartes entre la gauche et la droite sur desktop */
export function getMilestoneSide(index: number): MilestoneSide {
  return index % 2 === 0 ? 'left' : 'right';
}

/** Calcule une progression de défilement bornée entre 0 et 1 */
export function computeScrollProgress(
  containerTop: number,
  containerHeight: number,
  viewportHeight: number,
  triggerRatio = 0.58
): number {
  if (!Number.isFinite(containerHeight) || containerHeight <= 0) {
    return 0;
  }
  const triggerY = viewportHeight * triggerRatio;
  const raw = (triggerY - containerTop) / containerHeight;
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return raw;
}

/** Détermine l’étape active à partir de la progression courante */
export function computeActiveMilestoneIndex(
  progress: number,
  count: number
): number {
  if (count <= 0) return 0;
  if (progress <= 0) return 0;
  if (progress >= 1) return count - 1;
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.min(count - 1, Math.floor(clamped * count));
}

/** Indique si la ligne a atteint ou dépassé l’étape donnée */
export function isMilestoneReached(
  index: number,
  progress: number,
  count: number
): boolean {
  if (index <= 0) return true;
  if (count <= 1) return true;
  const threshold = index / count;
  return progress >= threshold * 0.92;
}

/**
 * Calcule la fraction [0, 1] du tracé vertical jusqu’au médaillon supérieur
 * de chaque carte afin de synchroniser l’état actif avec le curseur mobile.
 */
export function computeAnchorProgressRatios(
  anchors: readonly SerpentineAnchor[]
): number[] {
  if (anchors.length === 0) return [];
  if (anchors.length === 1) return [0];

  const segmentLengths: number[] = [];
  const cumulativeAtTop: number[] = [0];
  let total = 0;

  for (let i = 0; i < anchors.length; i += 1) {
    const a = anchors[i];
    cumulativeAtTop[i] = total;

    const verticalLen = Math.max(0, a.bottomY - a.topY);
    segmentLengths.push(verticalLen);
    total += verticalLen;

    if (i < anchors.length - 1) {
      const next = anchors[i + 1];
      const dx = Math.abs(next.topX - a.bottomX);
      const dy = Math.max(0, next.topY - a.bottomY);
      // Approximation de la longueur de la courbe en S
      const curveLen = Math.hypot(dx, dy) * 1.12;
      segmentLengths.push(curveLen);
      total += curveLen;
    }
  }

  if (total <= 0) {
    return anchors.map((_, idx) => idx / Math.max(1, anchors.length - 1));
  }

  return cumulativeAtTop.map((len) => Math.max(0, Math.min(1, len / total)));
}

/**
 * Retourne l’indice actif et l’indice le plus avancé atteint par la ligne
 * en fonction des seuils géométriques réels de chaque médaillon.
 */
export function resolveActiveAndReachedFromRatios(
  progress: number,
  topRatios: readonly number[]
): { activeIndex: number; reachedMaxIndex: number } {
  if (topRatios.length === 0) {
    return { activeIndex: 0, reachedMaxIndex: 0 };
  }
  const p = Math.max(0, Math.min(1, progress));
  let reachedMaxIndex = 0;
  for (let i = 1; i < topRatios.length; i += 1) {
    if (p >= topRatios[i] - 0.004) {
      reachedMaxIndex = i;
    }
  }
  return { activeIndex: reachedMaxIndex, reachedMaxIndex };
}

/**
 * Construit un tracé SVG continu en S reliant les cartes alternées
 * gauche / droite du parcours chronologique sur desktop.
 * Les poignées verticales restent strictement monotones (cp1Y <= cp2Y)
 * pour garantir une courbure souple sans pincement ni retournement.
 */
export function buildSerpentinePathD(anchors: readonly SerpentineAnchor[]): string {
  if (anchors.length === 0) return '';

  const first = anchors[0];
  const segments: string[] = [
    `M ${first.topX.toFixed(1)} ${first.topY.toFixed(1)}`,
    `L ${first.bottomX.toFixed(1)} ${first.bottomY.toFixed(1)}`,
  ];

  for (let i = 1; i < anchors.length; i += 1) {
    const prev = anchors[i - 1];
    const curr = anchors[i];
    const dy = Math.max(48, curr.topY - prev.bottomY);
    // Courbure verticale équilibrée et douce dans l’intervalle ouvert
    const cp1Y = prev.bottomY + dy * 0.48;
    const cp2Y = curr.topY - dy * 0.48;

    segments.push(
      `C ${prev.bottomX.toFixed(1)} ${cp1Y.toFixed(1)}, ${curr.topX.toFixed(1)} ${cp2Y.toFixed(1)}, ${curr.topX.toFixed(1)} ${curr.topY.toFixed(1)}`
    );
    segments.push(`L ${curr.bottomX.toFixed(1)} ${curr.bottomY.toFixed(1)}`);
  }

  return segments.join(' ');
}

