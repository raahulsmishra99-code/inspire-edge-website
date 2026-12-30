export const serviceCatalog = [
  { slug: 'financial-services', title: 'Financial Services', summary: 'Financial planning, investment advisory and risk management.' },
  { slug: 'infrastructure', title: 'Infrastructure', summary: 'IT infrastructure, network solutions and system integration.' },
  { slug: 'education-services', title: 'Education Services', summary: 'Corporate training, skill development and certification programmes.' },
  { slug: 'optimisation', title: 'Optimisation', summary: 'Process design, workflow improvement and automation enablement.' },
  { slug: 'outsourcing-services', title: 'Outsourcing Services', summary: 'Staff augmentation, project outsourcing and managed services.' },
  { slug: 'solar-power-services', title: 'Solar Power Services', summary: 'Rooftop solar design, EPC, installation and ongoing monitoring.' },
] as const;

export type ServiceSlug = (typeof serviceCatalog)[number]['slug'];

export function getService(slug: string) {
  return serviceCatalog.find((service) => service.slug === slug);
}
