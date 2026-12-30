import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function DiscussSection({
  title, description, href = '/contact', id,
}: {
  title: ReactNode;
  description: string;
  href?: string;
  id?: string;
}) {
  return (
    <section id={id} className="discuss-section">
      <div className="wrap discuss-inner">
        <div>
          <h2 className="section-title">{title}</h2>
          <p>{description}</p>
        </div>
        <Link href={href} className="button button-primary">Discuss your project <ArrowUpRight size={20} aria-hidden /></Link>
      </div>
    </section>
  );
}
