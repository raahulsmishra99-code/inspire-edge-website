import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { company } from '@/lib/company';
import type { ServiceSlug } from '@/lib/service-catalog';
import EnquiryForm from './EnquiryForm';

export default function ContactSection({
  available, initialService,
}: {
  available: boolean;
  initialService?: ServiceSlug;
}) {
  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="section-copy">
          <h2 id="contact-title" className="section-title">Contact <em>details</em></h2>
          <address className="contact-details">
            <a href={company.phoneHref}>
              <Phone size={19} aria-hidden />
              <span><strong>Phone</strong>{company.phone}</span>
              <ArrowUpRight size={18} aria-hidden />
            </a>
            {available && (
              <a href={`mailto:${company.email}`}>
                <Mail size={19} aria-hidden />
                <span><strong>Email</strong>{company.email}</span>
                <ArrowUpRight size={18} aria-hidden />
              </a>
            )}
            <div>
              <MapPin size={19} aria-hidden />
              <span><strong>Address</strong>{company.address}</span>
            </div>
          </address>
        </div>
        <EnquiryForm key={initialService ?? 'general'} available={available} initialService={initialService} />
      </div>
    </section>
  );
}
