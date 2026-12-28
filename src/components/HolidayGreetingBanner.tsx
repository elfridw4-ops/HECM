import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  getNewYearCountdown,
  HolidayCopy,
  HolidayCountdown,
} from '../utils/holidaySeason';

interface HolidayGreetingBannerProps {
  copy: HolidayCopy;
  animationsEnabled: boolean;
  celebrated?: boolean;
  onToggleAnimations: () => void;
  onCelebrate: () => void;
  onOpenCard: () => void;
  onDismiss: () => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Bandeau festif haut de gamme avec décompte en direct vers 2027,
 * déclencheur de feux d’artifice, ouverture de la carte de vœux et interrupteur d’ambiance.
 */
export const HolidayGreetingBanner: React.FC<HolidayGreetingBannerProps> = ({
  copy,
  animationsEnabled,
  celebrated = false,
  onToggleAnimations,
  onCelebrate,
  onOpenCard,
  onDismiss,
}) => {
  const [countdown, setCountdown] = useState<HolidayCountdown>(() =>
    getNewYearCountdown()
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getNewYearCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Vœux de fin d’année, décompte 2027 et contrôle des animations festives"
      data-testid="holiday-greeting-banner"
      className="relative overflow-hidden bg-gradient-to-r from-[#0B2A1C] via-[#113C28] to-[#0B2A1C] text-[#F6F3EC] border-t border-b border-[#D4AF37]/40 px-[4.4%] py-4"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        {/* Bloc gauche : message institutionnel */}
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div
            data-testid="holiday-pine-emblem"
            className="w-10 h-10 rounded border border-[#D4AF37]/45 bg-[#0A291B]/80 flex items-center justify-center shrink-0 shadow-sm"
          >
            <svg
              viewBox="0 0 28 28"
              className="w-6 h-6"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Tronc */}
              <rect x="12" y="21.5" width="4" height="4" rx="0.8" fill="#B5804A" />
              {/* Étages du sapin */}
              <polygon
                points="14,10 5,22 23,22"
                fill="#0D8A47"
                stroke="#F7D97E"
                strokeOpacity="0.6"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
              <polygon
                points="14,6.5 7,16.5 21,16.5"
                fill="#14A85A"
                stroke="#F7D97E"
                strokeOpacity="0.65"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
              <polygon
                points="14,3.5 9.2,11.5 18.8,11.5"
                fill="#1FC46D"
                stroke="#F7D97E"
                strokeOpacity="0.75"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
              {/* Cime et petites boules décoratives */}
              <circle cx="14" cy="3" r="1.4" fill="#FFF2B8" />
              <circle cx="12" cy="14" r="1.15" fill="#E33B46" />
              <circle cx="16.5" cy="15.5" r="1.15" fill="#FFF2B8" />
              <circle cx="10.2" cy="19.5" r="1.15" fill="#F7D97E" />
              <circle cx="17.2" cy="19.5" r="1.15" fill="#E33B46" />
            </svg>
          </div>
          <div className="min-w-0" aria-live="polite">
            <p className="text-[12px] tracking-[0.08em] uppercase text-[#F7D97E] font-medium">
              {copy.kicker}
            </p>
            <p
              data-testid="holiday-banner-message"
              className="text-[15px] sm:text-[17px] leading-snug text-[#F6F3EC] mt-0.5"
            >
              {celebrated ? copy.celebrationToast : copy.headline}
            </p>
          </div>
        </div>

        {/* Bloc droit : décompte en direct + actions */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 xl:gap-5 shrink-0">
          {/* Décompte typographique tabular-nums */}
          {!countdown.isNewYearReached ? (
            <div
              data-testid="holiday-countdown"
              aria-label={`Compte à rebours vers ${countdown.targetYear}`}
              className="flex items-center gap-3 border-r-0 sm:border-r border-[#D4AF37]/25 sm:pr-5"
            >
              {[
                { val: pad2(countdown.days), label: 'J' },
                { val: pad2(countdown.hours), label: 'H' },
                { val: pad2(countdown.minutes), label: 'M' },
                { val: pad2(countdown.seconds), label: 'S' },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#D4AF37]/55 text-sm">
                      :
                    </span>
                  )}
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-[24px] leading-none text-[#FFF2B8] tabular-nums">
                      {unit.val}
                    </span>
                    <span className="text-[11px] font-medium text-[#F6F3EC]/70 uppercase">
                      {unit.label}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          ) : (
            <p
              data-testid="holiday-countdown"
              className="font-display text-[22px] text-[#FFF2B8] sm:border-r border-[#D4AF37]/25 sm:pr-5"
            >
              Bonne année {countdown.targetYear}
            </p>
          )}

          {/* Boutons d'action */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onCelebrate}
              className="btn-hecm inline-flex items-center justify-center bg-[#D4AF37] hover:bg-[#E7C860] text-[#0B2A1C] text-[14px] font-semibold px-4 py-2 min-h-[40px] rounded whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-ring-dark"
            >
              {copy.celebrationButtonLabel}
            </button>

            <button
              type="button"
              onClick={onOpenCard}
              data-testid="holiday-open-card"
              className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white text-[14px] font-semibold px-4 py-2 min-h-[40px] rounded whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-ring-dark"
            >
              {copy.cardButtonLabel}
            </button>

            <button
              type="button"
              onClick={onToggleAnimations}
              aria-pressed={animationsEnabled}
              data-testid="holiday-animations-toggle"
              className="inline-flex items-center justify-center border border-[#F6F3EC]/28 hover:border-[#F6F3EC]/55 bg-[#0B2A1C]/60 hover:bg-[#0B2A1C] text-[#F6F3EC] text-[14px] font-medium px-3.5 py-2 min-h-[40px] rounded whitespace-nowrap shrink-0 cursor-pointer focus-ring-dark transition-colors"
            >
              {animationsEnabled ? 'Ambiance : Activée' : 'Ambiance : Coupée'}
            </button>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Fermer le bandeau de vœux"
              data-testid="holiday-banner-dismiss"
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded text-[#F6F3EC]/75 hover:text-[#F6F3EC] hover:bg-[#F6F3EC]/12 cursor-pointer focus-ring-dark transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
