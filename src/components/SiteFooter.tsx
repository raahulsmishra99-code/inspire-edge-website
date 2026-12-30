import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { company, navigation } from '@/lib/company';
import { serviceCatalog } from '@/lib/service-catalog';
import Brand from './Brand';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-company">
          <Brand />
          <p>Lucknow, Uttar Pradesh, India</p>
          <a href={company.phoneHref}>{company.phone}</a>
        </div>
        <nav aria-label="Explore Inspire Edge">
          <h2>Explore</h2>
          <ul>
            {navigation.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Service pages">
          <h2>Services</h2>
          <ul className="footer-services">
            {serviceCatalog.map((service) => (
              <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap footer-bottom">
        <small>© {company.name}</small>
        <a className="text-link" href="#top">Back to top <ArrowUpRight size={17} aria-hidden /></a>
      </div>
    </footer>
  );
}
