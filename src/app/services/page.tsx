import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import DiscussSection from '@/components/DiscussSection';
import { pageMetadata } from '@/lib/metadata';
import { serviceCatalog } from '@/lib/service-catalog';

const description = 'Explore financial services, infrastructure, education, optimisation, outsourcing and solar power services from Inspire Edge Ventures.';
export const metadata = pageMetadata('Services', description);

export default function ServicesPage() {
  return (
    <>
      <header className="wrap inner-intro">
        <Breadcrumbs items={[{ label: 'Services' }]} />
        <div className="intro-split">
          <h1 className="page-title">Our <em>Services</em></h1>
          <p>Explore the work we can discuss with you, from financial planning and infrastructure to training, operations and rooftop solar.</p>
        </div>
      </header>
      <section className="service-directory" aria-label="Explore our services">
        <ul className="wrap directory-grid">
          {serviceCatalog.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className="directory-card">
                <div className="directory-photo">
                  <Image src={`/services/${service.slug}.webp`} alt="" fill sizes="(max-width: 620px) 90vw, (max-width: 960px) 44vw, 31vw" />
                </div>
                <div className="directory-caption">
                  <div>
                    <h2>{service.title}</h2>
                    <p>{service.summary}</p>
                  </div>
                  <ArrowUpRight size={23} strokeWidth={1.6} aria-hidden />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <DiscussSection
        title={<>Talk through <em>your needs</em></>}
        description="If your project spans more than one service, start with the outcome you want and what’s getting in the way."
      />
    </>
  );
}
