import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import {
  buildMailtoHref,
  isPlaceholderEmail,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/validation';
import { SectionHeading } from './SectionHeading';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const { socials, contact } = portfolioConfig;
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'fallback' | 'error'>(
    'idle'
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactEmail = (socials.email ?? '').trim();
  const hasContactEmail = Boolean(contactEmail);
  const emailIsPlaceholder = isPlaceholderEmail(contactEmail);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
    }
  };

  const handleCopyEmail = async () => {
    if (!hasContactEmail) return;
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Direct submission path if free Web3Forms access key is configured
    if (contact.web3FormsAccessKey.trim()) {
      setStatus('submitting');
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: contact.web3FormsAccessKey.trim(),
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });

        const data = (await response.json()) as { success?: boolean };
        if (response.ok && data.success) {
          setStatus('sent');
          setValues(INITIAL_VALUES);
          return;
        }
        setStatus('error');
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    // Zero-backend static fallback using mailto:
    const mailtoHref = buildMailtoHref(contactEmail, values);
    setStatus('fallback');
    if (hasContactEmail && typeof window !== 'undefined') {
      window.location.href = mailtoHref;
    }
  };

  const fallbackMailto = buildMailtoHref(contactEmail, values);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Get In Touch"
          title="Contact & Recruiter Connect"
          description={contact.availabilityNote}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Details Bento Card */}
          <div className="bento-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {contact.responseTimeNote}
              </p>

              <div className="mt-6 space-y-4">
                {hasContactEmail ? (
                  <div className="rounded-xl border border-slate-200 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-navy-800/70">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <Mail className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                        Email
                      </span>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="focus-ring inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-cyan-700 hover:bg-cyan-500/10 dark:text-cyan-300"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href={`mailto:${contactEmail}`}
                      className="mt-1.5 block break-all font-mono text-sm font-medium text-slate-900 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
                    >
                      {contactEmail}
                    </a>

                    {emailIsPlaceholder ? (
                      <p className="mt-2 text-xs text-amber-700 dark:text-amber-300">
                        Placeholder email active — replace <code>socials.email</code> in{' '}
                        <code>src/config/portfolioConfig.ts</code>.
                      </p>
                    ) : null}

                    {socials.secondaryEmail ? (
                      <a
                        href={`mailto:${socials.secondaryEmail}`}
                        className="mt-1.5 block break-all font-mono text-xs text-slate-600 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300"
                      >
                        {socials.secondaryEmail}
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-100/50 p-4 text-xs text-slate-600 dark:border-slate-700 dark:bg-navy-800/40 dark:text-slate-300">
                    Add <code>socials.email</code> in <code>src/config/portfolioConfig.ts</code> to
                    enable direct email display and <code>mailto:</code> fallback.
                  </div>
                )}

                {socials.phone ? (
                  <div className="rounded-xl border border-slate-200 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-navy-800/70">
                    <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <Phone className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" aria-hidden="true" />
                      Phone
                    </span>
                    <a
                      href={`tel:${socials.phone.replace(/\s+/g, '')}`}
                      className="mt-1.5 block font-mono text-sm font-medium text-slate-900 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
                    >
                      {socials.phone}
                    </a>
                  </div>
                ) : null}

                {/* GitHub & LinkedIn */}
                <div className="space-y-2.5">
                  {socials.githubUrl ? (
                    <a
                      href={socials.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-500/40 dark:border-slate-800 dark:bg-navy-800/70 dark:text-slate-100"
                    >
                      <span className="flex items-center gap-2.5">
                        <Github className="h-4 w-4 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                        GitHub Profile
                      </span>
                      <ExternalLink className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </a>
                  ) : null}

                  {socials.linkedinUrl ? (
                    <a
                      href={socials.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-800 transition hover:border-violet-500/40 dark:border-slate-800 dark:bg-navy-800/70 dark:text-slate-100"
                    >
                      <span className="flex items-center gap-2.5">
                        <Linkedin className="h-4 w-4 text-violet-500 dark:text-violet-400" aria-hidden="true" />
                        LinkedIn Profile
                      </span>
                      <ExternalLink className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-3.5 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
              No paid backend required: this form validates all fields client-side and opens a
              pre-filled email draft by default (or submits via Web3Forms if you add a free key).
            </div>
          </div>

          {/* Validated Contact Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="bento-card p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Recruiter or Hiring Manager"
                  className="focus-ring mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-rose-500">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@company.com"
                  className="focus-ring mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-rose-500">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Role inquiry — Software / Full-Stack / AI Engineer"
                className="focus-ring mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
              />
              {errors.subject ? (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-500">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Share role details, interview schedule, or project inquiry..."
                className="focus-ring mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
              />
              {errors.message ? (
                <p id="contact-message-error" className="mt-1.5 text-xs text-rose-500">
                  {errors.message}
                </p>
              ) : null}
            </div>

            {/* Status Feedback */}
            {status === 'sent' ? (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Message sent successfully! Thank you for reaching out.</span>
              </div>
            ) : null}

            {status === 'fallback' ? (
              <div
                role="status"
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs text-cyan-800 dark:text-cyan-200"
              >
                {hasContactEmail ? (
                  <>
                    <span>
                      Validated! Opening your default email client with a pre-filled draft.
                    </span>
                    <a
                      href={fallbackMailto}
                      className="font-semibold underline hover:text-cyan-600 dark:hover:text-cyan-100"
                    >
                      Click here if it did not open
                    </a>
                  </>
                ) : (
                  <span>
                    Message validated! Configure <code>socials.email</code> or{' '}
                    <code>contact.web3FormsAccessKey</code> in{' '}
                    <code>src/config/portfolioConfig.ts</code> to deliver inquiries.
                  </span>
                )}
              </div>
            ) : null}

            {status === 'error' ? (
              <div
                role="alert"
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300"
              >
                <span className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {hasContactEmail
                      ? 'Direct submission failed. You can send directly via email instead:'
                      : 'Direct submission failed. Please try again later.'}
                  </span>
                </span>
                {hasContactEmail ? (
                  <a href={fallbackMailto} className="font-semibold underline">
                    Open Email Fallback
                  </a>
                ) : null}
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>

              {hasContactEmail ? (
                <a
                  href={fallbackMailto}
                  className="focus-ring text-xs font-semibold text-slate-600 underline decoration-slate-400 underline-offset-4 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  Or open email client directly
                </a>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
