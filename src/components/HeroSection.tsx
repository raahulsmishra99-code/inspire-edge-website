import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="wrap hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow hero-category">Comprehensive Business Solutions</p>
        <h1 id="hero-title">Inspire Edge <em>Ventures</em></h1>
        <p className="hero-intro">
          Focused on providing comprehensive business solutions. Our mission is to empower businesses
          with innovative financial services, robust infrastructure, education services, process
          optimization, and reliable outsourcing solutions.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/contact">Get Started <ArrowUpRight size={20} aria-hidden /></Link>
          <Link className="text-link" href="/services">Explore Services <ArrowUpRight size={19} aria-hidden /></Link>
        </div>
        <ul className="hero-values" aria-label="Our values">
          <li>Proficient</li>
          <li>Metamorphosis</li>
          <li>Cohesion</li>
        </ul>
      </div>
      <div className="hero-visual">
        <div className="hero-image">
          <Image
            src="/brand/architecture-1200.webp"
            alt=""
            fill
            preload
            sizes="(max-width: 740px) 92vw, (max-width: 1200px) 46vw, 560px"
          />
        </div>
      </div>
    </section>
  );
}
