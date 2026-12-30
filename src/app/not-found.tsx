import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="wrap inner-intro not-found">
      <h1 className="page-title">Page not <em>found</em></h1>
      <p>The address may have changed. You can find the current pages in our service directory.</p>
      <Link href="/services" className="button button-primary">Browse Services <ArrowUpRight size={19} aria-hidden /></Link>
    </section>
  );
}
