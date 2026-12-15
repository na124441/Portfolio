'use client';

import React, { useId, useState } from 'react';
import { PORTFOLIO_METADATA } from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';

interface ContactSectionProps {
  isStandalonePage?: boolean;
}

type SubmissionState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'delivered'; transport: string }
  | { kind: 'unconfigured'; reasonText: string; fallbackEmail: string }
  | { kind: 'error'; errorText: string };

export const ContactSection: React.FC<ContactSectionProps> = ({
  isStandalonePage = false,
}) => {
  const formId = useId();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submission, setSubmission] = useState<SubmissionState>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const buildMailtoHref = () => {
    const subjectLine = encodeURIComponent(
      formData.subject.trim()
        ? `${formData.subject.trim()} — from ${formData.name.trim() || 'Website Visitor'}`
        : `Engineering Inquiry — from ${formData.name.trim() || 'Website Visitor'}`
    );
    const bodyText = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${PORTFOLIO_METADATA.email}?subject=${subjectLine}&body=${bodyText}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_METADATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyDraft = async () => {
    const draft = [
      `To: ${PORTFOLIO_METADATA.email}`,
      `From: ${formData.name} <${formData.email}>`,
      `Subject: ${formData.subject || 'Engineering Inquiry'}`,
      '',
      formData.message,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmission({
        kind: 'error',
        errorText: 'Please complete your name, email address, and message.',
      });
      return;
    }

    setSubmission({ kind: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || undefined,
          message: formData.message,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        delivered?: boolean;
        transport?: string;
        reason?: string;
        fallbackEmail?: string;
        error?: string;
      } | null;

      if (response.ok && payload?.delivered) {
        setSubmission({
          kind: 'delivered',
          transport: payload.transport || 'relay',
        });
        return;
      }

      if (payload?.reason === 'relay_unconfigured' || response.status === 503) {
        setSubmission({
          kind: 'unconfigured',
          reasonText:
            payload?.error ||
            'Automated server mail relay is not configured on this deployment. Your message was not transmitted automatically.',
          fallbackEmail: payload?.fallbackEmail || PORTFOLIO_METADATA.email,
        });
        return;
      }

      setSubmission({
        kind: 'error',
        errorText: payload?.error || 'Could not dispatch message. Please use direct email.',
      });
    } catch {
      setSubmission({
        kind: 'error',
        errorText: 'Network error contacting dispatch endpoint. Please use direct email.',
      });
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmission({ kind: 'idle' });
  };

  return (
    <section
      id="contact"
      className={
        isStandalonePage
          ? 'pt-28 sm:pt-32 pb-24 sm:pb-32'
          : 'py-24 sm:py-32 relative scroll-mt-16'
      }
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="06"
          tag="Correspondence — Direct Coordinates"
          title="Let’s build something"
          italicAccent="enduring."
          subtitle="Open to systems & AI research collaborations, engineering internships, architecture reviews, and ByteLogic dialogue."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Open Direct Coordinates */}
          <div className="lg:col-span-5 space-y-8 border-t border-line pt-7">
            <div className="space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                Direct Email
              </div>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PORTFOLIO_METADATA.email}`}
                  className="font-display text-xl sm:text-2xl font-bold text-fg hover:text-accent transition-colors truncate"
                >
                  {PORTFOLIO_METADATA.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-line hover:border-accent-line rounded-[2px] font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-accent transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-signal-ok" />
                      <span className="text-signal-ok">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="divide-y divide-line border-t border-b border-line">
              <a
                href={PORTFOLIO_METADATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-3 text-fg-soft hover:text-fg transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GithubIcon size={16} className="text-accent flex-shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted w-20">
                    GitHub
                  </span>
                  <span className="font-mono text-xs truncate">
                    github.com/nayantsrivastava
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-fg-muted group-hover:text-accent flex-shrink-0 transition-colors" />
              </a>

              <a
                href={PORTFOLIO_METADATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-3 text-fg-soft hover:text-fg transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LinkedinIcon size={16} className="text-accent flex-shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted w-20">
                    LinkedIn
                  </span>
                  <span className="font-mono text-xs truncate">
                    linkedin.com/in/nayant-srivastava
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-fg-muted group-hover:text-accent flex-shrink-0 transition-colors" />
              </a>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-fg-muted">
              <span>{PORTFOLIO_METADATA.location}</span>
              <span className="text-accent">{PORTFOLIO_METADATA.statusBadge}</span>
            </div>
          </div>

          {/* Right Column: Editorial Correspondence Form */}
          <div className="lg:col-span-7 border-t border-line pt-7">
            {submission.kind === 'delivered' ? (
              <div className="py-10 space-y-5 border-b border-line" role="status">
                <div className="w-10 h-10 rounded-[2px] border border-signal-ok/40 bg-signal-ok/10 flex items-center justify-center text-signal-ok">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-bold text-fg">
                    Note dispatched.
                  </h3>
                  <p className="text-sm text-fg-soft leading-relaxed">
                    Confirmed delivery via configured server transport ({submission.transport}).
                  </p>
                </div>
                <Button variant="secondary" size="sm" onClick={handleReset}>
                  Send Another Note
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor={`${formId}-name`}
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted mb-2"
                    >
                      Name
                    </label>
                    <input
                      id={`${formId}-name`}
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ada Lovelace"
                      className="w-full min-h-[44px] px-0 py-2.5 bg-transparent border-b border-line-strong focus:border-accent text-base font-sans text-fg placeholder:text-fg-muted/45 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted mb-2"
                    >
                      Email
                    </label>
                    <input
                      id={`${formId}-email`}
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ada@analyticalengine.org"
                      className="w-full min-h-[44px] px-0 py-2.5 bg-transparent border-b border-line-strong focus:border-accent text-base font-sans text-fg placeholder:text-fg-muted/45 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-subject`}
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted mb-2"
                  >
                    Subject <span className="text-fg-muted/55">(Optional)</span>
                  </label>
                  <input
                    id={`${formId}-subject`}
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Systems research / ADCTM benchmark / Engineering internship"
                    className="w-full min-h-[44px] px-0 py-2.5 bg-transparent border-b border-line-strong focus:border-accent text-base font-sans text-fg placeholder:text-fg-muted/45 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-message`}
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Context, engineering question, or collaboration proposal..."
                    className="w-full px-0 py-2.5 bg-transparent border-b border-line-strong focus:border-accent text-base font-sans text-fg placeholder:text-fg-muted/45 focus:outline-none transition-colors resize-y"
                  />
                </div>

                {submission.kind === 'error' && (
                  <div
                    role="alert"
                    className="p-3.5 border border-signal-warn/40 bg-signal-warn/8 rounded-[2px] flex items-start gap-2.5 text-xs text-fg"
                  >
                    <AlertTriangle className="w-4 h-4 text-signal-warn flex-shrink-0 mt-0.5" />
                    <span>{submission.errorText}</span>
                  </div>
                )}

                {submission.kind === 'unconfigured' && (
                  <div
                    role="status"
                    className="p-4 border border-accent-line bg-accent/8 rounded-[2px] space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-xs text-fg leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold mb-1">
                          Direct Dispatch Required (Relay Unconfigured)
                        </div>
                        <p className="text-fg-soft">{submission.reasonText}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pl-6">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent text-accent-ink font-mono text-[11px] font-semibold uppercase tracking-wider rounded-[2px] hover:bg-accent-hi transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Mail Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line bg-bg hover:border-line-strong text-fg font-mono text-[11px] uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-signal-ok" />
                            <span>Draft Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-accent" />
                            <span>Copy Formatted Draft</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono text-[11px] text-fg-muted">
                    Dispatches via <code className="text-fg-soft">/api/contact</code> or direct email.
                  </span>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={submission.kind === 'submitting'}
                    className="min-h-[46px]"
                  >
                    {submission.kind === 'submitting' ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
