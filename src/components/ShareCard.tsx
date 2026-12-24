import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Share2 } from 'lucide-react';
import { buildSocialShareTargets } from '../utils/seoMetadata';

interface ShareCardProps {
  heading: string;
  shareUrl: string;
  title: string;
  summary: string;
  copyLabel: string;
  copiedLabel: string;
}

export const ShareCard: React.FC<ShareCardProps> = ({
  heading,
  shareUrl,
  title,
  summary,
  copyLabel,
  copiedLabel,
}) => {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [shareUrl]);

  useEffect(() => {
    setCanNativeShare(
      typeof navigator !== 'undefined' && typeof navigator.share === 'function'
    );
  }, []);

  const targets = buildSocialShareTargets({
    url: shareUrl,
    title,
    summary,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      return;
    }
    try {
      await navigator.share({
        title,
        text: summary,
        url: shareUrl,
      });
    } catch {
      // L’utilisateur a fermé le panneau de partage volontairement
    }
  };

  return (
    <div className="bg-white border border-[#14181A]/12 rounded-sm p-6 space-y-4">
      <div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4A524E]">
          {heading}
        </p>
        <p className="mt-1.5 text-[14px] leading-[1.5] text-[#4A524E]">
          Diffusez cette page avec son aperçu enrichi sur WhatsApp ou vos réseaux professionnels.
        </p>
      </div>

      {/* Bouton principal de copie du lien */}
      <button
        type="button"
        onClick={handleCopy}
        className="w-full inline-flex items-center justify-center gap-2 border border-[#14181A]/20 hover:border-[#00743A] bg-[#F6F3EC] hover:bg-white text-[#14181A] font-medium text-[15px] px-4 py-2.5 min-h-[44px] rounded-sm cursor-pointer focus-ring-light"
        style={{
          transitionProperty: 'background-color, border-color',
          transitionDuration: '180ms',
        }}
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-[#00743A]" aria-hidden="true" />
            <span className="text-[#00743A] font-semibold">{copiedLabel}</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" aria-hidden="true" />
            <span>{copyLabel}</span>
          </>
        )}
      </button>

      {/* Réseaux sociaux externes (grille éditoriale 2×2 rectangulaire) */}
      <div className="grid grid-cols-2 gap-2" role="group" aria-label={heading}>
        <a
          href={targets.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Partager sur WhatsApp (nouvelle fenêtre)"
          className="inline-flex items-center justify-center gap-1.5 border border-[#14181A]/16 hover:border-[#00743A] hover:text-[#00743A] bg-white text-[#14181A] font-medium text-[13px] px-3 py-2.5 min-h-[44px] rounded-sm focus-ring-light"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={targets.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Partager sur LinkedIn (nouvelle fenêtre)"
          className="inline-flex items-center justify-center gap-1.5 border border-[#14181A]/16 hover:border-[#00743A] hover:text-[#00743A] bg-white text-[#14181A] font-medium text-[13px] px-3 py-2.5 min-h-[44px] rounded-sm focus-ring-light"
        >
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>

        <a
          href={targets.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Partager sur Facebook (nouvelle fenêtre)"
          className="inline-flex items-center justify-center gap-1.5 border border-[#14181A]/16 hover:border-[#00743A] hover:text-[#00743A] bg-white text-[#14181A] font-medium text-[13px] px-3 py-2.5 min-h-[44px] rounded-sm focus-ring-light"
        >
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Facebook</span>
        </a>

        <a
          href={targets.x}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Partager sur X (nouvelle fenêtre)"
          className="inline-flex items-center justify-center gap-1.5 border border-[#14181A]/16 hover:border-[#00743A] hover:text-[#00743A] bg-white text-[#14181A] font-medium text-[13px] px-3 py-2.5 min-h-[44px] rounded-sm focus-ring-light"
        >
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>X (Twitter)</span>
        </a>
      </div>

      {canNativeShare && (
        <button
          type="button"
          onClick={handleNativeShare}
          className="w-full inline-flex items-center justify-center gap-2 border border-[#00743A]/35 text-[#00743A] hover:bg-[#00743A] hover:text-white font-semibold text-[14px] px-4 py-2.5 min-h-[44px] rounded-sm cursor-pointer focus-ring-light transition-colors"
        >
          <Share2 className="w-4 h-4" aria-hidden="true" />
          <span>Partager via l’appareil</span>
        </button>
      )}

      <div className="sr-only" aria-live="polite">
        {copied ? copiedLabel : ''}
      </div>
    </div>
  );
};
