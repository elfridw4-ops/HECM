import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  CampusItem,
  Locale,
  NewsArticleData,
  ProgrammeCardData,
  SiteContent,
  VoiceVideoData,
} from '../i18n/content';
import {
  EnrolmentFormValues,
  FormFieldErrors,
  generateReferenceCode,
  validateEnrolmentForm,
} from '../utils/enrolmentValidation';

export type ActiveModal =
  | { type: 'enrol'; defaultCycle?: string }
  | { type: 'adviser' }
  | { type: 'programme'; programme: ProgrammeCardData }
  | { type: 'article'; article: NewsArticleData }
  | { type: 'video'; video: VoiceVideoData }
  | { type: 'legal'; kind: 'privacy' | 'legal' }
  | null;

interface ModalsProps {
  modal: ActiveModal;
  locale: Locale;
  content: SiteContent;
  campuses: CampusItem[];
  onClose: () => void;
  onSwitchToEnrol: (defaultCycle?: string) => void;
  onNotify: (message: string) => void;
}

export const Modals: React.FC<ModalsProps> = ({
  modal,
  locale,
  content,
  campuses,
  onClose,
  onSwitchToEnrol,
  onNotify,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const cycleRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [values, setValues] = useState<EnrolmentFormValues>({
    fullName: '',
    email: '',
    phone: '',
    cycle: 'licence',
    campus: campuses[1]?.id ?? 'cadjehoun',
    message: '',
  });
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Reset form state when modal opens/changes
  useEffect(() => {
    if (!modal) return;
    setErrors({});
    setIsSubmitting(false);
    setSubmittedRef(null);
    if (modal.type === 'enrol' && modal.defaultCycle) {
      setValues((v) => ({ ...v, cycle: modal.defaultCycle ?? 'licence' }));
    }

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  const isFormModal = modal.type === 'enrol' || modal.type === 'adviser';

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!isFormModal || isSubmitting) return;

    const mode = modal.type === 'enrol' ? 'enrol' : 'adviser';
    const nextErrors = validateEnrolmentForm(values, mode, locale);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.cycle) cycleRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    // Guarantee >= 350ms visible loading state to avoid flicker
    await new Promise((r) => window.setTimeout(r, 380));
    const refCode = generateReferenceCode(mode === 'enrol' ? 'HECM' : 'ADV');
    setIsSubmitting(false);
    setSubmittedRef(refCode);
    onNotify(
      mode === 'enrol'
        ? `${content.modals.enrolSuccessTitle} (${refCode})`
        : `${content.modals.adviserSuccessTitle} (${refCode})`
    );
  };

  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hecm-modal-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#14181A]/60"
        aria-hidden="true"
      />

      {/* Dialog surface */}
      <div className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#F6F3EC] text-[#14181A] border border-[#14181A]/15 rounded-sm shadow-2xl p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#14181A]/12">
          <div>
            <h2
              id="hecm-modal-title"
              className="font-display text-[28px] sm:text-[32px] leading-[1.15] text-[#14181A]"
            >
              {modal.type === 'enrol' && content.modals.enrolTitle}
              {modal.type === 'adviser' && content.modals.adviserTitle}
              {modal.type === 'programme' && modal.programme.title}
              {modal.type === 'article' && modal.article.title}
              {modal.type === 'video' && modal.video.title}
              {modal.type === 'legal' &&
                (modal.kind === 'privacy'
                  ? content.modals.privacyTitle
                  : content.modals.legalTitle)}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={content.modals.close}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 -mt-2 rounded text-[#14181A] hover:bg-white cursor-pointer focus-ring-light"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Enrolment or Adviser Form */}
        {isFormModal && (
          <div className="mt-5">
            {submittedRef ? (
              <div className="bg-white border border-[#00743A]/30 rounded-sm p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#00743A] font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    {modal.type === 'enrol'
                      ? content.modals.enrolSuccessTitle
                      : content.modals.adviserSuccessTitle}
                  </span>
                </div>
                <p className="text-[16px] leading-[1.55] text-[#4A524E]">
                  {modal.type === 'enrol'
                    ? content.modals.enrolSuccessBody
                    : content.modals.adviserSuccessBody}
                </p>
                <p className="text-[14px] font-medium text-[#14181A] tabular-nums">
                  {content.modals.referenceLabel} : {submittedRef}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
                  >
                    {content.modals.close}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                {...({
                  toolname: modal.type === 'enrol' ? 'hecm_pre_enrolment' : 'hecm_adviser_inquiry',
                  tooldescription:
                    modal.type === 'enrol'
                      ? content.modals.enrolSubtitle
                      : content.modals.adviserSubtitle,
                } as Record<string, string>)}
                className="space-y-4"
              >
                <p className="text-[15px] leading-[1.55] text-[#4A524E]">
                  {modal.type === 'enrol'
                    ? content.modals.enrolSubtitle
                    : content.modals.adviserSubtitle}
                </p>

                <div>
                  <label
                    htmlFor="hecm-fullname"
                    className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                  >
                    {content.modals.fullNameLabel}
                  </label>
                  <input
                    ref={nameRef}
                    id="hecm-fullname"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, fullName: e.target.value }));
                      if (errors.fullName) setErrors((er) => ({ ...er, fullName: undefined }));
                    }}
                    placeholder={content.modals.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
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
                      htmlFor="hecm-email"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {content.modals.emailLabel}
                    </label>
                    <input
                      ref={emailRef}
                      id="hecm-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                      }}
                      placeholder={content.modals.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-[13px] text-[#B5121B] font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hecm-phone"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {content.modals.phoneLabel}
                    </label>
                    <input
                      ref={phoneRef}
                      id="hecm-phone"
                      name="tel"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      spellCheck={false}
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, phone: e.target.value }));
                        if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
                      }}
                      placeholder={content.modals.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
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
                      htmlFor="hecm-cycle"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {content.modals.cycleLabel}
                    </label>
                    <select
                      ref={cycleRef}
                      id="hecm-cycle"
                      name="cycle"
                      value={values.cycle}
                      onChange={(e) => setValues((v) => ({ ...v, cycle: e.target.value }))}
                      className="w-full min-h-[44px] px-3 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                    >
                      <option value="licence">
                        {locale === 'fr' ? 'Licence (3 ans)' : 'Bachelor’s (3 years)'}
                      </option>
                      <option value="master">
                        {locale === 'fr' ? 'Master (2 ans)' : 'Master’s (2 years)'}
                      </option>
                      <option value="toutes">
                        {locale === 'fr' ? 'À définir avec un conseiller' : 'To be confirmed with adviser'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hecm-campus"
                      className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                    >
                      {content.modals.campusLabel}
                    </label>
                    <select
                      id="hecm-campus"
                      name="campus"
                      value={values.campus}
                      onChange={(e) => setValues((v) => ({ ...v, campus: e.target.value }))}
                      className="w-full min-h-[44px] px-3 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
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
                    htmlFor="hecm-message"
                    className="block text-[14px] font-medium text-[#14181A] mb-1.5"
                  >
                    {content.modals.messageLabel}
                  </label>
                  <textarea
                    ref={messageRef}
                    id="hecm-message"
                    name="message"
                    rows={2}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                    }}
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                        e.preventDefault();
                        handleSubmit();
                      }
                    }}
                    placeholder={content.modals.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 text-[16px] bg-white text-[#14181A] border border-[#14181A]/25 rounded-sm focus-ring-light"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-[13px] text-[#B5121B] font-medium">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 min-h-[44px] text-[15px] font-medium text-[#4A524E] hover:text-[#14181A] rounded cursor-pointer focus-ring-light"
                  >
                    {content.modals.close}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-hecm inline-flex items-center justify-center gap-2 bg-[#B5121B] hover:bg-[#960E16] disabled:opacity-75 text-white font-semibold text-[15px] px-6 py-3 min-h-[48px] rounded cursor-pointer focus-ring-light"
                  >
                    {isSubmitting && (
                      <span
                        aria-hidden="true"
                        className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
                      />
                    )}
                    <span>
                      {isSubmitting
                        ? modal.type === 'enrol'
                          ? content.modals.submitEnrolLoading
                          : content.modals.submitAdviserLoading
                        : modal.type === 'enrol'
                        ? content.modals.submitEnrol
                        : content.modals.submitAdviser}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Programme Detail Modal */}
        {modal.type === 'programme' && (
          <div className="mt-5 space-y-5">
            <p className="text-[17px] leading-[1.6] text-[#4A524E]">
              {modal.programme.tagline}
            </p>

            <dl className="bg-white border border-[#14181A]/12 rounded-sm p-4 space-y-2 text-[15px]">
              <div className="flex justify-between gap-4">
                <dt className="font-medium text-[#14181A]">{modal.programme.durationLabel}</dt>
                <dd className="text-[#4A524E] text-right">{modal.programme.durationValue}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-medium text-[#14181A]">{modal.programme.fieldsLabel}</dt>
                <dd className="text-[#4A524E] text-right">{modal.programme.fieldsValue}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-medium text-[#14181A]">{modal.programme.feesLabel}</dt>
                <dd className="text-[#4A524E] text-right">{modal.programme.feesValue}</dd>
              </div>
            </dl>

            <div>
              <h3 className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#00743A]">
                {content.modals.programmeModalModules}
              </h3>
              <ul className="mt-2.5 space-y-2 text-[15px] text-[#14181A] list-disc pl-5">
                {modal.programme.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#00743A]">
                {content.modals.programmeModalOutcomes}
              </h3>
              <ul className="mt-2.5 space-y-2 text-[15px] text-[#14181A] list-disc pl-5">
                {modal.programme.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSwitchToEnrol(modal.programme.id)}
                className="btn-hecm bg-[#B5121B] hover:bg-[#960E16] text-white font-semibold text-[15px] px-6 py-3 min-h-[44px] rounded cursor-pointer focus-ring-light"
              >
                {content.admissions.primaryCta}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 min-h-[44px] text-[15px] font-medium text-[#4A524E] hover:text-[#14181A] rounded cursor-pointer focus-ring-light"
              >
                {content.modals.close}
              </button>
            </div>
          </div>
        )}

        {/* News Article Reader */}
        {modal.type === 'article' && (
          <div className="mt-5 space-y-4">
            <div className="aspect-[3/2] w-full overflow-hidden rounded-sm bg-[#0B2A1C]">
              <img
                src={modal.article.imageSrc}
                alt={modal.article.altText}
                width={1200}
                height={800}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#4A524E]">
              <span>{modal.article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{modal.article.category}</span>
            </div>
            {modal.article.fullText.map((para, i) => (
              <p key={i} className="text-[16px] leading-[1.65] text-[#14181A]">
                {para}
              </p>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
              >
                {content.modals.close}
              </button>
            </div>
          </div>
        )}

        {/* Privacy-first Video Preview Modal */}
        {modal.type === 'video' && (
          <div className="mt-5 space-y-4">
            <div
              className={`aspect-video w-full bg-[#0B2A1C] text-[#F6F3EC] rounded-sm overflow-hidden flex flex-col justify-between border border-[#14181A]/15 ${
                modal.video.youtubeId ? '' : 'p-6'
              }`}
            >
              {modal.video.youtubeId ? (
                <iframe
                  title={modal.video.title}
                  src={`https://www.youtube-nocookie.com/embed/${modal.video.youtubeId}?autoplay=1&rel=0`}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <>
                  <div className="flex items-center justify-between text-[13px] text-[#F6F3EC]/70">
                    <span>youtube-nocookie.com</span>
                    <span className="tabular-nums">{modal.video.duration}</span>
                  </div>
                  <div>
                    <p className="font-display text-[26px] leading-tight">
                      {modal.video.title}
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.55] text-[#F6F3EC]/85">
                      {content.modals.youtubeNotice}
                    </p>
                  </div>
                </>
              )}
            </div>
            <p className="text-[15px] text-[#4A524E]">{modal.video.subtitle}</p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onClose}
                className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
              >
                {content.modals.openChannelLabel}
              </button>
            </div>
          </div>
        )}

        {/* Legal / Privacy Draft Modal */}
        {modal.type === 'legal' && (
          <div className="mt-5 space-y-4">
            {(modal.kind === 'privacy'
              ? content.modals.privacyBody
              : content.modals.legalBody
            ).map((para, i) => (
              <p key={i} className="text-[16px] leading-[1.65] text-[#14181A]">
                {para}
              </p>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-hecm bg-[#0B2A1C] text-[#F6F3EC] font-medium text-[15px] px-5 py-2.5 min-h-[44px] rounded cursor-pointer focus-ring-light"
              >
                {content.modals.close}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
