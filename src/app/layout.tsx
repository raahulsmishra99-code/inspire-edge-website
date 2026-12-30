import type { Metadata } from 'next';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import './globals.css';

const title = 'Inspire Edge Ventures | Comprehensive Business Solutions';
const description = 'Empowering businesses with financial services, infrastructure, education, process optimization, outsourcing, and solar power solutions.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', siteName: 'Inspire Edge Ventures' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
