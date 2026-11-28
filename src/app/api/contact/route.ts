import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { PORTFOLIO_METADATA } from '@/data/portfolio';
import { checkRateLimit, getClientIp } from '@/lib/execution/rate-limiter';

const ContactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please provide your name (at least 2 characters).')
    .max(120, 'Name exceeds maximum length.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(180, 'Email exceeds maximum length.'),
  subject: z
    .string()
    .trim()
    .max(180, 'Subject exceeds maximum length.')
    .optional()
    .default('Engineering Inquiry'),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a message of at least 10 characters.')
    .max(4000, 'Message exceeds the 4,000 character limit.'),
});

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rateLimit = checkRateLimit(ip, 'submit');

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          delivered: false,
          reason: 'rate_limited',
          error: `Too many requests. Please wait ${rateLimit.retryAfterSec ?? 60} seconds before retrying.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rateLimit.retryAfterSec ?? 60) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { delivered: false, reason: 'invalid_json', error: 'Malformed JSON request body.' },
        { status: 400 }
      );
    }

    const parsed = ContactPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          delivered: false,
          reason: 'validation_error',
          error: parsed.error.issues[0]?.message ?? 'Invalid contact form fields.',
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    const recipient = process.env.CONTACT_TO_EMAIL?.trim() || PORTFOLIO_METADATA.email;

    if (resendKey) {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${name}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            delivered: false,
            reason: 'relay_failed',
            fallbackEmail: recipient,
            error: 'Mail relay rejected the dispatch request. Use direct email below instead.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        delivered: true,
        transport: 'resend',
        message: 'Inquiry delivered to recipient mailbox.',
      });
    }

    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'nayantsrivastava.in',
          name,
          email,
          subject,
          message,
          sentAt: new Date().toISOString(),
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            delivered: false,
            reason: 'relay_failed',
            fallbackEmail: recipient,
            error: 'Configured webhook endpoint did not acknowledge delivery.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        delivered: true,
        transport: 'webhook',
        message: 'Inquiry forwarded via configured relay webhook.',
      });
    }

    // Honest response when no mail or webhook transport is configured in environment variables
    return NextResponse.json(
      {
        delivered: false,
        reason: 'relay_unconfigured',
        fallbackEmail: recipient,
        error:
          'Automated server mail relay is not configured in this deployment. Your message was not sent automatically — please open your mail client or copy the formatted draft below.',
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        reason: 'internal_error',
        fallbackEmail: PORTFOLIO_METADATA.email,
        error: 'Unexpected error while processing request.',
      },
      { status: 500 }
    );
  }
}
