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
import { FORMATIONS_CATALOG } from '../data/formationsCatalog';
import { getCatalogBreakdown } from '../utils/formationsRouter';
import {
  LICENCE_L1_L2_TUITION,
  LICENCE_L3_TUITION,
  MASTER_TUITION,
  OFFICIAL_LICENCE_DOSSIER,
  OFFICIAL_MASTER_DOSSIER,
  REGISTRATION_FEE_TIERS,
  RENTREE_CALENDAR_2026_2027,
  TUITION_TRANCHE_DEADLINES,
} from '../data/tuitionSchedule';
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

const LICENCE_DOCUMENTS = OFFICIAL_LICENCE_DOSSIER;
const MASTER_DOCUMENTS = OFFICIAL_MASTER_DOSSIER;

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  locale,
  content,
  modalLabels,
  campuses,
  onNavigate,
  onOpenAdviser,
  onNotify,
}) => {
  const { licenceCount, masterCount } = getCatalogBreakdown(FORMATIONS_CATALOG);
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
      {/* HÉROS — Répartition éditoriale 50/50 sur fond Ivoire */}
      <header className="pt-[88px] bg-[#F6F3EC] border-b border-[#14181A]/12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Colonne éditoriale gauche */}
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
              <span>Admissions &amp; inscriptions · Année 2026–2027</span>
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
                  Droits d’inscription
                </p>
                <p className="mt-0.5 font-semibold text-[#14181A] tabular-nums">
                  35 000 F CFA (65k / 85k selon filière)
                </p>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[0.07em] text-[#4A524E]">
                  Scolarité L1 &amp; L2 officielle
                </p>
                <p className="mt-0.5 font-semibold text-[#14181A] tabular-nums">
                  365 000 – 440 000 F CFA / an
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

          {/* Colonne photo éditoriale pleine hauteur à droite */}
          <figure className="relative bg-[#0B2A1C] flex flex-col justify-between">
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[540px] w-full overflow-hidden">
              <img
                src="/assets/actualites/recrutement-enseignants-docteurs.jpg"
                alt="Investiture officielle de deux directeurs de site en toges vert et blanc HECM"
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>
            <figcaption className="bg-[#F6F3EC] border-t border-[#14181A]/12 px-[4.4%] lg:px-8 py-3.5 text-[15px] leading-[1.45] text-[#4A524E]">
              Investiture officielle de deux directeurs de site en toges vert et blanc HECM.
            </figcaption>
          </figure>
        </div>
      </header>

      {/* BANDEAU 2 — Frise horizontale numérotée des étapes d’admission */}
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
              Calendrier officiel de rentrée 2026–2027 et règlement échelonné en trois tranches : à l’inscription, 02 décembre et 02 février.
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
                    <span>Explorer les {licenceCount} Licences &amp; {masterCount} Masters</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ol>

          {/* Calendrier officiel des rentrées 2026–2027 issu de la brochure du siège */}
          <div className="mt-14 pt-12 border-t border-[#14181A]/12">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                  Année académique 2026–2027
                </p>
                <h3 className="mt-1 font-display text-[28px] lg:text-[32px] leading-[1.15] text-[#14181A]">
                  Calendrier officiel de rentrée
                </h3>
              </div>
              <p className="text-[14px] text-[#4A524E]">
                Direction Générale HECM · Le travail transforme l’excellence en habitude
              </p>
            </div>

            <dl className="mt-6 bg-[#F6F3EC] border border-[#14181A]/12 rounded-sm divide-y divide-[#14181A]/10">
              {RENTREE_CALENDAR_2026_2027.map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                >
                  <dt
                    className={`md:col-span-4 text-[15px] font-semibold tabular-nums ${
                      item.highlight ? 'text-[#B5121B]' : 'text-[#0B2A1C]'
                    }`}
                  >
                    {item.dateLabel}
                  </dt>
                  <dd className="md:col-span-5 text-[15px] font-medium text-[#14181A]">
                    {item.audience}
                  </dd>
                  <dd className="md:col-span-3 text-[14px] text-[#4A524E] md:text-right">
                    {item.modality}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* BANDEAU 3 — Grille tarifaire officielle et pièces à fournir */}
      <section
        id="scolarite-officielle"
        aria-labelledby="fees-heading"
        className="bg-[#F6F3EC] py-20 px-[4.4%] border-b border-[#14181A]/10"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[760px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
              Barème officiel du siège &amp; pièces à fournir
            </p>
            <h2
              id="fees-heading"
              className="mt-2 font-display text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] tracking-[-0.015em] text-[#14181A]"
            >
              Scolarité détaillée par niveau, régime et tranches.
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#4A524E]">
              Tarifs officiels en F CFA (hors droit d’inscription) réglables en trois tranches :{' '}
              <strong className="font-semibold text-[#14181A]">
                {TUITION_TRANCHE_DEADLINES.join(' · ')}
              </strong>
              .
            </p>
          </div>

          {/* Paliers officiels des frais d’inscription */}
          <div className="mt-8 bg-white border border-[#14181A]/14 rounded-sm p-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
              Droits d’inscription (selon la filière)
            </p>
            <dl className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              {REGISTRATION_FEE_TIERS.map((tier) => (
                <div
                  key={tier.formatted}
                  className="pt-3 border-t border-[#14181A]/12"
                >
                  <dt className="font-display text-[28px] leading-none text-[#14181A] tabular-nums">
                    {tier.formatted}
                  </dt>
                  <dd className="mt-2 text-[14px] leading-[1.5] text-[#4A524E]">
                    {tier.scopeLabel}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Carte Licence (Vert Nuit) */}
            <article className="bg-[#0B2A1C] text-[#F6F3EC] rounded-sm p-7 lg:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                  Premier cycle · 25 Licences (Tertiaires &amp; Industrielles)
                </p>
                <h3 className="mt-2 font-display text-[34px] leading-[1.1] text-[#F6F3EC]">
                  Licences Professionnelles (BAC+3)
                </h3>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#F6F3EC]/82">
                  Accès ouvert à toutes les séries du Baccalauréat : les séries recommandées par filière ne sont pas exclusives (y compris en informatique/SSI ou technique), dès lors que l’étudiant assume les prérequis manquants et la charge de travail supplémentaire.
                </p>

                {/* Tableau L1 et L2 */}
                <h4 className="mt-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                  Licences 1re &amp; 2e années (L1 &amp; L2)
                </h4>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[14px] tabular-nums">
                    <thead>
                      <tr className="border-b border-[#F6F3EC]/20 text-[12px] text-[#F6F3EC]/70">
                        <th className="py-2 pr-3 font-medium">Filière / régime</th>
                        <th className="py-2 px-2 font-medium text-right">Total</th>
                        <th className="py-2 px-2 font-medium text-right">Inscr.</th>
                        <th className="py-2 px-2 font-medium text-right">02 déc.</th>
                        <th className="py-2 pl-2 font-medium text-right">02 fév.</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F6F3EC]/12">
                      {LICENCE_L1_L2_TUITION.map((row) => (
                        <tr key={row.id}>
                          <td className="py-2.5 pr-3">
                            <span className="block font-medium text-[#F6F3EC]">
                              {row.label.replace('Licence 1 & 2 · ', '')}
                            </span>
                            <span className="block text-[12px] text-[#F6F3EC]/70">
                              {row.sublabel}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-right font-semibold text-white whitespace-nowrap">
                            {row.annualFormatted.replace(' F CFA', ' F')}
                          </td>
                          <td className="py-2.5 px-2 text-right text-[#F6F3EC]/85 whitespace-nowrap">
                            {row.tranchesFormatted[0]}
                          </td>
                          <td className="py-2.5 px-2 text-right text-[#F6F3EC]/85 whitespace-nowrap">
                            {row.tranchesFormatted[1]}
                          </td>
                          <td className="py-2.5 pl-2 text-right text-[#F6F3EC]/85 whitespace-nowrap">
                            {row.tranchesFormatted[2]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Tableau L3 */}
                <h4 className="mt-7 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00A54F]">
                  Licences 3e année (L3 · Anciens &amp; Nouveaux étudiants)
                </h4>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[14px] tabular-nums">
                    <thead>
                      <tr className="border-b border-[#F6F3EC]/20 text-[12px] text-[#F6F3EC]/70">
                        <th className="py-2 pr-3 font-medium">Statut &amp; filière</th>
                        <th className="py-2 px-2 font-medium text-right">Total</th>
                        <th className="py-2 px-2 font-medium text-right">Inscr.</th>
                        <th className="py-2 px-2 font-medium text-right">02 déc.</th>
                        <th className="py-2 pl-2 font-medium text-right">02 fév.</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F6F3EC]/12">
                      {LICENCE_L3_TUITION.map((row) => (
                        <tr key={row.id}>
                          <td className="py-2.5 pr-3">
                            <span className="block font-medium text-[#F6F3EC]">
                              {row.sublabel}
                            </span>
                            <span className="block text-[12px] text-[#F6F3EC]/70">
                              {row.label.replace('Licence 3 · ', '')}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-right font-semibold text-white whitespace-nowrap">
                            {row.annualFormatted.replace(' F CFA', ' F')}
                          </td>
                          <td className="py-2.5 px-2 text-right text-[#F6F3EC]/85 whitespace-nowrap">
                            {row.tranchesFormatted[0]}
                          </td>
                          <td className="py-2.5 px-2 text-right text-[#F6F3EC]/85 whitespace-nowrap">
                            {row.tranchesFormatted[1]}
                          </td>
                          <td className="py-2.5 pl-2 text-right text-[#F6F3EC]/85 whitespace-nowrap">
                            {row.tranchesFormatted[2]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h4 className="mt-7 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#F6F3EC]/80">
                  Dossier d’inscription Licence
                </h4>
                <ul className="mt-3.5 space-y-2.5 text-[14px] leading-[1.55] text-[#F6F3EC]/90">
                  {LICENCE_DOCUMENTS.map((doc) => {
                    const isOptional = doc.includes('facultatif');
                    return (
                      <li
                        key={doc}
                        className={`flex items-start gap-2.5 ${isOptional ? 'text-[#F6F3EC]/65' : ''}`}
                      >
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isOptional ? 'bg-[#F6F3EC]/40' : 'bg-[#00A54F]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{doc}</span>
                      </li>
                    );
                  })}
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
                  <span>Voir les 25 Licences</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Carte Master et Mobilité (blanc / ivoire) */}
            <article className="bg-white border border-[#14181A]/14 rounded-sm p-7 lg:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                  Second cycle · 15 spécialités vérifiées
                </p>
                <h3 className="mt-2 font-display text-[34px] leading-[1.1] text-[#14181A]">
                  Masters (BAC+5)
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#4A524E]">
                  2 ans en cours du soir ou e-learning (Analyses Biomédicales également en cours du jour). Droit d’inscription de 35 000 F CFA (65 000 F CFA en Analyses Biomédicales).
                </p>

                <h4 className="mt-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#00743A]">
                  Scolarité Masters 1 &amp; 2 (Anciens &amp; Nouveaux étudiants)
                </h4>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[14px] tabular-nums">
                    <thead>
                      <tr className="border-b border-[#14181A]/16 text-[12px] text-[#4A524E]">
                        <th className="py-2 pr-3 font-medium">Année &amp; statut</th>
                        <th className="py-2 px-2 font-medium text-right">Total</th>
                        <th className="py-2 px-2 font-medium text-right">Inscr.</th>
                        <th className="py-2 px-2 font-medium text-right">02 déc.</th>
                        <th className="py-2 pl-2 font-medium text-right">02 fév.</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#14181A]/10">
                      {MASTER_TUITION.map((row) => (
                        <tr key={row.id}>
                          <td className="py-3 pr-3">
                            <span className="block font-medium text-[#14181A]">
                              {row.label}
                            </span>
                            <span className="block text-[12px] text-[#4A524E]">
                              {row.sublabel}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-right font-semibold text-[#0B2A1C] whitespace-nowrap">
                            {row.annualFormatted.replace(' F CFA', ' F')}
                          </td>
                          <td className="py-3 px-2 text-right text-[#4A524E] whitespace-nowrap">
                            {row.tranchesFormatted[0]}
                          </td>
                          <td className="py-3 px-2 text-right text-[#4A524E] whitespace-nowrap">
                            {row.tranchesFormatted[1]}
                          </td>
                          <td className="py-3 pl-2 text-right text-[#4A524E] whitespace-nowrap">
                            {row.tranchesFormatted[2]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <dl className="mt-6 divide-y divide-[#14181A]/10 border-t border-b border-[#14181A]/10 text-[14px]">
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4A524E]">Certification numérique</dt>
                    <dd className="font-medium text-[#14181A] text-right">
                      Centre de test ICDL accrédité (depuis fév. 2020)
                    </dd>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-[#4A524E]">Suivi numérique étudiant</dt>
                    <dd className="font-medium text-[#14181A] text-right">
                      Application AfricaWebStudent &amp; GestStudent
                    </dd>
                  </div>
                </dl>

                <h4 className="mt-7 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#4A524E]">
                  Pièces du dossier Master
                </h4>
                <ul className="mt-3.5 space-y-2.5 text-[14px] leading-[1.55] text-[#14181A]">
                  {MASTER_DOCUMENTS.map((doc) => {
                    const isOptional = doc.includes('facultatif');
                    return (
                      <li
                        key={doc}
                        className={`flex items-start gap-2.5 ${isOptional ? 'text-[#4A524E]' : ''}`}
                      >
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isOptional ? 'bg-[#14181A]/35' : 'bg-[#00743A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{doc}</span>
                      </li>
                    );
                  })}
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
                  <span>Voir les 15 spécialités</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BANDEAU 4 — Formulaire de pré-inscription intégré */}
      <section
        id="pre-inscription"
        ref={formRef}
        aria-labelledby="inline-enrol-heading"
        className="bg-white py-20 px-[4.4%]"
      >
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-12 items-stretch">
          {/* Panneau de contact institutionnel sombre à gauche */}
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

          {/* Formulaire de pré-inscription en ligne à droite */}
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
