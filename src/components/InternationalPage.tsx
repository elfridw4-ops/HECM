import React, { useState } from 'react';
import { ArrowRight, Globe, Laptop, Microscope, Play } from 'lucide-react';
import { SiteContent } from '../i18n/content';
import { PartnershipsShowcase } from './PartnershipsShowcase';

interface InternationalPageProps {
  passportContent: SiteContent['passport'];
  voicesContent: SiteContent['voices'];
  onNavigate: (url: string) => void;
  onOpenEnrol: (defaultCycle?: string) => void;
}

export const InternationalPage: React.FC<InternationalPageProps> = ({
  passportContent,
  voicesContent,
  onNavigate,
  onOpenEnrol,
}) => {
  const [loadedVideoIds, setLoadedVideoIds] = useState<Record<string, boolean>>({});

  const featuredVideos = voicesContent.items.filter((v) =>
    ['partenariat-shandong', 'laboratoire-lacqe'].includes(v.id)
  );

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(url);
  };

  return (
    <div className="bg-[#F6F3EC] text-[#14181A]">
      {/* HÉROS — Collage asymétrique à deux photos sur Vert Nuit */}
      <header className="bg-[#0B2A1C] text-[#F6F3EC] pt-[122px] pb-20 px-[4.4%] overflow-x-clip">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[3fr_6fr_3fr] gap-8 lg:gap-8 items-center">
          {/* Photo décalée à gauche */}
          <figure className="hidden lg:block lg:mt-14">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#F6F3EC]/18 bg-[#0B2A1C]">
              <img
                src="/assets/international/shandong-atelier.jpg"
                alt="Séance pratique encadrée entre HECM et ses partenaires de l’Université Polytechnique de Shandong"
                width={800}
                height={600}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-2.5 text-[14px] text-[#F6F3EC]/80">
              Encadrement académique · HECM × Shandong
            </figcaption>
          </figure>

          {/* Message éditorial central */}
          <div className="text-left lg:text-center flex flex-col lg:items-center">
            <nav aria-label="Fil d’Ariane" className="text-[14px] text-[#F6F3EC]/80">
              <ol className="flex flex-wrap items-center gap-2 lg:justify-center">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleNavClick(e, '/')}
                    className="hover:text-white underline-offset-4 hover:underline focus-ring-dark rounded-sm"
                  >
                    Accueil
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#F6F3EC] font-medium">
                  International & Passeport
                </li>
              </ol>
            </nav>

            <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
              Passeport HECM · International & Entreprises
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.35rem,3.6vw,3.75rem)] leading-[1.06] tracking-[-0.015em] text-[#F6F3EC] [text-wrap:balance]">
              <span className="block">Commencez au Bénin.</span>{' '}
              <span className="block italic">Ouvrez-vous au monde.</span>
            </h1>

            <p className="mt-5 text-[17px] lg:text-[18px] leading-[1.6] text-[#F6F3EC]/88 max-w-[50ch]">
              Un parcours balisé de la Licence jusqu’au premier poste, adossé aux accords avec l’Université Polytechnique de Shandong (Chine), ESDES Lyon Business School (France), le Collège Ellis (Canada) et l’IPSIC (Niger), au centre ICDL et au réseau d’entreprises partenaires au Bénin.
            </p>

            <div className="mt-8 flex flex-wrap lg:justify-center items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenEnrol('mobilite')}
                className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[16px] px-7 py-3 min-h-[48px] rounded cursor-pointer shadow-sm focus-ring-dark"
              >
                Demander une orientation
              </button>
              <a
                href="/formations/mobilite-shandong-1-2-1"
                onClick={(e) => handleNavClick(e, '/formations/mobilite-shandong-1-2-1')}
                className="btn-hecm inline-flex items-center gap-2 bg-[#00743A] hover:bg-[#00552B] text-white font-medium text-[15px] px-6 py-3 min-h-[48px] rounded focus-ring-dark"
              >
                <span>Programme 1‑2‑1 Chine</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Photo décalée à droite (format 4/3 préservant toute la promotion de 6 étudiants) */}
          <figure className="lg:-mt-12">
            <div className="aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#F6F3EC]/18 bg-[#0B2A1C]">
              <img
                src="/assets/passeport/etape-03-mobilite.jpg"
                alt="Première cohorte de six étudiants béninois de HECM en partance pour l’Université Polytechnique de Shandong en Chine"
                width={800}
                height={600}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-[50%_25%]"
              />
            </div>
            <figcaption className="mt-2.5 text-[14px] text-[#F6F3EC]/80">
              Cohorte 1‑2‑1 · Université Polytechnique de Shandong (août 2026)
            </figcaption>
          </figure>
        </div>
      </header>

      {/* BANDEAU 2 — Parcours chronologique Passeport HECM en 4 étapes */}
      <section aria-labelledby="passport-steps-heading" className="bg-[#F6F3EC] py-20 px-[4.4%] border-b border-[#14181A]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
              {passportContent.kicker}
            </p>
            <h2
              id="passport-steps-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A]"
            >
              {passportContent.title}
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#4A524E]">
              {passportContent.intro}
            </p>
          </div>

          <div className="mt-14 space-y-16">
            {passportContent.steps.map((step, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={step.index}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-[#14181A]/12"
                >
                  <figure
                    className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#0B2A1C] border border-[#14181A]/12">
                      <img
                        src={step.imageSrc}
                        alt={step.altText}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[15px] text-[#4A524E]">
                      {step.photoCaption}
                    </figcaption>
                  </figure>

                  <div
                    className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <p className="text-[13px] font-semibold uppercase tracking-[0.07em] text-[#00743A] tabular-nums">
                      {step.badge}
                    </p>
                    <h3 className="mt-2 font-display text-[32px] lg:text-[40px] leading-[1.08] text-[#14181A]">
                      <span className="tabular-nums text-[#00743A] mr-3">
                        {step.index}
                      </span>
                      <span>{step.title}</span>
                    </h3>
                    <p className="mt-4 text-[17px] leading-[1.65] text-[#14181A]">
                      {step.description}
                    </p>
                    <p className="mt-4 text-[15px] font-medium text-[#4A524E]">
                      {step.proofHighlight}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BANDEAU 3 — 3 piliers institutionnels vérifiés */}
      <section aria-labelledby="pillars-heading" className="bg-white py-20 px-[4.4%] border-b border-[#14181A]/10">
        <div className="max-w-[1320px] mx-auto">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
            Dispositifs & accréditations
          </p>
          <h2
            id="pillars-heading"
            className="mt-2 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A]"
          >
            Trois leviers concrets vers l’emploi.
          </h2>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <article className="pt-6 border-t-2 border-[#00743A] flex flex-col justify-between">
              <div>
                <Globe className="w-6 h-6 text-[#00743A]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-[28px] leading-[1.15] text-[#14181A]">
                  Mobilité 1‑2‑1 Chine
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#4A524E]">
                  1re année à HECM (fondamentaux, chinois, anglais), 2 ans à l’Université Polytechnique de Shandong en robotique et informatique. Première cohorte de 6 étudiants partie fin août 2026.
                </p>
              </div>
              <a
                href="/formations/mobilite-shandong-1-2-1"
                onClick={(e) => handleNavClick(e, '/formations/mobilite-shandong-1-2-1')}
                className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] underline-offset-4 hover:underline focus-ring-light self-start"
              >
                <span>Lire la fiche détaillée</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>

            <article className="pt-6 border-t-2 border-[#00743A] flex flex-col justify-between">
              <div>
                <Laptop className="w-6 h-6 text-[#00743A]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-[28px] leading-[1.15] text-[#14181A]">
                  Centre ICDL & e-learning
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#4A524E]">
                  Certification internationale des compétences numériques adossée aux filières et plateforme officielle de cours à distance pour accompagner les étudiants et professionnels.
                </p>
              </div>
              <a
                href="https://www.hecm-elearning.net"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] underline-offset-4 hover:underline focus-ring-light self-start"
              >
                <span>Accéder à hecm-elearning.net</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>

            <article className="pt-6 border-t-2 border-[#00743A] flex flex-col justify-between">
              <div>
                <Microscope className="w-6 h-6 text-[#00743A]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-[28px] leading-[1.15] text-[#14181A]">
                  Laboratoire LACQE & CCIB
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#4A524E]">
                  Laboratoire d’analyses des eaux inauguré fin 2025 pour la pratique scientifique et agroalimentaire, renforcé par l’appartenance de HECM à la Chambre de Commerce et d’Industrie du Bénin.
                </p>
              </div>
              <a
                href="/formations/licence-cqga"
                onClick={(e) => handleNavClick(e, '/formations/licence-cqga')}
                className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] underline-offset-4 hover:underline focus-ring-light self-start"
              >
                <span>Découvrir la filière CQGA</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* BANDEAU 4 & 5 — Partenaires officiels (logos) et terrains de stages attestés */}
      <PartnershipsShowcase />

      {/* BANDEAU 6 — Reportages vidéo officiels (chargement au clic) */}
      {featuredVideos.length > 0 && (
        <section aria-labelledby="intl-videos-heading" className="bg-[#F6F3EC] py-20 px-[4.4%]">
          <div className="max-w-[1320px] mx-auto">
            <h2
              id="intl-videos-heading"
              className="font-display text-[clamp(2rem,3vw,2.8rem)] leading-[1.12] text-[#14181A]"
            >
              Reportages officiels.
            </h2>
            <p className="mt-2 text-[15px] text-[#4A524E]">
              {voicesContent.privacyNote}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredVideos.map((video) => {
                const isLoaded = Boolean(loadedVideoIds[video.id] && video.youtubeId);
                return (
                  <figure key={video.id} className="group">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#0B2A1C] border border-[#14181A]/12">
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
                          <img
                            src={
                              video.id === 'partenariat-shandong'
                                ? '/assets/passeport/etape-03-mobilite.jpg'
                                : '/assets/campus/abomey-calavi.jpg'
                            }
                            alt={video.altText}
                            width={1280}
                            height={720}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-[50%_25%] transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[#0B2A1C]/25"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setLoadedVideoIds((prev) => ({ ...prev, [video.id]: true }))
                            }
                            aria-label={`${voicesContent.playLabel} : ${video.title}`}
                            className="btn-hecm absolute inset-0 w-full h-full flex items-end justify-start p-4 cursor-pointer focus-ring-dark"
                          >
                            <span className="inline-flex items-center gap-2 bg-[#F6F3EC] text-[#14181A] font-semibold text-[14px] px-4 py-2 min-h-[40px] rounded-sm shadow-md">
                              <Play
                                className="w-3.5 h-3.5 fill-[#B5121B] text-[#B5121B]"
                                aria-hidden="true"
                              />
                              <span>{voicesContent.playLabel}</span>
                            </span>
                          </button>
                        </>
                      )}
                    </div>
                    <figcaption className="mt-4">
                      <h3 className="font-medium text-[20px] leading-snug text-[#14181A]">
                        {video.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-[1.55] text-[#4A524E]">
                        {video.subtitle}
                      </p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
