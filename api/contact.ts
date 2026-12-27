import type { VercelRequest, VercelResponse } from '@vercel/node';

const TO_EMAIL = 'office@fleetsentry.co';
const FROM_EMAIL = 'Fleet Sentry Website <leads@fleetsentry.co>';

const FIELD_LABELS: Record<string, string> = {
  first_name: 'First Name',
  last_name: 'Last Name',
  email: 'Email',
  phone: 'Phone',
  dot_number: 'DOT Number',
  company_name: 'Company Name',
  fleet_size: 'Fleet Size',
  eld_provider: 'Current ELD Provider',
  pain_points: 'Pain Points',
  urgency: 'Urgency',
  heard_from: 'How They Heard About Us',
  additional_context: 'Additional Context',
  message: 'Message',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function verifyCaptcha(token: string, remoteIp: string | undefined): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // captcha not configured yet; don't block submissions

  const params = new URLSearchParams({ secret, response: token });
  if (remoteIp) params.append('remoteip', remoteIp);

  const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });
  if (!verifyRes.ok) return false;
  const result = (await verifyRes.json()) as { success?: boolean };
  return result.success === true;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    res.status(500).json({ ok: false, error: 'Email service is not configured' });
    return;
  }

  const body = req.body as Record<string, unknown>;

  // Honeypot: real users never fill this hidden field; bots that auto-fill every input do.
  if (typeof body._hp === 'string' && body._hp.trim() !== '') {
    res.status(200).json({ ok: true });
    return;
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const firstName = typeof body.first_name === 'string' ? body.first_name.trim() : '';
  const lastName = typeof body.last_name === 'string' ? body.last_name.trim() : '';

  if (!email || !firstName) {
    res.status(400).json({ ok: false, error: 'Missing required fields' });
    return;
  }

  const captchaToken = typeof body.captcha_token === 'string' ? body.captcha_token : '';
  const remoteIp = (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim();
  const captchaOk = await verifyCaptcha(captchaToken, remoteIp);
  if (!captchaOk) {
    res.status(400).json({ ok: false, error: 'Captcha verification failed' });
    return;
  }

  const rows = Object.entries(FIELD_LABELS)
    .map(([key, label]) => {
      const value = body[key];
      if (typeof value !== 'string' || value.trim() === '') return null;
      return `<tr><td style="padding:6px 12px;color:#64748b;font-size:13px;white-space:nowrap;">${label}</td><td style="padding:6px 12px;color:#0f172a;font-size:13px;">${escapeHtml(value.trim())}</td></tr>`;
    })
    .filter(Boolean)
    .join('');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;">
      <h2 style="color:#0f172a;">New Lead: ${escapeHtml(firstName)} ${escapeHtml(lastName)}</h2>
      <table style="border-collapse:collapse;width:100%;">${rows}</table>
    </div>
  `;

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        reply_to: email,
        subject: `New Fleet Sentry Lead — ${firstName} ${lastName}`,
        html,
      }),
    });

    if (!resendRes.ok) {
      const detail = await resendRes.text();
      console.error('Resend API error:', detail);
      res.status(502).json({ ok: false, error: 'Failed to send email' });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact form submission failed:', err);
    res.status(500).json({ ok: false, error: 'Unexpected error' });
  }
}
