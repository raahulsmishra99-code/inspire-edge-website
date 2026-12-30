import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { company } from '@/lib/company';
import EnquiryForm from './EnquiryForm';

export default function ContactSection({ available }: { available: boolean }) {
  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="section-copy">
          <h2 id="contact-title" className="section-title">Get in <em>Touch</em></h2>
          <p>Ready to transform your business with comprehensive solutions? Let&apos;s discuss how we can help you achieve your goals through our diverse service offerings.</p>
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
        <EnquiryForm available={available} />
      </div>
    </section>
  );
}
