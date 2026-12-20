export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

export interface ValidatedContact {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  ok: boolean;
  isSpam?: boolean;
  errors: {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };
  data?: ValidatedContact;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeHeaderText(value: string, maxLen: number): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

export function validateContactSubmission(payload: ContactPayload): ContactValidationResult {
  const honeypot = typeof payload.website === 'string' ? payload.website.trim() : '';
  if (honeypot.length > 0) {
    return { ok: false, isSpam: true, errors: {} };
  }

  const rawName = typeof payload.name === 'string' ? sanitizeHeaderText(payload.name, 120) : '';
  const rawEmail = typeof payload.email === 'string' ? sanitizeHeaderText(payload.email, 160) : '';
  const rawSubject =
    typeof payload.subject === 'string' ? sanitizeHeaderText(payload.subject, 160) : '';
  const rawMessage = typeof payload.message === 'string' ? payload.message.trim().slice(0, 3000) : '';

  const errors: ContactValidationResult['errors'] = {};

  if (rawName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (rawMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      name: rawName,
      email: rawEmail,
      subject: rawSubject || `Portfolio Inquiry from ${rawName}`,
      message: rawMessage,
    },
  };
}
