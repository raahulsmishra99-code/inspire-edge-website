'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { navigation } from '@/lib/company';
import { serviceCatalog } from '@/lib/service-catalog';
import Brand from './Brand';

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  function closeMenus() {
    setOpen(false);
    setServicesOpen(false);
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        if (servicesOpen) {
          setServicesOpen(false);
          servicesToggle.current?.focus();
        } else if (open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap header-inner">
        <Brand onClick={closeMenus} />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="site-navigation"
          aria-expanded={open}
          onClick={() => open ? closeMenus() : setOpen(true)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
        <nav id="site-navigation" className="site-navigation" data-open={open} aria-label="Main navigation">
          {navigation.map(({ href, label }) => {
            const current = pathname === href;
            const active = current || (href !== '/' && pathname.startsWith(href + '/'));
            const link = (
              <Link href={href} aria-current={current ? 'page' : undefined} data-active={active} onClick={closeMenus}>
                {label}
              </Link>
            );
            if (href !== '/services') return <div key={href}>{link}</div>;
            return (
              <div
                className="services-menu"
                key={href}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                }}
              >
                <div className="services-menu-heading">
                  {link}
                  <button
                    className="services-menu-toggle"
                    ref={servicesToggle}
                    type="button"
                    aria-label={servicesOpen ? 'Hide individual services' : 'Show individual services'}
                    aria-controls="services-menu"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((visible) => !visible)}
                  >
                    <ChevronDown size={16} aria-hidden />
                  </button>
                </div>
                <ul className="services-menu-list" id="services-menu" hidden={!servicesOpen}>
                  {serviceCatalog.map((service) => {
                    const serviceHref = `/services/${service.slug}`;
                    return (
                      <li key={service.slug}>
                        <Link href={serviceHref} onClick={closeMenus} aria-current={pathname === serviceHref ? 'page' : undefined}>
                          {service.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
        <Link className="header-contact" href="/contact" onClick={closeMenus}>Get in touch <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
    </header>
  );
}
