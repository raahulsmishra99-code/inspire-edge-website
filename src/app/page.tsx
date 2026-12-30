import { ArrowUp } from 'lucide-react';
import AboutSection from '@/components/AboutSection';
import Brand from '@/components/Brand';
import ContactSection from '@/components/ContactSection';
import HeroSection from '@/components/HeroSection';
import Navigation from '@/components/Navigation';
import ServicesSection from '@/components/ServicesSection';
import { company } from '@/lib/company';
import { getEmailSettings } from '@/lib/email';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection available={Boolean(getEmailSettings())} />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Brand />
          <p>{company.name} · Lucknow, India</p>
          <a href="#home" className="text-link">Back to top <ArrowUp size={18} aria-hidden /></a>
        </div>
      </footer>
    </>
  );
}
