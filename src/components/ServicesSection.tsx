import { ArrowDownRight, BarChart3, GraduationCap, Layers, Minus, Plus, Sun, Workflow, Users } from 'lucide-react';

const services = [
  {
    icon: BarChart3,
    title: 'Financial Services',
    description: 'Comprehensive financial solutions to help businesses manage and grow their financial operations.',
    features: ['Financial planning', 'Investment advisory', 'Risk management'],
  },
  {
    icon: Layers,
    title: 'Infrastructure',
    description: 'Robust infrastructure solutions that form the foundation for business growth and scalability.',
    features: ['IT infrastructure', 'Network solutions', 'System integration'],
  },
  {
    icon: GraduationCap,
    title: 'Education Services',
    description: 'Professional development and training programs to enhance workforce capabilities.',
    features: ['Corporate training', 'Skill development', 'Certification programs'],
  },
  {
    icon: Workflow,
    title: 'Optimisation',
    description: 'Improving existing business processes to maximize efficiency and performance.',
    features: ['Process analysis', 'Process creation', 'Workflow optimisation', 'Automation enablement'],
  },
  {
    icon: Users,
    title: 'Outsourcing Services',
    description: 'Comprehensive manpower supply and outsourcing solutions for business efficiency.',
    features: ['Staff augmentation', 'Project outsourcing', 'Managed services'],
  },
  {
    icon: Sun,
    title: 'Solar Power Services',
    description: 'End-to-end solar energy solutions for sustainable and cost-effective power.',
    features: ['Rooftop solar design', 'EPC and installation', 'O&M and monitoring'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="services section" aria-labelledby="services-title">
      <div className="wrap section-grid">
        <div className="section-copy">
          <h2 id="services-title" className="section-title">Our <em>Services</em></h2>
          <p>We specialize in providing comprehensive business solutions that drive growth, efficiency, and innovation across multiple sectors.</p>
          <a className="text-link" href="#service-list">Explore All Services <ArrowDownRight size={19} aria-hidden /></a>
        </div>
        <div className="service-list" id="service-list" tabIndex={-1}>
          {services.map(({ icon: Icon, title, description, features }, index) => (
            <details className="service-item" key={title} name="services" open={index === 0}>
              <summary>
                <Icon size={23} strokeWidth={1.6} aria-hidden />
                <span>{title}</span>
                <Plus className="service-open" size={20} aria-hidden />
                <Minus className="service-close" size={20} aria-hidden />
              </summary>
              <div className="service-content">
                <p>{description}</p>
                <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
