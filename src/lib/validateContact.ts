/**
 * Shared contact-form validation — the SINGLE source of truth used by both the
 * client form (`ContactForm`) and the server API route (`/api/contact`).
 * Keeping the rules here means client and server can never drift apart.
 */

export type ContactField = "name" | "email" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactInput = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

export type CleanContact = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;

export type ValidationResult = {
  valid: boolean;
  errors: ContactErrors;
  /** Trimmed, ready-to-use values (handy for the server to send the email). */
  data: CleanContact;
};

export function validateContact(input: ContactInput): ValidationResult {
  const data: CleanContact = {
    name: (input.name ?? "").trim(),
    email: (input.email ?? "").trim(),
    subject: (input.subject ?? "").trim(),
    message: (input.message ?? "").trim(),
  };

  const errors: ContactErrors = {};
  if (!data.name) errors.name = "Please tell us your name.";

  if (!data.email) errors.email = "An email is required.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "That email looks invalid.";

  if (data.message.length < MESSAGE_MIN) {
    errors.message = `Please write at least ${MESSAGE_MIN} characters.`;
  } else if (data.message.length > MESSAGE_MAX) {
    errors.message = "Message is too long.";
  }

  return { valid: Object.keys(errors).length === 0, errors, data };
}
