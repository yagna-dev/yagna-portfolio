export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeContactPayload(input: ContactFormInput): ContactFormInput {
  return {
    name: input.name.trim().replace(/\s+/g, ' '),
    email: input.email.trim(),
    subject: input.subject.trim().replace(/\s+/g, ' '),
    message: input.message.trim(),
  };
}

export function validateContactForm(raw: ContactFormInput): ContactValidationResult {
  const data = sanitizeContactPayload(raw);
  const errors: ContactFormErrors = {};

  if (!data.name) {
    errors.name = 'Please enter your name.';
  } else if (data.name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (data.name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!data.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (data.email.length > 160) {
    errors.email = 'Email address is too long.';
  }

  if (!data.subject) {
    errors.subject = 'Please add a subject line.';
  } else if (data.subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (data.subject.length > 140) {
    errors.subject = 'Subject must be 140 characters or fewer.';
  }

  if (!data.message) {
    errors.message = 'Please write a brief message.';
  } else if (data.message.length < 15) {
    errors.message = 'Message must be at least 15 characters.';
  } else if (data.message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
