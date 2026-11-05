import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

const TO_EMAIL = 'abi@abisden.co.uk';

type EnquiryType = 'call' | 'repair';

// Field name -> label, in the order they appear in the email. `true` = required.
const FIELDS: Record<EnquiryType, [string, string, boolean][]> = {
  call: [
    ['name', 'Name', true],
    ['email', 'Email', true],
    ['phone', 'Phone', false],
    ['length', 'Session length', false],
    ['machine', 'Machine make / model', false],
    ['times', 'Preferred days / times', false],
    ['under18', 'Student is under 18', false],
    ['guardian', 'Parent / guardian name', false],
    ['message', 'What they would like help with', true],
  ],
  repair: [
    ['name', 'Name', true],
    ['email', 'Email', true],
    ['phone', 'Phone', false],
    ['request', 'Request', false],
    ['machine', 'Machine make / model', true],
    ['message', 'Details / what is wrong', true],
  ],
};

const SUBJECTS: Record<EnquiryType, string> = {
  call: 'One-to-one call enquiry',
  repair: 'Machine repair enquiry',
};

function escape(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function json(body: object, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request }) => {
  const env = (key: string) => process.env[key] ?? import.meta.env[key];
  const apiKey = env('RESEND_API_KEY');
  const fromEmail = env('CONTACT_FROM_EMAIL') || 'onboarding@resend.dev';

  if (!apiKey) {
    return json({ ok: false, error: 'Email is not set up yet. Please email ' + TO_EMAIL + ' directly.' }, 500);
  }

  let data: Record<string, string> = {};
  try {
    const fd = await request.formData();
    for (const [k, v] of fd.entries()) if (typeof v === 'string') data[k] = v.trim().slice(0, 5000);
  } catch {
    return json({ ok: false, error: 'Invalid form submission.' }, 400);
  }

  // Honeypot: bots fill this in. Pretend it worked.
  if (data._honey) return json({ ok: true });

  const type = data.type as EnquiryType;
  if (!(type in FIELDS)) return json({ ok: false, error: 'Unknown form.' }, 400);

  const missing = FIELDS[type].filter(([key, , req]) => req && !data[key]).map(([, label]) => label);
  if (missing.length) {
    return json({ ok: false, error: `Please fill in: ${missing.join(', ')}.` }, 400);
  }
  if (type === 'call' && data.under18 && !data.guardian) {
    return json({ ok: false, error: "Please add the parent or guardian's name." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const rows = FIELDS[type]
    .filter(([key]) => data[key])
    .map(
      ([key, label]) =>
        `<tr><td style="padding:6px 16px 6px 0;vertical-align:top;color:#555"><strong>${label}</strong></td>` +
        `<td style="padding:6px 0;white-space:pre-wrap">${escape(data[key])}</td></tr>`
    )
    .join('');

  const subject = `${SUBJECTS[type]} from ${data.name}`;
  const html =
    `<div style="font-family:system-ui,sans-serif;font-size:15px">` +
    `<h2>${escape(subject)}</h2><table>${rows}</table>` +
    `<p style="color:#888;font-size:12px">Sent from the form on abisden.co.uk. Reply to this email to answer ${escape(data.name)} directly.</p></div>`;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: `Abi's Den website <${fromEmail}>`,
      to: [TO_EMAIL],
      replyTo: data.email,
      subject,
      html,
    });
    if (error) throw error;
    return json({ ok: true });
  } catch (err) {
    console.error('[enquiry] Resend error:', err);
    return json({ ok: false, error: 'Sorry, that did not send. Please try again or email ' + TO_EMAIL + '.' }, 500);
  }
};
