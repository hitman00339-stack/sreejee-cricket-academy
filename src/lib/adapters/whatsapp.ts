import { isWithinQuietHoursIST, normalizeIndianPhone } from '../security';

export interface WhatsAppSendParams {
  toPhone: string;
  templateKey: string;
  variables?: Record<string, string | number>;
  textFallback: string;
  bypassQuietHours?: boolean; // Only true for instant user-initiated confirmation replies
}

export interface WhatsAppSendResult {
  status: 'sent' | 'dry_run' | 'failed';
  provider: string;
  providerId?: string;
  error?: string;
}

/**
 * Provider-agnostic WhatsApp Business API adapter (Interakt / WATI / Mock).
 * Always operates in safe `dry_run` mode until API keys are configured in `.env.local`.
 */
export async function sendWhatsAppMessage(params: WhatsAppSendParams): Promise<WhatsAppSendResult> {
  const provider = (process.env.WHATSAPP_PROVIDER || 'mock').toLowerCase();
  const phone = normalizeIndianPhone(params.toPhone);

  if (!phone || phone.length < 10) {
    return { status: 'failed', provider, error: 'Invalid recipient phone number.' };
  }

  const startHr = Number(process.env.AUTOMATION_QUIET_START_IST || 9);
  const endHr = Number(process.env.AUTOMATION_QUIET_END_IST || 20);
  if (!params.bypassQuietHours && !isWithinQuietHoursIST(startHr, endHr)) {
    return {
      status: 'dry_run',
      provider,
      error: `Skipped automated send outside quiet hours (${startHr}:00–${endHr}:00 IST).`,
    };
  }

  // Interakt Live Integration
  if (provider === 'interakt' && process.env.INTERAKT_API_KEY) {
    try {
      const resp = await fetch('https://api.interakt.ai/v1/public/message/', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${process.env.INTERAKT_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullPhoneNumber: `+${phone}`,
          type: 'Template',
          template: {
            name: params.templateKey,
            languageCode: 'en',
            bodyValues: Object.values(params.variables || {}).map(String),
          },
        }),
      });
      const json = (await resp.json().catch(() => ({}))) as { id?: string; message?: string };
      if (!resp.ok) {
        return { status: 'failed', provider, error: json.message || `HTTP ${resp.status}` };
      }
      return { status: 'sent', provider, providerId: json.id || '' };
    } catch (err) {
      return {
        status: 'failed',
        provider,
        error: err instanceof Error ? err.message : 'Interakt dispatch failed.',
      };
    }
  }

  // WATI Live Integration
  if (provider === 'wati' && process.env.WATI_API_ENDPOINT && process.env.WATI_API_TOKEN) {
    try {
      const endpoint = `${process.env.WATI_API_ENDPOINT.replace(/\/$/, '')}/api/v1/sendTemplateMessage?whatsappNumber=${phone}`;
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.WATI_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          template_name: params.templateKey,
          broadcast_name: `sjca_${Date.now()}`,
          parameters: Object.entries(params.variables || {}).map(([name, value]) => ({
            name,
            value: String(value),
          })),
        }),
      });
      const json = (await resp.json().catch(() => ({}))) as { result?: boolean; info?: string };
      if (!resp.ok || json.result === false) {
        return { status: 'failed', provider, error: json.info || `HTTP ${resp.status}` };
      }
      return { status: 'sent', provider, providerId: `wati_${Date.now()}` };
    } catch (err) {
      return {
        status: 'failed',
        provider,
        error: err instanceof Error ? err.message : 'WATI dispatch failed.',
      };
    }
  }

  // Safe mock/dry-run mode
  console.info('[WhatsApp DRY RUN]', { to: `+${phone}`, template: params.templateKey, preview: params.textFallback.slice(0, 140) });
  return { status: 'dry_run', provider: 'mock', providerId: `mock_wa_${Date.now()}` };
}
