import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { SiteContent, VoiceVideoData } from '../i18n/content';
import { useRevealOnce } from '../hooks/useRevealOnce';

interface VoicesSectionProps {
  content: SiteContent['voices'];
  onOpenVideo: (video: VoiceVideoData) => void;
  reducedMotion: boolean;
}

const VideoPosterPreview: React.FC<{
  video: VoiceVideoData;
  index: number;
}> = ({ video, index }) => {
  const [tier, setTier] = useState<'maxres' | 'hq' | 'svg'>(
    video.youtubeId ? 'maxres' : 'svg'
  );

  if (tier === 'svg' || !video.youtubeId) {
    return (
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full"
        role="img"
        aria-label={video.altText}
      >
        <rect width="640" height="400" fill="#0B2A1C" />
        <g
          transform={`translate(${480 - index * 90}, 200)`}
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
      </svg>
    );
  }

  const thumbUrl =
    tier === 'maxres'
      ? `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`
      : `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;

  return (
    <img
      src={thumbUrl}
      alt={video.altText}
      width={1280}
      height={720}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        setTier((prev) => (prev === 'maxres' ? 'hq' : 'svg'));
      }}
      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
      style={{ transitionTimingFunction: 'var(--ease-sceau)' }}
    />
  );
};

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

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {content.items.map((video, idx) => {
            const isLoaded = Boolean(loadedIds[video.id] && video.youtubeId);

            return (
              <figure
                key={video.id}
                className={`group reveal-item ${visible ? 'is-visible' : ''}`}
                style={{
                  transitionDelay: visible ? `${80 + idx * 50}ms` : '0ms',
                }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#0B2A1C] border border-[#14181A]/12">
                  {isLoaded ? (
                    <iframe
                      title={video.title}
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                      className="w-full h-full border-0"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      {/* Real YouTube preview frame (zero player iframe/script until click) */}
                      <div className="absolute inset-0">
                        <VideoPosterPreview video={video} index={idx} />
                      </div>

                      {/* Subtle scrim + top-right tag for clean preview contrast */}
                      <div
                        className="pointer-events-none absolute inset-0 bg-[#0B2A1C]/20 transition-opacity duration-200 group-hover:opacity-80"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute top-3 right-3 px-2 py-0.5 rounded-sm bg-[#0B2A1C]/82 text-[#F6F3EC] text-[11px] font-medium tracking-[0.06em] uppercase tabular-nums"
                        aria-hidden="true"
                      >
                        {video.date ? `${video.duration} · ${video.date}` : video.duration}
                      </span>

                      {/* Click-to-load Play button anchored bottom-left to keep faces clear */}
                      <button
                        type="button"
                        onClick={() => handlePlay(video)}
                        aria-label={`${content.playLabel} : ${video.title}`}
                        className="btn-hecm absolute inset-0 w-full h-full flex items-end justify-start p-3 bg-[#0B2A1C]/5 hover:bg-[#0B2A1C]/25 cursor-pointer focus-ring-dark"
                      >
                        <span className="inline-flex items-center gap-2 bg-[#F6F3EC] text-[#14181A] font-semibold text-[14px] px-4 py-2 min-h-[40px] rounded-sm shadow-md">
                          <Play
                            className="w-3.5 h-3.5 fill-[#B5121B] text-[#B5121B]"
                            aria-hidden="true"
                          />
                          <span>{content.playLabel}</span>
                        </span>
                      </button>
                    </>
                  )}
                </div>

                <figcaption className="mt-4">
                  <h3 className="font-display text-[23px] leading-[1.2] text-[#14181A]">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-[#4A524E]">
                    {video.subtitle}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <a
            href={content.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#00743A] hover:text-[#00552B] underline-offset-4 hover:underline py-2 focus-ring-light"
          >
            <span>{content.channelLabel}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};
