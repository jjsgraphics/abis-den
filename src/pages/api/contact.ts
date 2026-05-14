import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

interface FormPayload {
  name?: string;
  email?: string;
  message?: string;
  project?: string;
  subject?: string;
  _honey?: string;
}

const SUBJECT_LABELS: Record<string, string> = {
  general: 'New contact form message',
  classes: 'New classes enquiry',
  '1-to-1': 'New 1-to-1 booking request',
  newsletter: 'New newsletter signup',
};

function escape(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const POST: APIRoute = async ({ request }) => {
  const apiKey = import.meta.env.RESEND_API_KEY;
  const toEmail = import.meta.env.CONTACT_EMAIL;
  const fromEmail = import.meta.env.CONTACT_FROM_EMAIL || 'forms@resend.dev';

  if (!apiKey || !toEmail) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Email service is not configured. Set RESEND_API_KEY and CONTACT_EMAIL in your env.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let payload: FormPayload = {};
  const contentType = request.headers.get('content-type') ?? '';

  try {
    if (contentType.includes('application/json')) {
      payload = await request.json();
    } else {
      const fd = await request.formData();
      payload = Object.fromEntries(fd.entries()) as FormPayload;
    }
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid form submission.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Honeypot — if filled, silently succeed without sending
  if (payload._honey) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Validation
  const email = (payload.email ?? '').trim();
  const name = (payload.name ?? '').trim();
  const message = (payload.message ?? '').trim();
  const subject = (payload.subject ?? 'general').trim();
  const project = (payload.project ?? '').trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ ok: false, error: 'Please enter a valid email.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Newsletter is just an email — accept without name/message
  if (subject !== 'newsletter') {
    if (!name || !message) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please fill in all required fields.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
  }

  const subjectLabel = SUBJECT_LABELS[subject] ?? SUBJECT_LABELS.general;

  // Build email body
  const lines: string[] = [];
  lines.push(`<h2 style="font-family:system-ui">${escape(subjectLabel)}</h2>`);
  if (name) lines.push(`<p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p>`);
  else lines.push(`<p><strong>Email:</strong> ${escape(email)}</p>`);
  if (project) lines.push(`<p><strong>Project / topic:</strong> ${escape(project)}</p>`);
  if (message)
    lines.push(
      `<p><strong>Message:</strong></p><p style="white-space:pre-wrap">${escape(message)}</p>`
    );
  lines.push(
    `<hr><p style="color:#666;font-size:12px">Sent via abisden.com contact form (subject: ${escape(
      subject
    )}).</p>`
  );

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: `Abi's Den <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: `[${subject}] ${subjectLabel}${name ? ` from ${name}` : ''}`,
      html: lines.join('\n'),
    });
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[contact] Resend error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to send. Please try again.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
