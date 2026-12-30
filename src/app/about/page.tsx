import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import DiscussSection from '@/components/DiscussSection';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  'About',
  'Learn about Inspire Edge Ventures, a multidisciplinary business services company based in Lucknow, Uttar Pradesh.',
);

const values = [
  { title: 'Proficient', description: 'Bring the relevant expertise to the problem and make the scope clear before work begins.' },
  { title: 'Metamorphosis', description: 'Treat change as something the business can put into practice and sustain.' },
  { title: 'Cohesion', description: 'Consider how decisions affect the people, processes and systems that depend on each other.' },
];

export default function AboutPage() {
  return (
    <>
      <header className="wrap inner-intro">
        <Breadcrumbs items={[{ label: 'About' }]} />
        <div className="intro-split">
          <h1 className="page-title">About <em>Inspire Edge</em></h1>
          <p>Inspire Edge Ventures is based in Lucknow. Our work spans finance, infrastructure, education, operations, outsourcing and solar power.</p>
        </div>
      </header>
      <section className="about section" aria-labelledby="mission-title">
        <div className="wrap mission-layout">
          <Image className="mission-mark" src="/brand/mark.png" alt="" width={192} height={192} unoptimized />
          <div>
            <h2 id="mission-title" className="section-title">Our <em>mission</em></h2>
            <p>To empower businesses with comprehensive support services across finance, infrastructure, education, process optimization, and outsourcing, enabling them to thrive in the modern business landscape.</p>
            <Link className="text-link" href="/services">Explore our services <ArrowUpRight size={19} aria-hidden /></Link>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <h2 id="values-title" className="section-title">What <em>guides us</em></h2>
          <dl className="values-grid">
            {values.map(({ title, description }) => (
              <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
            ))}
          </dl>
          <Link className="text-link" href="/how-we-work">See how we work <ArrowUpRight size={19} aria-hidden /></Link>
        </div>
      </section>
      <DiscussSection title={<>Start a <em>conversation</em></>} description="Tell us what your business needs and where you’d like support." />
    </>
  );
}
