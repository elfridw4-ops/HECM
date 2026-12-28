import React from 'react';

interface HolidayHeroFrameProps {
  active: boolean;
  reducedMotion: boolean;
}

/**
 * Ornement architectural de coin (rameaux de sapin et boules de Noël satinées aux couleurs HECM)
 * suspendu discrètement dans l’angle supérieur droit du Hero sur grand écran.
 */
export const HolidayHeroFrame: React.FC<HolidayHeroFrameProps> = ({
  active,
  reducedMotion,
}) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="holiday-hero-ornaments"
      className="hidden lg:block pointer-events-none select-none absolute top-[92px] right-4 xl:right-8 z-[6] w-[240px] h-[165px]"
    >
      <svg
        viewBox="0 0 240 165"
        className="w-full h-full overflow-visible drop-shadow-[0_10px_20px_rgba(11,42,28,0.45)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="bauble-crimson" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF7A82" />
            <stop offset="45%" stopColor="#B5121B" />
            <stop offset="100%" stopColor="#5C050B" />
          </radialGradient>
          <radialGradient id="bauble-gold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#7C5E10" />
          </radialGradient>
          <radialGradient id="bauble-emerald" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#6AF0A8" />
            <stop offset="45%" stopColor="#00743A" />
            <stop offset="100%" stopColor="#052E1A" />
          </radialGradient>
        </defs>

        {/* Rameau doré & sapin stylisé dans l'angle */}
        <path
          d="M 240 0 Q 170 8 92 22 Q 168 30 240 42"
          fill="none"
          stroke="#0A3A23"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 238 4 Q 166 14 102 24"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.4"
          strokeOpacity="0.85"
        />
        <path
          d="M 235 16 Q 195 24 148 36"
          fill="none"
          stroke="#15854B"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />

        {/* Boule 1 : Rouge HECM (grande, oscillant doucement) */}
        <g className={reducedMotion ? '' : 'holiday-sway holiday-sway-a'}>
          <line x1="176" y1="16" x2="176" y2="70" stroke="#D4AF37" strokeWidth="1.3" />
          <rect x="171" y="67" width="10" height="6" rx="1.5" fill="#D4AF37" />
          <circle cx="176" cy="92" r="20" fill="url(#bauble-crimson)" />
          <path
            d="M 176 80 L 178.5 87.5 L 186 90 L 178.5 92.5 L 176 100 L 173.5 92.5 L 166 90 L 173.5 87.5 Z"
            fill="#F7D97E"
            fillOpacity="0.9"
          />
        </g>

        {/* Boule 2 : Or champagne (moyenne) */}
        <g className={reducedMotion ? '' : 'holiday-sway holiday-sway-b'}>
          <line x1="126" y1="22" x2="126" y2="54" stroke="#D4AF37" strokeWidth="1.2" />
          <rect x="122" y="51" width="8" height="5" rx="1.5" fill="#B5121B" />
          <circle cx="126" cy="70" r="15" fill="url(#bauble-gold)" />
          <circle cx="121" cy="64" r="3" fill="#FFFFFF" fillOpacity="0.55" />
        </g>

        {/* Boule 3 : Vert émeraude HECM (haute) */}
        <g className={reducedMotion ? '' : 'holiday-sway holiday-sway-c'}>
          <line x1="214" y1="26" x2="214" y2="92" stroke="#D4AF37" strokeWidth="1.2" />
          <rect x="210" y="89" width="8" height="5" rx="1.5" fill="#D4AF37" />
          <circle cx="214" cy="109" r="16" fill="url(#bauble-emerald)" />
          <path
            d="M 200 109 Q 214 116 228 109"
            fill="none"
            stroke="#F7D97E"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />
        </g>
      </svg>
    </div>
  );
};
