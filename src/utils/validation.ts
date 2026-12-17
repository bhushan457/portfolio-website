export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject (at least 3 characters).';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export function isPlaceholderEmail(email?: string): boolean {
  const normalized = (email ?? '').trim().toLowerCase();
  return (
    !normalized ||
    normalized.includes('example.com') ||
    normalized.includes('your.email') ||
    normalized.includes('your-email')
  );
}

export function buildMailtoHref(
  recipientEmail: string | undefined,
  values: ContactFormValues
): string {
  const cleanRecipient = (recipientEmail ?? '').trim();
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Hi Bhushan,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n(${values.email.trim()})`
  );
  return `mailto:${cleanRecipient}?subject=${subject}&body=${body}`;
}
