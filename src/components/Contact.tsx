import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, ArrowUpRight, CheckCircle2, Code2, Github, Linkedin, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';
import {
  sanitizeContactPayload,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormInput,
} from '../utils/contactValidation';

const EMAILJS_SERVICE_ID = 'service_a7g07sc';
const EMAILJS_TEMPLATE_ID = 'template_axdhcaf';
const EMAILJS_PUBLIC_KEY = 'VexsZMYCkDl8deXc1';

const initialValues: ContactFormInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<ContactFormInput>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const handleFieldChange = (field: keyof ContactFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = sanitizeContactPayload(form);
    const validation = validateContactForm(cleaned);

    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending your message.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedback('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: cleaned.name,
          from_email: cleaned.email,
          subject: cleaned.subject,
          message: cleaned.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      setStatus('success');
      setFeedback('Thank you for reaching out. Your message has been received.');
      setForm(initialValues);
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to send your message right now. Please try again or reach out directly via email.',
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#0B1426] text-[#F8F5E9] py-24 sm:py-32"
    >
      {/* Seamless sweeping artwork fading softly from left into deep navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-3/4 artwork-bg opacity-[0.15] mix-blend-screen [mask-image:linear-gradient(to_right,black_10%,transparent_95%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[28px] border border-[#243653] bg-[#14213D]/88 backdrop-blur-lg shadow-editorial-lg lg:grid-cols-12">
          {/* Contact info panel */}
          <div className="flex flex-col justify-between p-8 sm:p-11 lg:col-span-5 lg:border-r lg:border-[#243653]">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#94A3B8]">
                08 · Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display mt-3 text-[clamp(2.15rem,3.6vw,3.15rem)] leading-[1.04] tracking-[-0.03em] text-[#FFFFFF] text-balance"
              >
                <span className="font-bold">Have an Idea?</span>
                <br />
                <span className="font-normal text-[#F8F5E9]/88">Let&apos;s Connect.</span>
              </h2>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#CBD5E1]">
                I&apos;m always interested in connecting with developers, recruiters and people working on exciting ideas.
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#CBD5E1]">
                Whether it&apos;s an internship opportunity, collaboration or an interesting project, feel free to reach out.
              </p>
            </div>

            <div className="mt-10">
              <ul className="space-y-4 border-t border-[#243653] pt-7 text-sm">
                <li>
                  <a
                    href={profileData.socials.email}
                    className="flex items-center gap-3.5 text-[#F8F5E9] hover:text-[#FFFFFF]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    <span className="truncate">{profileData.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3.5 text-[#F8F5E9] hover:text-[#FFFFFF] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    <span>{profileData.phone}</span>
                  </a>
                </li>
                <li className="flex items-center gap-3.5 text-[#CBD5E1]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                  <span>{profileData.location}</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F8F5E9]/20 bg-[#0B1426]/65 px-5 py-2 text-xs font-medium text-[#F8F5E9] hover:border-[#F8F5E9]/55 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F8F5E9]/20 bg-[#0B1426]/65 px-5 py-2 text-xs font-medium text-[#F8F5E9] hover:border-[#F8F5E9]/55 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
                <a
                  href={profileData.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F8F5E9]/20 bg-[#0B1426]/65 px-5 py-2 text-xs font-medium text-[#F8F5E9] hover:border-[#F8F5E9]/55 transition-colors"
                >
                  <Code2 className="h-4 w-4" />
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
                <a
                  href={profileData.socials.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F8F5E9]/20 bg-[#0B1426]/65 px-5 py-2 text-xs font-medium text-[#F8F5E9] hover:border-[#F8F5E9]/55 transition-colors"
                >
                  <Terminal className="h-4 w-4" />
                  <span>HackerRank</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>
          </div>

          {/* Warm ivory contrast form panel inside the navy spread */}
          <div className="relative overflow-hidden ivory-grain bg-[#F8F5E9] text-[#0B1426] p-8 sm:p-11 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#243653]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={`mt-2 w-full rounded-xl border bg-[#FFFFFF] px-4 py-3 text-sm text-[#0B1426] placeholder:text-[#64748B] focus:outline-none ${
                      errors.name
                        ? 'border-rose-600 focus:border-rose-700'
                        : 'border-[#E5E1D5] focus:border-[#14213D]'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#243653]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`mt-2 w-full rounded-xl border bg-[#FFFFFF] px-4 py-3 text-sm text-[#0B1426] placeholder:text-[#64748B] focus:outline-none ${
                      errors.email
                        ? 'border-rose-600 focus:border-rose-700'
                        : 'border-[#E5E1D5] focus:border-[#14213D]'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#243653]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Internship opportunity, collaboration, or question"
                  className={`mt-2 w-full rounded-xl border bg-[#FFFFFF] px-4 py-3 text-sm text-[#0B1426] placeholder:text-[#64748B] focus:outline-none ${
                    errors.subject
                      ? 'border-rose-600 focus:border-rose-700'
                      : 'border-[#E5E1D5] focus:border-[#14213D]'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-rose-700">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#243653]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share a brief note about the role, project or idea..."
                  className={`mt-2 w-full resize-y rounded-xl border bg-[#FFFFFF] px-4 py-3 text-sm text-[#0B1426] placeholder:text-[#64748B] focus:outline-none ${
                    errors.message
                      ? 'border-rose-600 focus:border-rose-700'
                      : 'border-[#E5E1D5] focus:border-[#14213D]'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-700">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'error' && feedback && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'success' && feedback && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0B1426] px-8 py-3 text-sm font-semibold text-[#F8F5E9] hover:bg-[#243653] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                <p className="text-xs font-medium text-[#64748B]">
                  Direct messages receive a prompt response via email.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
