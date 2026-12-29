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
