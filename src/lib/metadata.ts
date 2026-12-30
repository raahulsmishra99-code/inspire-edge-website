import type { Metadata } from 'next';
import { company } from './company';

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title: `${title} | ${company.name}`, description, type: 'website', siteName: company.name },
  };
}
