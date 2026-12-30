'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { company } from '@/lib/company';
import { enquiryLimits } from '@/lib/enquiries';
import { serviceCatalog, type ServiceSlug } from '@/lib/service-catalog';

type Feedback = { type: 'success' | 'error'; message: string };

export default function EnquiryForm({
  available, initialService,
}: {
  available: boolean;
  initialService?: ServiceSlug;
}) {
  const request = useRef<{ body: string; key: string } | null>(null);
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!available || inFlight.current) return;
    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    if (request.current?.body !== body) {
      request.current = { body, key: globalThis.crypto?.randomUUID?.() ?? '' };
    }

    inFlight.current = true;
    setPending(true);
    setFeedback(null);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': request.current.key,
        },
        body,
      });
      const result: { ok?: boolean; error?: string } = await response.json();
      if (!response.ok || !result.ok) {
        setFeedback({ type: 'error', message: result.error || 'Your enquiry could not be submitted. Try again or call us.' });
        return;
      }
      form.reset();
      request.current = null;
      setFeedback({ type: 'success', message: 'Enquiry submitted. Thank you for getting in touch.' });
    } catch {
      setFeedback({ type: 'error', message: 'Your enquiry could not be submitted. Try again or call us.' });
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <form
      className="enquiry-form"
      method="post"
      action="/api/enquiries"
      onSubmit={submit}
      aria-labelledby="enquiry-title"
      aria-describedby={available ? undefined : 'enquiry-unavailable'}
    >
      <h3 id="enquiry-title">Send us a Message</h3>
      {!available && (
        <p className="form-notice" id="enquiry-unavailable">
          Online enquiries are temporarily unavailable. <a href={company.phoneHref}>Call us instead.</a>
        </p>
      )}
      <fieldset disabled={!available || pending}>
        <div className="form-grid">
          <label>
            Full Name <span aria-hidden>*</span>
            <input required name="name" autoComplete="name" maxLength={enquiryLimits.name} />
          </label>
          <label>
            Email Address <span aria-hidden>*</span>
            <input required name="email" type="email" autoComplete="email" maxLength={enquiryLimits.email} />
          </label>
          <label className="form-full">
            Company Name <span className="optional">(optional)</span>
            <input name="company" autoComplete="organization" maxLength={enquiryLimits.company} />
          </label>
          <label className="form-full">
            Service
            <select name="service" defaultValue={initialService ?? ''}>
              <option value="">General enquiry</option>
              {serviceCatalog.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
            </select>
          </label>
          <label className="form-full">
            Message <span aria-hidden>*</span>
            <textarea required name="message" rows={4} maxLength={enquiryLimits.message} />
          </label>
        </div>
        <div className="form-trap" aria-hidden="true">
          <label>Leave this blank <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button className="button button-primary" type="submit">
          {pending ? 'Submitting…' : 'Send Message'} <ArrowUpRight size={20} aria-hidden />
        </button>
      </fieldset>
      <div className="form-feedback" role="status" data-feedback={feedback?.type}>
        {feedback?.message}
      </div>
    </form>
  );
}
