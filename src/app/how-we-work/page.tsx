import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import DiscussSection from '@/components/DiscussSection';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  'How We Work',
  'See how to brief Inspire Edge Ventures and take a business enquiry from the first conversation to an agreed scope.',
);

const steps = [
  { title: 'Share the brief', description: 'Describe the outcome you want, what’s happening today and any deadline or constraint you already know.' },
  { title: 'Discuss the requirements', description: 'Use the first conversation to clarify the problem, the work that may be involved and who needs to take part.' },
  { title: 'Agree on the scope', description: 'Set out the deliverables, responsibilities, timing and commercial terms for the proposed work before you decide to proceed.' },
  { title: 'Set the review and handover points', description: 'Agree when you’ll review progress, who will make decisions and what your team needs at handover.' },
];

export default function HowWeWorkPage() {
  return (
    <>
      <header className="wrap inner-intro">
        <Breadcrumbs items={[{ label: 'How We Work' }]} />
        <div className="intro-split">
          <h1 className="page-title">How we <em>work</em></h1>
          <p>From the first enquiry to an agreed scope, here’s what to bring to the conversation and what to work through together.</p>
        </div>
      </header>
      <section className="process-section section" aria-labelledby="process-title">
        <div className="wrap section-grid">
          <div className="section-copy">
            <h2 id="process-title" className="section-title">From brief <em>to scope</em></h2>
            <p>You can start with a business need, even if you haven’t decided which service fits.</p>
            <Link href="/services" className="text-link">Find the right service <ArrowUpRight size={19} aria-hidden /></Link>
          </div>
          <ol className="process-list">
            {steps.map(({ title, description }, index) => (
              <li key={title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <DiscussSection title={<>Share <em>your brief</em></>} description="A short overview of the work and your priorities is enough to start." />
    </>
  );
}
