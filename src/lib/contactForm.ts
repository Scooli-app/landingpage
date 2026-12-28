export type ContactField = "name" | "email" | "message";

export type ContactErrors = Partial<Record<ContactField, string>>;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Keep in sync with LinkDetector in the chalkboard repo, which enforces the same rule on /contact.
// Bare domains only count when followed by a path, so emails and "ajuda.Obrigado" stay valid.
const LINK_REGEX =
  /https?:\/\/|\bwww\.|(?<![@\w.-])(?:[a-z0-9-]+\.)+(?:com|net|org|info|biz|app|io|co|me|ly|gl|gle|google|ru|cn|xyz|top|site|online|shop|store|click|link|live|club|pro|vip|dev|pt|br|eu|uk|de|es|fr)\/\S/i;

/** True when any of the given form values contains a link (the contact forms reject them as spam). */
export function containsLink(...values: string[]): boolean {
  return values.some((value) => LINK_REGEX.test(value));
}

export type ContactFormErrorMessages = {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
};

/**
 * Messages come from the `contactForm` namespace (see `messages/*.json`) and
 * are passed in by the caller — this module has no React/next-intl context of
 * its own, and is shared by both the /contacto page and the ContactModal.
 */
export function validateContactForm(
  values: {
    name: string;
    email: string;
    message: string;
  },
  messages: ContactFormErrorMessages,
): ContactErrors {
  const errors: ContactErrors = {};

  if (!values.name.trim()) {
    errors.name = messages.nameRequired;
  }

  if (!values.email.trim()) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = messages.emailInvalid;
  }

  if (!values.message.trim()) {
    errors.message = messages.messageRequired;
  }

  return errors;
}

export function getFirstContactErrorField(errors: ContactErrors): ContactField | null {
  const fields: ContactField[] = ["name", "email", "message"];

  return fields.find((field) => Boolean(errors[field])) ?? null;
}
