export interface HolidayPreferences {
  animationsEnabled: boolean;
  bannerDismissed: boolean;
}

export interface HolidayCopy {
  kicker: string;
  headline: string;
  celebrationButtonLabel: string;
  cardButtonLabel: string;
  celebrationToast: string;
  targetYear: number;
}

export interface HolidayCountdown {
  targetYear: number;
  isNewYearReached: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const STORAGE_KEY = 'hecm_holiday_prefs_v1';

const DEFAULT_PREFS: HolidayPreferences = {
  animationsEnabled: true,
  bannerDismissed: false,
};

/**
 * Détermine si la période festive (Noël et Nouvel An) est active :
 * du 10 décembre au 3 janvier inclus (désactivation automatique dès le 4 janvier).
 */
export function isHolidaySeasonActive(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = janvier, 11 = décembre
  const day = date.getDate();

  if (month === 11 && day >= 10) return true;
  if (month === 0 && day <= 3) return true;
  return false;
}

/**
 * Calcule le décompte exact vers le 1er janvier à 00:00:00 (heure locale).
 */
export function getNewYearCountdown(date: Date = new Date()): HolidayCountdown {
  const month = date.getMonth();
  const year = date.getFullYear();

  if (month === 0) {
    return {
      targetYear: year,
      isNewYearReached: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const targetYear = year + 1;
  const targetTime = new Date(targetYear, 0, 1, 0, 0, 0, 0).getTime();
  const diffMs = Math.max(0, targetTime - date.getTime());

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    targetYear,
    isNewYearReached: diffMs === 0,
    days,
    hours,
    minutes,
    seconds,
  };
}

/**
 * Fournit les messages institutionnels adaptés à la date (Noël en décembre, Nouvel An en janvier).
 */
export function getHolidayCopy(date: Date = new Date()): HolidayCopy {
  const month = date.getMonth();
  const year = date.getFullYear();
  const targetYear = month === 11 ? year + 1 : year;

  if (month === 0) {
    return {
      kicker: `Nouvel An ${targetYear} · HECM École Leader`,
      headline: `Bonne et heureuse année ${targetYear} ! Meilleurs vœux de réussite académique et professionnelle.`,
      celebrationButtonLabel: `Feux ${targetYear}`,
      cardButtonLabel: `Carte de vœux`,
      celebrationToast: `HECM — École Leader vous souhaite une excellente année ${targetYear}, riche en succès et en projets.`,
      targetYear,
    };
  }

  return {
    kicker: `Édition Fêtes · HECM École Leader`,
    headline: `Joyeuses fêtes de Noël et cap sur une brillante année ${targetYear}.`,
    celebrationButtonLabel: `Feux ${targetYear}`,
    cardButtonLabel: `Carte de vœux`,
    celebrationToast: `Joyeuses fêtes de fin d’année et cap sur une brillante année ${targetYear} avec HECM — École Leader.`,
    targetYear,
  };
}

export function loadHolidayPreferences(
  storage?: Pick<Storage, 'getItem'> | null
): HolidayPreferences {
  const targetStorage =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;

  if (!targetStorage) return { ...DEFAULT_PREFS };

  try {
    const raw = targetStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<HolidayPreferences>;
    return {
      animationsEnabled:
        typeof parsed.animationsEnabled === 'boolean'
          ? parsed.animationsEnabled
          : DEFAULT_PREFS.animationsEnabled,
      bannerDismissed:
        typeof parsed.bannerDismissed === 'boolean'
          ? parsed.bannerDismissed
          : DEFAULT_PREFS.bannerDismissed,
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function saveHolidayPreferences(
  prefs: HolidayPreferences,
  storage?: Pick<Storage, 'setItem'> | null
): void {
  const targetStorage =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;

  if (!targetStorage) return;

  try {
    targetStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or private-mode restriction errors
  }
}
