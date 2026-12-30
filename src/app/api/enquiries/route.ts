import { randomUUID } from 'node:crypto';
import { resolveMx } from 'node:dns/promises';
import { company } from '@/lib/company';
import { enquiryLimits } from '@/lib/enquiries';
import { getEmailSettings } from '@/lib/email';
import { getService } from '@/lib/service-catalog';

export const runtime = 'nodejs';
const maximumBodyBytes = 16_384;
const unavailable = 'Online enquiries are temporarily unavailable. Please call us.';

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function readField(input: Record<string, unknown>, key: keyof typeof enquiryLimits) {
  const raw = input[key];
  return typeof raw === 'string' && raw.length <= enquiryLimits[key] ? raw.trim() : null;
}

export async function POST(request: Request) {
  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite && fetchSite !== 'same-origin') {
    return error('Please submit your enquiry from our website.', 403);
  }
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return error('Please submit your enquiry from our website.', 415);
  }
  if (Number(request.headers.get('content-length')) > maximumBodyBytes) {
    return error('Your enquiry is too long.', 413);
  }

  let input: unknown;
  try {
    const raw = await request.arrayBuffer();
    if (raw.byteLength > maximumBodyBytes) return error('Your enquiry is too long.', 413);
    input = JSON.parse(new TextDecoder().decode(raw));
  } catch {
    return error('Please check your information and try again.', 400);
  }
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return error('Please check your information and try again.', 400);
  }

  const fields = input as Record<string, unknown>;
  if (fields.website !== '') return error('Please check your information and try again.', 400);
  const name = readField(fields, 'name');
  const email = readField(fields, 'email');
  const organisation = readField(fields, 'company');
  const message = readField(fields, 'message');
  if (!name || /[\r\n]/.test(name) || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      organisation === null || /[\r\n]/.test(organisation) || !message) {
    return error('Enter a name, a valid email address and a message.', 400);
  }
  const service = typeof fields.service === 'string' ? getService(fields.service) : undefined;
  if (fields.service !== undefined && fields.service !== '' && !service) {
    return error('Choose a listed service or select General enquiry.', 400);
  }
  const settings = getEmailSettings();
  if (!settings) return error(unavailable, 503);

  try {
    const records = await resolveMx(company.email.split('@')[1]);
    if (!records.some(record => record.exchange && record.exchange !== '.')) {
      return error(unavailable, 503);
    }
  } catch {
    return error(unavailable, 503);
  }

  const suppliedKey = request.headers.get('idempotency-key') ?? '';
  const key = /^[\da-f-]{36}$/i.test(suppliedKey) ? suppliedKey : randomUUID();
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${organisation || '—'}`,
    `Service: ${service?.title ?? 'General enquiry'}`,
    '',
    message,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${settings.apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `inspire-edge-enquiry/${key}`,
      },
      body: JSON.stringify({
        from: settings.from,
        to: [company.email],
        reply_to: email,
        subject: 'New website enquiry · Inspire Edge Ventures',
        text,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) {
      console.warn('Enquiry email provider returned status', response.status);
      return error('Your enquiry could not be submitted. Try again or call us.', 502);
    }
    const result: { id?: string } = await response.json();
    if (!result.id) return error('Your enquiry could not be submitted. Try again or call us.', 502);
    return Response.json({ ok: true }, { status: 202 });
  } catch {
    return error('Your enquiry could not be submitted. Try again or call us.', 502);
  }
}
