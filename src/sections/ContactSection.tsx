import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { profile } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.honeypot) return;
    if (!validate()) return;

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(profile.contactForm.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Submission could not be completed.');
      }

      setStatus('success');
      setFeedback(
        'Message sent successfully! Thank you for reaching out — I will respond to your email shortly.'
      );
      setForm({ name: '', email: '', subject: '', message: '', honeypot: '' });
      setErrors({});
    } catch (err) {
      setStatus('error');
      const detail = err instanceof Error ? err.message : 'Network error occurred.';
      setFeedback(
        `Could not submit via form service (${detail}). Please email me directly at ${profile.email}.`
      );
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Build Something"
            highlight="Data-Driven"
            subtitle="Open to Data Analyst, Python Developer, and AI/ML Engineering roles, internships, and technical collaborations."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <Reveal className="min-w-0 space-y-4 lg:col-span-5">
            <TiltCard intensity={4} className="p-6">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Direct Contact
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Prefer direct outreach? Use email, phone, or connect via social profiles.
              </p>

              <div className="mt-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-500/15 bg-slate-500/5 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500 dark:text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-slate-500 uppercase dark:text-slate-400">
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-sm font-medium text-slate-900 hover:text-cyan-500 dark:text-white dark:hover:text-cyan-300"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-500/20 text-slate-600 transition hover:border-cyan-400/50 hover:text-cyan-400 dark:text-slate-300"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-500/15 bg-slate-500/5 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500 dark:text-blue-300">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 uppercase dark:text-slate-400">
                      Phone
                    </div>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-slate-900 hover:text-cyan-500 dark:text-white dark:hover:text-cyan-300"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-500/15 bg-slate-500/5 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-violet-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 uppercase dark:text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">
                      {profile.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.social.github.configured && profile.social.github.url ? (
                  <a
                    href={profile.social.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-500/20 bg-slate-500/5 px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:text-slate-200"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-500/25 px-3 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                    <Github className="h-4 w-4" />
                    <span>GitHub (Configurable)</span>
                  </div>
                )}

                {profile.social.linkedin.configured && profile.social.linkedin.url ? (
                  <a
                    href={profile.social.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-500/20 bg-slate-500/5 px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:text-slate-200"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-500/25 px-3 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn (Configurable)</span>
                  </div>
                )}
              </div>
            </TiltCard>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Spam honeypot */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={(e) => setForm((f) => ({ ...f, honeypot: e.target.value }))}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full rounded-xl border border-slate-500/25 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-cyan-400 focus:outline-none dark:bg-slate-950/60 dark:text-white dark:placeholder-slate-500"
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full rounded-xl border border-slate-500/25 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-cyan-400 focus:outline-none dark:bg-slate-950/60 dark:text-white dark:placeholder-slate-500"
                    />
                    {errors.email ? (
                      <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Data Analyst Opportunity / Project Collaboration"
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    className="w-full rounded-xl border border-slate-500/25 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-cyan-400 focus:outline-none dark:bg-slate-950/60 dark:text-white dark:placeholder-slate-500"
                  />
                  {errors.subject ? (
                    <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about the role, dataset challenge, or project you'd like to discuss..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full resize-y rounded-xl border border-slate-500/25 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-cyan-400 focus:outline-none dark:bg-slate-950/60 dark:text-white dark:placeholder-slate-500"
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                  ) : null}
                </div>

                {status === 'success' ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                ) : null}

                {status === 'error' ? (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-700 dark:text-rose-300"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(form.message)}`}
                      className="self-start font-mono text-xs underline hover:text-cyan-400"
                    >
                      Open in default email client &rarr;
                    </a>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
