import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'success'; message: string }
  | { state: 'unconfigured'; message: string }
  | { state: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const prefersReducedMotion = useReducedMotion();

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
    const emailJsService = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const emailJsTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

    // Honest check: do not pretend a message was sent if no service is configured
    if (!formspreeEndpoint && !(emailJsService && emailJsTemplate && emailJsPublicKey)) {
      setStatus({
        state: 'unconfigured',
        message: `No email service endpoint is configured yet (VITE_FORMSPREE_ENDPOINT or VITE_EMAILJS_*). Your message was not sent automatically—please reach out directly at ${PERSONAL_INFO.email}.`,
      });
      return;
    }

    setStatus({ state: 'loading' });

    try {
      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error('Failed to deliver message via Formspree.');
        }
      } else if (emailJsService && emailJsTemplate && emailJsPublicKey) {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailJsService,
            template_id: emailJsTemplate,
            user_id: emailJsPublicKey,
            template_params: {
              from_name: values.name,
              from_email: values.email,
              subject: values.subject,
              message: values.message,
              to_email: PERSONAL_INFO.email,
            },
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to deliver message via EmailJS.');
        }
      }

      setStatus({
        state: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus({
        state: 'error',
        message: `Unable to send your message right now. Please try again or email ${PERSONAL_INFO.email} directly.`,
      });
    }
  };

  return (
    <section id="contact" className="relative border-t border-[#C9A27E]/12 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Contact"
          title="Have an Idea? Let's Connect."
          description="Open to cybersecurity discussions, student collaborations, learning opportunities, and mentorship."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="coffee-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#F1E6D8]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B5A394]">
                Feel free to reach out via email or connect through social profiles.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-start gap-4 rounded-2xl border border-[#C9A27E]/15 bg-[#170F0B]/80 p-4 transition-colors hover:border-[#A66B42]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B2419]/70 text-[#C9A27E]">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#A66B42] uppercase">Email</p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#F1E6D8]">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-[#C9A27E]/15 bg-[#170F0B]/80 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B2419]/70 text-[#C9A27E]">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#A66B42] uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F1E6D8]">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-7 border-t border-[#C9A27E]/15 pt-6">
                <p className="font-mono text-xs tracking-wider text-[#C9A27E] uppercase">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.name === 'GitHub' ? GitHubIcon : LinkedInIcon;
                    return (
                      <a
                        key={social.name}
                        href={social.isPlaceholder ? '#contact' : social.url}
                        target={social.isPlaceholder ? undefined : '_blank'}
                        rel={social.isPlaceholder ? undefined : 'noopener noreferrer'}
                        title={social.isPlaceholder ? social.placeholderNote : social.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#C9A27E]/20 bg-[#170F0B]/90 px-4 py-2.5 text-xs font-medium text-[#F1E6D8] transition-colors hover:border-[#A66B42] hover:bg-[#3B2419]/50"
                      >
                        <Icon className="h-4 w-4 text-[#C9A27E]" />
                        <span>{social.name}</span>
                        {social.isPlaceholder && (
                          <span className="font-mono text-[10px] text-[#B5A394]">
                            (Placeholder)
                          </span>
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="coffee-card rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-mono tracking-wider text-[#C9A27E] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-[#C9A27E]/20 bg-[#170F0B]/90 px-4 py-3 text-sm text-[#F1E6D8] placeholder-[#B5A394]/50 transition-colors focus:border-[#A66B42] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-[#C9A27E]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-mono tracking-wider text-[#C9A27E] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-[#C9A27E]/20 bg-[#170F0B]/90 px-4 py-3 text-sm text-[#F1E6D8] placeholder-[#B5A394]/50 transition-colors focus:border-[#A66B42] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-[#C9A27E]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-mono tracking-wider text-[#C9A27E] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => setValues({ ...values, subject: e.target.value })}
                  placeholder="Collaboration, learning, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full rounded-xl border border-[#C9A27E]/20 bg-[#170F0B]/90 px-4 py-3 text-sm text-[#F1E6D8] placeholder-[#B5A394]/50 transition-colors focus:border-[#A66B42] focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-[#C9A27E]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-mono tracking-wider text-[#C9A27E] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-[#C9A27E]/20 bg-[#170F0B]/90 px-4 py-3 text-sm text-[#F1E6D8] placeholder-[#B5A394]/50 transition-colors focus:border-[#A66B42] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-[#C9A27E]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status.state !== 'idle' && status.state !== 'loading' && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                    status.state === 'success'
                      ? 'border-[#C9A27E]/40 bg-[#3B2419]/50 text-[#F1E6D8]'
                      : 'border-[#A66B42]/45 bg-[#21150F] text-[#F1E6D8]'
                  }`}
                >
                  {status.state === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A27E]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A66B42]" />
                  )}
                  <div className="space-y-2">
                    <p>{status.message}</p>
                    {status.state === 'unconfigured' && (
                      <a
                        href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                          values.subject
                        )}&body=${encodeURIComponent(
                          `From: ${values.name} (${values.email})\n\n${values.message}`
                        )}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#C9A27E] underline underline-offset-4 hover:text-[#F1E6D8]"
                      >
                        Open in default email client
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-[#B5A394]">
                  Ready for Formspree or EmailJS via environment variables.
                </p>
                <button
                  type="submit"
                  disabled={status.state === 'loading'}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#A66B42] to-[#8C5632] px-6 py-3.5 text-sm font-semibold text-[#F1E6D8] shadow-[0_12px_30px_-10px_rgba(166,107,66,0.5)] transition-all hover:translate-y-[-1px] hover:from-[#B7774B] hover:to-[#A66B42] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status.state === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
