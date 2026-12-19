import React from 'react';

interface HecmLogoProps {
  className?: string;
  compact?: boolean;
  onLightPill?: boolean;
}

/**
 * Official HECM — École Leader brand mark (untouched authentic logo PNG).
 * Transparent background integrates cleanly on both Vert Nuit (#0B2A1C) and light surfaces.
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
        onLightPill ? 'bg-[#F6F3EC] px-3 py-2 rounded-sm shadow-sm' : ''
      } ${className}`}
    >
      <img
        src="/assets/brand/hecm-logo-officiel.png"
        alt="HECM — École Leader"
        width={640}
        height={409}
        decoding="async"
        className={`${
          compact ? 'h-9 sm:h-10' : 'h-11 sm:h-12'
        } w-auto object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]`}
      />
    </span>
  );
};
