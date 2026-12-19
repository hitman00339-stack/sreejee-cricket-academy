import { Resend } from 'resend';

export interface EmailSendParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface EmailSendResult {
  status: 'sent' | 'dry_run' | 'failed';
  provider: string;
  providerId?: string;
  error?: string;
}

/**
 * Resend Email Adapter with safe `dry_run` mode when RESEND_API_KEY is absent.
 */
export async function sendEmail(params: EmailSendParams): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY || '';
  const from = process.env.EMAIL_FROM || 'Sree Jee Cricket Academy <noreply@sreejee.niranshtechnologies.com>';

  if (!params.to || !params.to.includes('@')) {
    return { status: 'dry_run', provider: 'resend', error: 'No valid email address provided.' };
  }

  if (!apiKey) {
    console.info('[Email DRY RUN]', { to: params.to, subject: params.subject });
    return { status: 'dry_run', provider: 'mock', providerId: `mock_email_${Date.now()}` };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [params.to],
      subject: params.subject,
      html: params.html,
      text: params.text,
    });
    if (error) {
      return { status: 'failed', provider: 'resend', error: error.message };
    }
    return { status: 'sent', provider: 'resend', providerId: data?.id || '' };
  } catch (err) {
    return {
      status: 'failed',
      provider: 'resend',
      error: err instanceof Error ? err.message : 'Resend send failed.',
    };
  }
}

export function buildBrandedEmailHtml(title: string, bodyParagraphs: string[], ctaLabel?: string, ctaHref?: string): string {
  const paras = bodyParagraphs
    .map((p) => `<p style="margin:0 0 14px;color:#334155;font-size:15px;line-height:1.6;">${p}</p>`)
    .join('');

  const cta =
    ctaLabel && ctaHref
      ? `<div style="margin:24px 0;"><a href="${ctaHref}" style="display:inline-block;padding:12px 24px;background:#F97316;color:#FFFFFF;text-decoration:none;border-radius:10px;font-weight:700;font-size:14px;">${ctaLabel}</a></div>`
      : '';

  return `
  <!DOCTYPE html>
  <html lang="en">
    <body style="margin:0;padding:24px;background:#F4F7FB;font-family:Inter,Arial,sans-serif;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
        <tr>
          <td style="background:#0B1F3A;padding:22px 28px;color:#FFFFFF;">
            <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#F97316;font-weight:700;">Sree Jee Cricket Academy</div>
            <h1 style="margin:6px 0 0;font-size:20px;font-weight:800;color:#FFFFFF;">${title}</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:26px 28px;">
            ${paras}
            ${cta}
            <hr style="border:none;border-top:1px solid #E2E8F0;margin:22px 0;" />
            <p style="margin:0;font-size:12px;color:#64748B;">Coach Raj Yadav ("Sherra") &bull; Sree Jee Cricket Academy</p>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}
