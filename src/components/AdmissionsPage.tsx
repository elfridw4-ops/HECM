import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CampusItem, Locale, SiteContent } from '../i18n/content';
import {
  EnrolmentFormValues,
  FormFieldErrors,
  generateReferenceCode,
  validateEnrolmentForm,
} from '../utils/enrolmentValidation';

interface AdmissionsPageProps {
  locale: Locale;
  content: SiteContent['admissions'];
  modalLabels: SiteContent['modals'];
  campuses: CampusItem[];
  onNavigate: (url: string) => void;
  onOpenAdviser: () => void;
  onNotify: (message: string) => void;
}

const LICENCE_DOCUMENTS = [
  'Copie légalisée du Baccalauréat ou attestation de réussite',
  'Relevé de notes officiel du Baccalauréat',
  'Acte de naissance et pièce d’identité en cours de validité',
  'Quatre photos d’identité récentes sur fond uni',
];

const MASTER_DOCUMENTS = [
  'Copie légalisée de la Licence (BAC+3) ou diplôme équivalent reconnu',
  'Relevés de notes des semestres de Licence (L1 à L3)',
  'Curriculum vitae actualisé et lettre de motivation professionnelle',
  'Acte de naissance, pièce d’identité et photos d’identité récentes',
];

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  locale,
  content,
  modalLabels,
  campuses,
  onNavigate,
  onOpenAdviser,
  onNotify,
}) => {
  const formRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const cycleRef = useRef<HTMLSelectElement>(null);

  const [values, setValues] = useState<EnrolmentFormValues>({
    fullName: '',
    email: '',
    phone: '',
    cycle: 'licence',
    campus: campuses[0]?.id ?? 'jericho',
    message: '',
  });
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(url);
  };

  const scrollToForm = (defaultCycle?: 'licence' | 'master' | 'mobilite') => {
    if (defaultCycle) {
      setValues((v) => ({ ...v, cycle: defaultCycle }));
      setSubmittedRef(null);
    }
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      nameRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateEnrolmentForm(values, 'enrol', locale);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.cycle) cycleRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    await new Promise((r) => window.setTimeout(r, 380));
    const refCode = generateReferenceCode('HECM');
    setIsSubmitting(false);
    setSubmittedRef(refCode);
    onNotify(`${modalLabels.enrolSuccessTitle} (${refCode})`);
  };

  return (
    <div className="bg-[#F6F3EC] text-[#14181A]">
      {/* HERO — 50/50 Light Editorial Split on Ivoire (inspired by Eud.jpg) */}
      <header className="pt-[88px] bg-[#F6F3EC] border-b border-[#14181A]/12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left editorial column */}
          <div className="px-[4.4%] lg:pl-[8.8%] lg:pr-14 py-12 lg:py-20 flex flex-col justify-center">
            <nav aria-label="Fil d’Ariane" className="text-[14px] text-[#4A524E]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleNavClick(e, '/')}
                    className="hover:text-[#00743A] underline-offset-4 hover:underline focus-ring-light rounded-sm"
                  >
                    Accueil
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-[#14181A]">
                  Admissions
                </li>
              </ol>
            </nav>

            <p className="mt-7 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
              <span className="inline-block w-8 h-px bg-[#00743A]" aria-hidden="true" />
              <span>Admissions & inscriptions · Rentrée 2026</span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.4vw,4.15rem)] leading-[1.06] tracking-[-0.015em] text-[#14181A] [text-wrap:balance]">
              <span className="block">Quatre étapes,</span>
              <span className="block italic underline decoration-[#00743A]/45 decoration-[2px] underline-offset-[8px]">
                un seul parcours.
              </span>
            </h1>

            <p className="mt-6 text-[17px] lg:text-[18px] leading-[1.6] text-[#4A524E] max-w-[46ch]">
              {content.intro}
            </p>

            <div className="mt-7 pt-5 border-t border-[#14181A]/12 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
              <div>
                <p className="text-[12px] uppercase tracking-[0.07em] text-[#4A524E]">
                  Droit d’inscription
                </p>
                <p className="mt-0.5 font-semibold text-[#14181A] tabular-nums">
                  35 000 F CFA
                </p>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[0.07em] text-[#4A524E]">
                  Scolarité Licence (indicative)
                </p>
                <p className="mt-0.5 font-semibold text-[#14181A] tabular-nums">
                  415 000 – 436 000 F CFA / an
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="btn-hecm inline-flex items-center justify-center bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[16px] px-7 py-3 min-h-[48px] rounded whitespace-nowrap cursor-pointer shadow-sm focus-ring-light"
              >
                {content.primaryCta}
              </button>
              <a
                href={content.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hecm inline-flex items-center gap-2 border border-[#00743A] text-[#00743A] hover:bg-[#00552B] hover:border-[#00552B] hover:text-white font-medium text-[15px] px-5 py-3 min-h-[48px] rounded whitespace-nowrap focus-ring-light"
              >
                <span>{content.portalLabel}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right full-height editorial photo column */}
          <figure className="relative bg-[#0B2A1C] flex flex-col justify-between">
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[540px] w-full overflow-hidden">
              <img
                src="/assets/passeport/etape-04-carriere.jpg"
                alt="Remise officielle de distinctions académiques en toges vert et blanc HECM"
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>
            <figcaption className="bg-[#F6F3EC] border-t border-[#14181A]/12 px-[4.4%] lg:px-8 py-3.5 text-[15px] leading-[1.45] text-[#4A524E]">
              Remise officielle de distinctions académiques en toges vert et blanc HECM.
            </figcaption>
          </figure>
        </div>
      </header>

      {/* BAND 2 — Horizontal numbered admissions timeline (inspired by Ashoka.jpg) */}
      <section aria-labelledby="timeline-heading" className="bg-white py-20 px-[4.4%] border-b border-[#14181A]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                Calendrier & démarche
              </p>
              <h2
                id="timeline-heading"
                className="mt-2 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A]"
              >
                De l’orientation à votre rentrée.
              </h2>
            </div>
            <p className="text-[15px] text-[#4A524E] max-w-[44ch]">
              Les dates exactes de rentrée et les modalités d’échelonnement sont confirmées par la scolarité selon votre filière et votre campus.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {content.steps.map((step, idx) => (
              <li
                key={step.num}
                className="relative pt-6 border-t border-[#14181A]/18 flex flex-col"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[36px] leading-none text-[#00743A] tabular-nums"
                >
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-[28px] leading-[1.15] text-[#14181A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.6] text-[#4A524E]">
                  {step.description}
                </p>
                {idx === 0 && (
                  <a
                    href="/formations"
                    onClick={(e) => handleNavClick(e, '/formations')}
                    className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] underline-offset-4 hover:underline focus-ring-light rounded-sm self-start"
                  >
                    <span>Explorer les 22 filières</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BAND 3 — Tuition & Documents comparison in 2 columns (Vert Nuit / Ivoire) */}
      <section aria-labelledby="fees-heading" className="bg-[#F6F3EC] py-20 px-[4.4%] border-b border-[#14181A]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
              Frais & pièces à fournir
            </p>
            <h2
              id="fees-heading"
              className="mt-2 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A]"
            >
              Transparence des coûts selon le cycle.
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#4A524E]">
              Les montants indiqués sont fournis à titre indicatif sur la base des informations publiées par HECM et doivent être confirmés auprès de la scolarité du siège.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Licence card (Vert Nuit) */}
            <article className="bg-[#0B2A1C] text-[#F6F3EC] rounded-sm p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                  Premier cycle · 13 filières officielles
                </p>
                <h3 className="mt-2 font-display text-[34px] leading-[1.1] text-[#F6F3EC]">
                  Licence (BAC+3)
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#F6F3EC]/85">
                  3 ans en présentiel (cours du jour ou du soir) ou à distance via la plateforme officielle e-learning.
                </p>

                <dl className="mt-7 divide-y divide-[#F6F3EC]/14 border-t border-b border-[#F6F3EC]/14 text-[15px]">
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#F6F3EC]/80">Droit d’inscription</dt>
                    <dd className="font-semibold text-[#F6F3EC] tabular-nums">35 000 F CFA</dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#F6F3EC]/80">Scolarité annuelle indicative</dt>
                    <dd className="font-semibold text-[#F6F3EC] tabular-nums text-right">
                      415 000 – 436 000 F CFA
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#F6F3EC]/80">Certification intégrée</dt>
                    <dd className="font-medium text-[#F6F3EC] text-right">Centre de test ICDL</dd>
                  </div>
                </dl>

                <h4 className="mt-7 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#F6F3EC]/80">
                  Pièces du dossier
                </h4>
                <ul className="mt-3.5 space-y-2.5 text-[15px] leading-[1.5] text-[#F6F3EC]/90">
                  {LICENCE_DOCUMENTS.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00A54F] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-6 border-t border-[#F6F3EC]/14 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToForm('licence')}
                  className="btn-hecm bg-[#00743A] hover:bg-[#00552B] text-white font-semibold text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-dark"
                >
                  Choisir Licence
                </button>
                <a
                  href="/formations?cycle=Licence+%28BAC%2B3%29"
                  onClick={(e) => handleNavClick(e, '/formations?cycle=Licence+%28BAC%2B3%29')}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#F6F3EC] hover:text-white underline-offset-4 hover:underline focus-ring-dark"
                >
                  <span>Voir les 13 filières</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Master & Mobilité card (White/Ivoire hairline) */}
            <article className="bg-white border border-[#14181A]/14 rounded-sm p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                  Second cycle · 7 spécialités vérifiées
                </p>
                <h3 className="mt-2 font-display text-[34px] leading-[1.1] text-[#14181A]">
                  Master (BAC+5)
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#4A524E]">
                  2 ans de spécialisation professionnelle en présentiel du soir ou e-learning, encadrés par des docteurs permanents.
                </p>

                <dl className="mt-7 divide-y divide-[#14181A]/10 border-t border-b border-[#14181A]/10 text-[15px]">
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4A524E]">Droit d’inscription</dt>
                    <dd className="font-semibold text-[#14181A] tabular-nums">À confirmer</dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4A524E]">Scolarité & échelonnement</dt>
                    <dd className="font-semibold text-[#14181A] text-right">
                      Selon spécialité choisie
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4A524E]">Formule internationale</dt>
                    <dd className="font-medium text-[#14181A] text-right">
                      Mobilité 1‑2‑1 Chine (Shandong)
                    </dd>
                  </div>
                </dl>

                <h4 className="mt-7 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#4A524E]">
                  Pièces du dossier
                </h4>
                <ul className="mt-3.5 space-y-2.5 text-[15px] leading-[1.5] text-[#14181A]">
                  {MASTER_DOCUMENTS.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00743A] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-6 border-t border-[#14181A]/10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToForm('master')}
                  className="btn-hecm border border-[#00743A] text-[#00743A] hover:bg-[#00552B] hover:border-[#00552B] hover:text-white font-semibold text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
                >
                  Choisir Master
                </button>
                <a
                  href="/formations?cycle=Master+%28BAC%2B5%29"
                  onClick={(e) => handleNavClick(e, '/formations?cycle=Master+%28BAC%2B5%29')}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#00743A] hover:text-[#00552B] underline-offset-4 hover:underline focus-ring-light"
                >
                  <span>Voir les 7 spécialités</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BAND 4 — Integrated Enrolment Form (inspired by Ashoka.jpg) */}
      <section
        id="pre-inscription"
        ref={formRef}
        aria-labelledby="inline-enrol-heading"
        className="bg-white py-20 px-[4.4%]"
      >
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-12 items-stretch">
          {/* Left dark institutional contact panel */}
          <aside className="bg-[#0B2A1C] text-[#F6F3EC] rounded-sm p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                Service scolarité & orientation
              </p>
              <h2
                id="inline-enrol-heading"
                className="mt-3 font-display text-[32px] lg:text-[38px] leading-[1.1] text-[#F6F3EC]"
              >
                <span className="block">Commencez votre</span>
                <span className="block italic">dossier HECM.</span>
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#F6F3EC]/85">
                Déposez une demande de pré-inscription ci-contre pour être rappelé par un conseiller, ou finalisez directement sur le portail officiel d’inscription.
              </p>

              <dl className="mt-8 space-y-4 text-[15px] text-[#F6F3EC]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#00A54F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Adresse</dt>
                    <dd>{content.calendarValue}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#00A54F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Téléphone</dt>
                    <dd className="tabular-nums">
                      <a
                        href={content.contactPhoneHref}
                        className="hover:text-white underline-offset-4 hover:underline focus-ring-dark"
                      >
                        {content.contactPhone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#00A54F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${content.contactEmail}`}
                        className="hover:text-white underline-offset-4 hover:underline focus-ring-dark"
                      >
                        {content.contactEmail}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 pt-6 border-t border-[#F6F3EC]/14 flex flex-col gap-3 text-[14px]">
              <a
                href={content.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between text-[#F6F3EC] hover:text-white underline-offset-4 hover:underline py-1 focus-ring-dark"
              >
                <span>{content.portalLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={content.elearningUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between text-[#F6F3EC]/85 hover:text-white underline-offset-4 hover:underline py-1 focus-ring-dark"
              >
                <span>{content.elearningLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                onClick={onOpenAdviser}
                className="mt-2 w-full border border-[#F6F3EC]/35 text-[#F6F3EC] hover:bg-[#F6F3EC]/10 font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-dark"
              >
                {content.secondaryCta}
              </button>
            </div>
          </aside>

          {/* Right inline enrolment form */}
          <div className="bg-[#F6F3EC] border border-[#14181A]/12 rounded-sm p-8 lg:p-10">
            {submittedRef ? (
              <div className="h-full flex flex-col justify-center bg-white border border-[#00743A]/35 rounded-sm p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-[#00743A] font-semibold text-[18px]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span>{modalLabels.enrolSuccessTitle}</span>
                </div>
                <p className="text-[16px] leading-[1.6] text-[#4A524E]">
                  {modalLabels.enrolSuccessBody}
                </p>
                <p className="text-[15px] font-semibold text-[#14181A] tabular-nums">
                  {modalLabels.referenceLabel} : {submittedRef}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-[28px] leading-tight text-[#14181A]">
                    Pré-inscription en ligne
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#4A524E]">
                    {modalLabels.enrolSubtitle}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="adm-fullname"
                    className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                  >
                    {modalLabels.fullNameLabel}
                  </label>
                  <input
                    ref={nameRef}
                    id="adm-fullname"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, fullName: e.target.value }));
                      if (errors.fullName) setErrors((er) => ({ ...er, fullName: undefined }));
                    }}
                    placeholder={modalLabels.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-[13px] text-[#B5121B] font-medium">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adm-email"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {modalLabels.emailLabel}
                    </label>
                    <input
                      ref={emailRef}
                      id="adm-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                      }}
                      placeholder={modalLabels.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-[13px] text-[#B5121B] font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-phone"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {modalLabels.phoneLabel}
                    </label>
                    <input
                      ref={phoneRef}
                      id="adm-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, phone: e.target.value }));
                        if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
                      }}
                      placeholder={modalLabels.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-[13px] text-[#B5121B] font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adm-cycle"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {modalLabels.cycleLabel}
                    </label>
                    <select
                      ref={cycleRef}
                      id="adm-cycle"
                      name="cycle"
                      value={values.cycle}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, cycle: e.target.value }));
                        if (errors.cycle) setErrors((er) => ({ ...er, cycle: undefined }));
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                    >
                      <option value="licence">Licence (BAC+3)</option>
                      <option value="master">Master (BAC+5)</option>
                      <option value="mobilite">Mobilité 1‑2‑1 Chine / E-learning</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="adm-campus"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {modalLabels.campusLabel}
                    </label>
                    <select
                      id="adm-campus"
                      name="campus"
                      value={values.campus}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, campus: e.target.value }))
                      }
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                    >
                      {campuses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.city})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="adm-message"
                    className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                  >
                    Filière souhaitée ou précision (optionnel)
                  </label>
                  <textarea
                    id="adm-message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                    placeholder="Ex. : Licence FCA en cours du jour, campus Abomey-Calavi…"
                    className="w-full px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-hecm inline-flex items-center justify-center bg-[#0B2A1C] hover:bg-[#00552B] disabled:opacity-65 text-[#F6F3EC] font-semibold text-[16px] px-7 py-3 min-h-[48px] rounded cursor-pointer focus-ring-light"
                  >
                    {isSubmitting
                      ? modalLabels.submitEnrolLoading
                      : modalLabels.submitEnrol}
                  </button>
                  <span className="text-[14px] text-[#4A524E]">
                    Réponse du service scolarité sous délai ouvré.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
