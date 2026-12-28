import React, { useEffect, useRef, useState } from 'react';
import { Download, Sparkles, X } from 'lucide-react';
import { HolidayCopy } from '../utils/holidaySeason';
import { HecmLogo } from './HecmLogo';

interface HolidayWishesModalProps {
  open: boolean;
  copy: HolidayCopy;
  reducedMotion: boolean;
  onClose: () => void;
  onCelebrate: () => void;
  onOpenEnrol: () => void;
}

/**
 * Carte de vœux interactive HECM — École Leader (édition Noël & Nouvel An),
 * avec reflet doré au survol, déclenchement des feux d’artifice et téléchargement PNG haute définition.
 */
export const HolidayWishesModal: React.FC<HolidayWishesModalProps> = ({
  open,
  copy,
  reducedMotion,
  onClose,
  onCelebrate,
  onOpenEnrol,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDownloaded(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 675;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fond émeraude profond dégradé
    const bg = ctx.createLinearGradient(0, 0, 1200, 675);
    bg.addColorStop(0, '#071F14');
    bg.addColorStop(0.5, '#0F3B27');
    bg.addColorStop(1, '#071F14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 675);

    // Double encadrement doré
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, 1136, 611);
    ctx.strokeStyle = 'rgba(247, 217, 126, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(46, 46, 1108, 583);

    // Poussière d'étoiles dorées
    for (let i = 0; i < 42; i++) {
      const sx = 60 + ((i * 197) % 1080);
      const sy = 60 + ((i * 131) % 555);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(247, 217, 126, 0.55)' : 'rgba(246, 243, 236, 0.45)';
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Typographie institutionnelle
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F7D97E';
    ctx.font = '600 20px "IBM Plex Sans", sans-serif';
    ctx.fillText('HECM — ÉCOLE LEADER · BÉNIN', 600, 150);

    ctx.fillStyle = '#FFF3C4';
    ctx.font = 'italic 600 112px "EB Garamond", Georgia, serif';
    ctx.fillText(`Cap sur ${copy.targetYear}`, 600, 290);

    ctx.fillStyle = '#F6F3EC';
    ctx.font = '400 28px "IBM Plex Sans", sans-serif';
    ctx.fillText(
      'Joyeuses fêtes de Noël et meilleurs vœux de réussite',
      600,
      380
    );
    ctx.fillText(
      'à nos étudiants, diplômés, partenaires et familles.',
      600,
      422
    );

    ctx.fillStyle = 'rgba(247, 217, 126, 0.85)';
    ctx.font = '500 20px "IBM Plex Sans", sans-serif';
    ctx.fillText(
      '25+ ans d’excellence · 10 campus au Bénin · 42 parcours LMD',
      600,
      540
    );

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `carte-voeux-hecm-${copy.targetYear}.png`;
    a.click();
    setDownloaded(true);
  };

  return (
    <div
      className="fixed inset-0 z-[320] flex items-center justify-center p-4 sm:p-6 bg-[#06140D]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-card-heading"
        data-testid="holiday-wishes-modal"
        onClick={(e) => e.stopPropagation()}
        onMouseMove={handleCardMouseMove}
        onMouseLeave={resetTilt}
        className="relative w-full max-w-[660px] rounded-md bg-gradient-to-br from-[#082216] via-[#0F3926] to-[#082216] text-[#F6F3EC] border border-[#D4AF37]/55 shadow-[0_28px_70px_rgba(0,0,0,0.65)] overflow-hidden"
        style={{
          transform: reducedMotion
            ? 'none'
            : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Reflet doré interactif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(247, 217, 126, 0.16), transparent 56%)`,
          }}
        />

        {/* Cadre doré intérieur */}
        <div className="relative z-10 m-3 sm:m-4 border border-[#D4AF37]/35 rounded-sm p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <HecmLogo compact />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Fermer la carte de vœux"
              data-testid="holiday-card-close"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded text-[#F6F3EC]/80 hover:text-white hover:bg-[#F6F3EC]/12 cursor-pointer focus-ring-dark"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#F7D97E] font-medium">
              Vœux officiels · Noël & Nouvel An
            </p>
            <h2
              id="holiday-card-heading"
              className="mt-2 font-display text-[clamp(2.4rem,5vw,3.5rem)] leading-[1.05] text-[#FFF4C4] italic"
            >
              Cap sur {copy.targetYear}
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-[#F6F3EC]/92 max-w-[46ch] mx-auto">
              Toute la communauté de <span className="font-semibold">HECM — École Leader</span> adresse
              ses vœux les plus chaleureux de paix, de santé et de réussite à ses étudiants,
              diplômés, enseignants et partenaires au Bénin et à l’international.
            </p>

            <div className="mt-6 pt-5 border-t border-[#D4AF37]/25 grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="font-display text-[26px] leading-none text-[#F7D97E] tabular-nums">
                  25+
                </p>
                <p className="mt-1 text-[12px] text-[#F6F3EC]/75">ans d’excellence</p>
              </div>
              <div>
                <p className="font-display text-[26px] leading-none text-[#F7D97E] tabular-nums">
                  10
                </p>
                <p className="mt-1 text-[12px] text-[#F6F3EC]/75">campus au Bénin</p>
              </div>
              <div>
                <p className="font-display text-[26px] leading-none text-[#F7D97E] tabular-nums">
                  42
                </p>
                <p className="mt-1 text-[12px] text-[#F6F3EC]/75">parcours LMD</p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCelebrate}
              data-testid="holiday-card-fireworks"
              className="btn-hecm inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#E7C860] text-[#0B2A1C] text-[15px] font-semibold px-5 py-2.5 min-h-[44px] rounded whitespace-nowrap cursor-pointer focus-ring-dark"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Lancer les feux d’artifice</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCard}
              data-testid="holiday-card-download"
              className="btn-hecm inline-flex items-center justify-center gap-2 border border-[#D4AF37]/50 bg-[#0B2A1C]/70 hover:bg-[#0B2A1C] text-[#F6F3EC] text-[15px] font-medium px-4 py-2.5 min-h-[44px] rounded whitespace-nowrap cursor-pointer focus-ring-dark"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{downloaded ? 'Carte téléchargée' : 'Télécharger la carte'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEnrol();
              }}
              className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white text-[15px] font-semibold px-5 py-2.5 min-h-[44px] rounded whitespace-nowrap cursor-pointer focus-ring-dark"
            >
              S’inscrire en {copy.targetYear}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
