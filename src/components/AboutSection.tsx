import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const figures = [
  ['500+', 'Happy Clients'],
  ['15+', 'Years Experience'],
  ['99.9%', 'Uptime Guarantee'],
  ['200%', 'Growth Rate'],
];

export default function AboutSection() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-body">
          <div className="section-copy">
            <h2 id="about-title" className="section-title">About <em>Inspire Edge</em></h2>
            <a className="text-link" href="#mission">Learn More About Us <ArrowDownRight size={19} aria-hidden /></a>
          </div>
          <div className="about-description">
            <p>We envision a world where businesses thrive through comprehensive support services, fueling innovation and progress. Our team is composed of experienced professionals across finance, infrastructure, education, process optimization, and outsourcing.</p>
            <p>Our unique approach lies in providing a seamless, user-friendly experience, combining cutting-edge technology with exceptional customer service to deliver solutions that exceed expectations.</p>
          </div>
        </div>
        <dl className="figures">
          {figures.map(([figure, label]) => (
            <div className="figure" key={label}><dt>{label}</dt><dd>{figure}</dd></div>
          ))}
        </dl>
        <div className="mission" id="mission">
          <div>
            <h3>Our Mission</h3>
            <p>To empower businesses with comprehensive support services across finance, infrastructure, education, process optimization, and outsourcing, enabling them to thrive in the modern business landscape.</p>
          </div>
          <a className="text-link" href="#contact">Get in Touch <ArrowUpRight size={20} aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}
