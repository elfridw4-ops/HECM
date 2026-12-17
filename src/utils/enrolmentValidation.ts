export interface EnrolmentFormValues {
  fullName: string;
  email: string;
  phone: string;
  cycle: string;
  campus: string;
  message: string;
}

export type FormFieldErrors = Partial<Record<keyof EnrolmentFormValues, string>>;

export function validateEnrolmentForm(
  values: EnrolmentFormValues,
  mode: 'enrol' | 'adviser',
  locale: 'fr' | 'en'
): FormFieldErrors {
  const errors: FormFieldErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedMsg = values.message.trim();

  if (trimmedName.length < 2) {
    errors.fullName =
      locale === 'fr'
        ? 'Indiquez votre nom complet (au moins 2 caractères).'
        : 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email =
      locale === 'fr'
        ? 'Saisissez une adresse e-mail valide (ex. : nom@exemple.bj).'
        : 'Please enter a valid email address (e.g. name@example.bj).';
  }

  const digits = trimmedPhone.replace(/\D/g, '');
  if (digits.length < 8) {
    errors.phone =
      locale === 'fr'
        ? 'Saisissez un numéro joignable d’au moins 8 chiffres.'
        : 'Please enter a reachable phone number with at least 8 digits.';
  }

  if (mode === 'enrol' && !values.cycle.trim()) {
    errors.cycle =
      locale === 'fr'
        ? 'Sélectionnez le cycle souhaité.'
        : 'Please choose your target study cycle.';
  }

  if (mode === 'adviser' && trimmedMsg.length < 8) {
    errors.message =
      locale === 'fr'
        ? 'Précisez votre question en quelques mots (8 caractères minimum).'
        : 'Please briefly describe your question (at least 8 characters).';
  }

  return errors;
}

export function generateReferenceCode(prefix: 'HECM' | 'ADV', seedTime = Date.now()): string {
  const suffix = String(seedTime % 100000).padStart(5, '0');
  return `${prefix}-2026-${suffix}`;
}
