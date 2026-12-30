import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { serviceCatalog } from '@/lib/service-catalog';

export default function ServicesSection() {
  return (
    <section id="services" className="services section" aria-labelledby="services-title">
      <div className="wrap section-grid">
        <div className="section-copy">
          <h2 id="services-title" className="section-title">Our <em>Services</em></h2>
          <p>We specialize in providing comprehensive business solutions that drive growth, efficiency, and innovation across multiple sectors.</p>
          <Link className="text-link" href="/services">Explore All Services <ArrowUpRight size={19} aria-hidden /></Link>
        </div>
        <ul className="service-overview">
          {serviceCatalog.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`}>
                <div>
                  <strong>{service.title}</strong>
                  <p>{service.summary}</p>
                </div>
                <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
