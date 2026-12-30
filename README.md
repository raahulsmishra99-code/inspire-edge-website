# Inspire Edge Ventures

The company website uses Next.js, React and TypeScript. It includes a service directory at `/services`, six service detail pages, and dedicated About, How We Work and Contact pages. Service labels and routes are in `src/lib/service-catalog.ts`. Their detail copy is in `src/lib/service-details.ts`. The contact details are in `src/lib/company.ts`.

## Local development

Use Node.js 22.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before deploying.

## Enquiry delivery

The form posts to `/api/enquiries`, which sends to `raahulsmishra@inspireedgeventures.com` through Resend. A contact link from a service detail page preselects that service. The selected service is included in the enquiry email and the visitor's email is used as Reply-To. The site confirms submission after the provider accepts the request.

1. Set up `inspireedgeventures.com` and its incoming mail records, then verify the requested inbox can receive email.
2. [Verify a sender domain in Resend](https://resend.com/docs/dashboard/domains/introduction) and create a sending API key. If using the business domain for outbound sending, a dedicated sending subdomain can keep the provider records separate from the incoming mailbox records.
3. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the deployment environment. The sender can have the format `Inspire Edge Ventures <website@send.inspireedgeventures.com>`. Keep the API key server-side. For local configuration start with `.env.example`.
4. Deploy and confirm an actual test enquiry arrives in the requested inbox.

When email sending is unconfigured, the site offers the phone number and disables online submission. If the email request fails, the form explains the failure and preserves the visitor's details for retry.
