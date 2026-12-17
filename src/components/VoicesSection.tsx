import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { SiteContent, VoiceVideoData } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';

interface VoicesSectionProps {
  content: SiteContent['voices'];
  onOpenVideo: (video: VoiceVideoData) => void;
  reducedMotion: boolean;
}

export const VoicesSection: React.FC<VoicesSectionProps> = ({
  content,
  onOpenVideo,
  reducedMotion,
}) => {
  const { ref, visible } = useRevealOnce<HTMLElement>(reducedMotion);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});

  const handlePlay = (video: VoiceVideoData) => {
    if (video.youtubeId) {
      setLoadedIds((prev) => ({ ...prev, [video.id]: true }));
    } else {
      onOpenVideo(video);
    }
  };

  return (
    <section
      id="voix"
      ref={ref}
      aria-labelledby="voices-heading"
      className="bg-white text-[#14181A] py-24 px-[4.4%]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 reveal-item ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#00743A]">
              {content.kicker}
            </p>
            <h2
              id="voices-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]"
            >
              {content.title}
            </h2>
          </div>
          <p className="text-[14px] text-[#4A524E] max-w-[44ch]">
            {content.privacyNote}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.items.map((video, idx) => {
            const isLoaded = Boolean(loadedIds[video.id] && video.youtubeId);

            return (
              <figure
                key={video.id}
                className={`group reveal-item ${visible ? 'is-visible' : ''}`}
                style={{
                  transitionDelay: visible ? `${100 + idx * 60}ms` : '0ms',
                }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#0B2A1C] border border-[#14181A]/12">
                  {isLoaded ? (
                    <iframe
                      title={video.title}
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                      className="w-full h-full border-0"
                      allow="autoplay; encrypted-media; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      {/* Architectural poster preview (zero external tracker until click) */}
                      <div
                        className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]"
                        style={{ transitionTimingFunction: 'var(--ease-sceau)' }}
                      >
                        <svg
                          viewBox="0 0 640 400"
                          className="w-full h-full"
                          role="img"
                          aria-label={video.altText}
                        >
                          <rect width="640" height="400" fill="#0B2A1C" />
                          <g
                            transform={`translate(${480 - idx * 90}, 200)`}
                            stroke="#F6F3EC"
                            strokeOpacity="0.11"
                            fill="none"
                          >
                            <ellipse cx="0" cy="0" rx="160" ry="70" />
                            <ellipse cx="0" cy="0" rx="115" ry="50" />
                            <ellipse
                              cx="0"
                              cy="0"
                              rx="70"
                              ry="30"
                              stroke="#00A54F"
                              strokeOpacity="0.35"
                            />
                          </g>
                          <line
                            x1="28"
                            y1="32"
                            x2="612"
                            y2="32"
                            stroke="#F6F3EC"
                            strokeOpacity="0.16"
                          />
                          <text
                            x="28"
                            y="56"
                            fill="#F6F3EC"
                            fillOpacity="0.7"
                            fontFamily="'IBM Plex Sans', sans-serif"
                            fontSize="14"
                            letterSpacing="1.6"
                          >
                            HECM · YOUTUBE-NOCOOKIE
                          </text>
                          <text
                            x="584"
                            y="56"
                            textAnchor="end"
                            fill="#F6F3EC"
                            fillOpacity="0.75"
                            fontFamily="'IBM Plex Sans', sans-serif"
                            fontSize="14"
                          >
                            {video.duration}
                          </text>
                        </svg>
                      </div>

                      {/* Click-to-load Play button */}
                      <button
                        type="button"
                        onClick={() => handlePlay(video)}
                        aria-label={`${content.playLabel} : ${video.title}`}
                        className="btn-hecm absolute inset-0 w-full h-full flex items-center justify-center bg-[#0B2A1C]/20 hover:bg-[#0B2A1C]/35 cursor-pointer focus-ring-dark"
                      >
                        <span className="inline-flex items-center gap-2.5 bg-[#F6F3EC] text-[#14181A] font-semibold text-[15px] px-5 py-3 min-h-[44px] rounded-sm shadow-md">
                          <Play
                            className="w-4 h-4 fill-[#B5121B] text-[#B5121B]"
                            aria-hidden="true"
                          />
                          <span>{content.playLabel}</span>
                        </span>
                      </button>
                    </>
                  )}
                </div>

                <figcaption className="mt-4">
                  <h3 className="font-display text-[26px] leading-[1.2] text-[#14181A]">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.5] text-[#4A524E]">
                    {video.subtitle}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
