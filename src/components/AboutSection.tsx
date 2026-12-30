import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="wrap about-body">
        <div className="section-copy">
          <h2 id="about-title" className="section-title">About <em>Inspire Edge</em></h2>
        </div>
        <div className="about-description">
          <p>We envision a world where businesses thrive through comprehensive support services, fueling innovation and progress. Our team is composed of experienced professionals across finance, infrastructure, education, process optimization, and outsourcing.</p>
          <Link className="text-link" href="/about">Learn More About Us <ArrowUpRight size={19} aria-hidden /></Link>
          <Link className="text-link" href="/how-we-work">How We Work <ArrowUpRight size={19} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
