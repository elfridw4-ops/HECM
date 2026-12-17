import React from 'react';

interface HecmLogoProps {
  className?: string;
  compact?: boolean;
  onLightPill?: boolean;
}

/**
 * Official HECM — École Leader geometric emblem:
 * Green ellipse (#00A54F) with white "HECM" wordmark and crimson (#EE1C23) "École Leader" banner.
 */
export const HecmLogo: React.FC<HecmLogoProps> = ({
  className = '',
  compact = false,
  onLightPill = false,
}) => {
  return (
    <span
      translate="no"
      className={`inline-flex items-center select-none ${
        onLightPill ? 'bg-white px-3.5 py-2 rounded-md shadow-sm' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 184 68"
        className={compact ? 'h-10 w-auto' : 'h-12 w-auto'}
        aria-hidden="true"
        focusable="false"
      >
        {/* Outer green ellipse */}
        <ellipse cx="92" cy="30" rx="84" ry="26" fill="#00A54F" />
        {/* Crisp inner white border ring */}
        <ellipse
          cx="92"
          cy="30"
          rx="79"
          ry="22"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />
        {/* Central HECM lettering */}
        <text
          x="92"
          y="36"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'EB Garamond', Georgia, serif"
          fontWeight="600"
          fontSize="27"
          letterSpacing="2.5"
        >
          HECM
        </text>
        {/* Red École Leader ribbon banner */}
        <g transform="translate(26, 44)">
          <path
            d="M 2 4 L 130 4 L 126 21 L 6 21 Z"
            fill="#EE1C23"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          <text
            x="66"
            y="16.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'IBM Plex Sans', system-ui, sans-serif"
            fontWeight="600"
            fontSize="10.2"
            letterSpacing="1.2"
          >
            ÉCOLE LEADER
          </text>
        </g>
      </svg>
    </span>
  );
};
