import Breadcrumbs from '@/components/Breadcrumbs';
import ContactSection from '@/components/ContactSection';
import { getEmailSettings } from '@/lib/email';
import { pageMetadata } from '@/lib/metadata';
import { getService } from '@/lib/service-catalog';

export const metadata = pageMetadata(
  'Contact',
  'Contact Inspire Edge Ventures in Lucknow, Uttar Pradesh, to discuss your project or enquire about a service.',
);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const initialService = typeof service === 'string' ? getService(service)?.slug : undefined;
  return (
    <>
      <header className="wrap inner-intro">
        <Breadcrumbs items={[{ label: 'Contact' }]} />
        <div className="intro-split">
          <h1 className="page-title">Get in <em>Touch</em></h1>
          <p>Tell us what you’re working on, what you want to achieve and when you need support.</p>
        </div>
      </header>
      <ContactSection available={Boolean(getEmailSettings())} initialService={initialService} />
    </>
  );
}
