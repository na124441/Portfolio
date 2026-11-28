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
          ? 'pt-28 sm:pt-32 pb-20 sm:pb-28'
          : 'py-20 sm:py-28 relative scroll-mt-16'
      }
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="06"
          tag="Channel // Coordinates"
          title="Initiate Technical Correspondence"
          subtitle="Open for systems & AI research collaborations, engineering internships, architecture discussions, and ByteLogic feedback."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Verified Coordinates */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 bg-bg-2 border border-line rounded-[3px] space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-line">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent font-semibold">
                  Direct Channels
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                  {PORTFOLIO_METADATA.location}
                </span>
              </div>

              {/* Direct Email with Copy action */}
              <div className="p-3.5 border border-line bg-bg rounded-[2px] flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PORTFOLIO_METADATA.email}`}
                  className="flex items-center gap-3 min-w-0 text-fg hover:text-accent transition-colors"
                >
                  <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      Direct Email
                    </div>
                    <div className="font-mono text-xs sm:text-sm truncate">
                      {PORTFOLIO_METADATA.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex-shrink-0 p-2 border border-line hover:border-accent-line rounded-[2px] text-fg-muted hover:text-accent transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PORTFOLIO_METADATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 border border-line bg-bg hover:border-accent-line rounded-[2px] flex items-center justify-between gap-3 text-fg-soft hover:text-fg transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GithubIcon size={16} className="text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      GitHub
                    </div>
                    <div className="font-mono text-xs truncate">
                      github.com/nayantsrivastava
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-fg-muted group-hover:text-accent flex-shrink-0 transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href={PORTFOLIO_METADATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 border border-line bg-bg hover:border-accent-line rounded-[2px] flex items-center justify-between gap-3 text-fg-soft hover:text-fg transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LinkedinIcon size={16} className="text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      LinkedIn
                    </div>
                    <div className="font-mono text-xs truncate">
                      linkedin.com/in/nayant-srivastava
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-fg-muted group-hover:text-accent flex-shrink-0 transition-colors" />
              </a>

              <div className="pt-3 border-t border-line font-mono text-[11px] text-fg-muted leading-relaxed">
                Status: {PORTFOLIO_METADATA.statusBadge}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Transmission Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-bg-2 border border-line rounded-[3px]">
              {submission.kind === 'delivered' ? (
                <div className="py-8 space-y-5" role="status">
                  <div className="w-11 h-11 rounded-[2px] border border-[#34D399]/40 bg-[#34D399]/10 flex items-center justify-center text-[#34D399]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-fg">
                      Message Dispatched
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
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`${formId}-name`}
                        className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-2"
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
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-bg border border-line focus:border-accent rounded-[2px] text-sm font-sans text-fg placeholder:text-fg-muted/50 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`${formId}-email`}
                        className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-2"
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
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-bg border border-line focus:border-accent rounded-[2px] text-sm font-sans text-fg placeholder:text-fg-muted/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-subject`}
                      className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-2"
                    >
                      Subject <span className="text-fg-muted/60">(Optional)</span>
                    </label>
                    <input
                      id={`${formId}-subject`}
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Systems research / ADCTM benchmark / Internship"
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-bg border border-line focus:border-accent rounded-[2px] text-sm font-sans text-fg placeholder:text-fg-muted/50 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-message`}
                      className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id={`${formId}-message`}
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Context, engineering question, or collaboration proposal..."
                      className="w-full px-3.5 py-2.5 bg-bg border border-line focus:border-accent rounded-[2px] text-sm font-sans text-fg placeholder:text-fg-muted/50 focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {/* Honest Error State */}
                  {submission.kind === 'error' && (
                    <div
                      role="alert"
                      className="p-3.5 border border-[#F59E0B]/40 bg-[#F59E0B]/8 rounded-[2px] flex items-start gap-2.5 text-xs text-fg"
                    >
                      <AlertTriangle className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                      <span>{submission.errorText}</span>
                    </div>
                  )}

                  {/* Honest Unconfigured Relay State with Immediate Fallback Controls */}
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent text-[#080B12] font-mono text-[11px] font-semibold uppercase tracking-wider rounded-[2px] hover:bg-accent-hover transition-colors"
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
                              <Check className="w-3.5 h-3.5 text-[#34D399]" />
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

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[11px] text-fg-muted">
                      Submits via <code className="text-fg-soft">/api/contact</code> or direct email.
                    </span>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={submission.kind === 'submitting'}
                      className="min-h-[44px]"
                    >
                      {submission.kind === 'submitting' ? (
                        <span>Transmitting...</span>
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
      </div>
    </section>
  );
};
