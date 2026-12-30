import type { Metadata } from 'next';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import Navigation from '@/components/Navigation';
import SiteFooter from '@/components/SiteFooter';
import { company } from '@/lib/company';
import './globals.css';

const title = 'Inspire Edge Ventures | Comprehensive Business Solutions';
const description = 'Empowering businesses with financial services, infrastructure, education, process optimization, outsourcing, and solar power solutions.';

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${company.name}` },
  description,
  openGraph: { title, description, type: 'website', siteName: 'Inspire Edge Ventures' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <Navigation />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
