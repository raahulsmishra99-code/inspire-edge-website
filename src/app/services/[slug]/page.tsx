import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDownRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import DiscussSection from '@/components/DiscussSection';
import { pageMetadata } from '@/lib/metadata';
import { getService, serviceCatalog } from '@/lib/service-catalog';
import { serviceDetails } from '@/lib/service-details';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCatalog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return pageMetadata(service.title, serviceDetails[service.slug].introduction);
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const detail = serviceDetails[service.slug];
  const enquire = `/contact?service=${service.slug}`;
  const related = serviceCatalog.filter((item) => detail.related.includes(item.slug));

  return (
    <>
      <header className="wrap inner-intro detail-intro">
        <Breadcrumbs items={[{ label: 'Services', href: '/services' }, { label: service.title }]} />
        <div className="detail-hero">
          <div className="detail-heading">
            <h1 className="page-title">{service.title}</h1>
            <p>{detail.introduction}</p>
            <Link className="button button-primary" href={enquire}>Enquire About This Service <ArrowUpRight size={20} aria-hidden /></Link>
          </div>
          <div className="detail-photo">
            <Image src={`/services/${service.slug}.webp`} alt="" fill preload sizes="(max-width: 740px) 90vw, (max-width: 1200px) 47vw, 650px" />
          </div>
        </div>
      </header>
      <div className="detail-content section">
        <div className="wrap detail-layout">
          <nav aria-label="On this page" className="detail-index">
            <a href="#scope">What it covers <ArrowDownRight size={17} aria-hidden /></a>
            <a href="#project-brief">What to send <ArrowDownRight size={17} aria-hidden /></a>
            <a href="#questions">Common questions <ArrowDownRight size={17} aria-hidden /></a>
          </nav>
          <div className="detail-sections">
            <section id="scope" aria-labelledby="scope-title">
              <h2 id="scope-title" className="section-title">What it <em>covers</em></h2>
              <dl className="offerings">
                {detail.offerings.map(({ title, description }) => (
                  <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
                ))}
              </dl>
            </section>
            <section id="project-brief" className="brief-panel" aria-labelledby="brief-title">
              <h2 id="brief-title" className="section-title">What to <em>send</em></h2>
              <ul>{detail.brief.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link href="/how-we-work" className="text-link">See how an engagement starts <ArrowUpRight size={18} aria-hidden /></Link>
            </section>
            <section id="questions" aria-labelledby="questions-title">
              <h2 id="questions-title" className="section-title">Common <em>questions</em></h2>
              <div className="faq-list">
                {detail.questions.map(({ question, answer }) => (
                  <details className="faq-item" key={question}>
                    <summary>
                      {question}
                      <Plus className="faq-open" size={19} aria-hidden />
                      <Minus className="faq-close" size={19} aria-hidden />
                    </summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
      <section className="related-section" aria-labelledby="related-title">
        <div className="wrap related-inner">
          <h2 id="related-title">Related services</h2>
          {related.map((item) => (
            <Link key={item.slug} href={`/services/${item.slug}`}>{item.title} <ArrowUpRight size={19} aria-hidden /></Link>
          ))}
        </div>
      </section>
      <DiscussSection
        title={<>Tell us about <em>your project</em></>}
        description="Start with the outcome you want, the situation today and any deadline you’re working towards."
        href={enquire}
      />
    </>
  );
}
