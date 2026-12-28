import React from 'react';

interface HolidayGarlandProps {
  active: boolean;
  reducedMotion: boolean;
}

/**
 * Guirlande festive lumineuse à double rangée (feuillage sapin stylisé, fil d'or et perles lumineuses)
 * suspendue sous l'en-tête fixe sans ajouter de hauteur bloquante.
 */
export const HolidayGarland: React.FC<HolidayGarlandProps> = ({
  active,
  reducedMotion,
}) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="holiday-garland"
      data-animated={reducedMotion ? 'false' : 'true'}
      className="pointer-events-none select-none absolute left-0 right-0 top-full h-[30px] overflow-hidden"
    >
      <svg
        width="100%"
        height="30"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-[30px]"
      >
        <defs>
          <radialGradient id="hecm-glow-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6CC" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#F7D97E" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hecm-glow-crimson" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD6D9" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#E33B46" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#B5121B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hecm-glow-ivory" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#F6F3EC" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#F6F3EC" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hecm-glow-emerald" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C9FFE1" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#19C36A" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00743A" stopOpacity="0" />
          </radialGradient>

          <pattern
            id="hecm-holiday-garland-pattern"
            width="220"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            {/* Guirlande de sapin arquée */}
            <path
              d="M 0 2 Q 55 17 110 2 Q 165 17 220 2"
              fill="none"
              stroke="#073D24"
              strokeOpacity="0.72"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 0 2 Q 55 17 110 2 Q 165 17 220 2"
              fill="none"
              stroke="#0E6B3D"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeDasharray="3 3"
            />
            {/* Ruban doré entrelacé */}
            <path
              d="M 0 1.5 Q 55 19 110 1.5 Q 165 19 220 1.5"
              fill="none"
              stroke="#D4AF37"
              strokeOpacity="0.88"
              strokeWidth="1.25"
            />

            {/* Petite étoile dorée suspendue au creux des arches */}
            <g className={reducedMotion ? '' : 'holiday-bulb holiday-bulb-a'}>
              <line x1="55" y1="10" x2="55" y2="17" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.75" />
              <path
                d="M 55 16 L 56.5 20 L 60.5 21.5 L 56.5 23 L 55 27 L 53.5 23 L 49.5 21.5 L 53.5 20 Z"
                fill="#F7D97E"
              />
            </g>
            <g className={reducedMotion ? '' : 'holiday-bulb holiday-bulb-c'}>
              <line x1="165" y1="10" x2="165" y2="17" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.75" />
              <path
                d="M 165 16 L 166.5 20 L 170.5 21.5 L 166.5 23 L 165 27 L 163.5 23 L 159.5 21.5 L 163.5 20 Z"
                fill="#FFF3C4"
              />
            </g>

            {/* Ampoules lumineuses avec halo radial */}
            <g className={reducedMotion ? '' : 'holiday-bulb holiday-bulb-a'}>
              <circle cx="24" cy="7" r="9" fill="url(#hecm-glow-gold)" />
              <circle cx="24" cy="7" r="2.7" fill="#FFF2B8" />
            </g>
            <g className={reducedMotion ? '' : 'holiday-bulb holiday-bulb-b'}>
              <circle cx="86" cy="7" r="9" fill="url(#hecm-glow-crimson)" />
              <circle cx="86" cy="7" r="2.6" fill="#E33B46" />
            </g>
            <g className={reducedMotion ? '' : 'holiday-bulb holiday-bulb-c'}>
              <circle cx="110" cy="3.5" r="8.5" fill="url(#hecm-glow-ivory)" />
              <circle cx="110" cy="3.5" r="2.5" fill="#FFFFFF" />
            </g>
            <g className={reducedMotion ? '' : 'holiday-bulb holiday-bulb-d'}>
              <circle cx="136" cy="7" r="9" fill="url(#hecm-glow-emerald)" />
              <circle cx="136" cy="7" r="2.6" fill="#27D177" />
            </g>
            <g className={reducedMotion ? '' : 'holiday-bulb holiday-bulb-b'}>
              <circle cx="196" cy="7" r="9" fill="url(#hecm-glow-gold)" />
              <circle cx="196" cy="7" r="2.7" fill="#F7D97E" />
            </g>
          </pattern>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="30"
          fill="url(#hecm-holiday-garland-pattern)"
        />
      </svg>
    </div>
  );
};
