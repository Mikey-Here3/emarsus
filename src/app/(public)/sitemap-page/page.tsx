import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Site Map',
  description: 'Complete directory of public pages on Kwartier.',
};

const GROUPS = [
  {
    title: 'Marketplace & Discovery',
    links: [
      { href: '/', label: 'Home' },
      { href: '/accommodation', label: 'Explore Accommodation' },
      { href: '/accommodation/search', label: 'Search Results' },
      { href: '/student-housing', label: 'Student Housing & Accommodations' },
      { href: '/how-it-works', label: 'How It Works' },
      { href: '/guarantee', label: 'Kwartier Website Guarantee' },
    ],
  },
  {
    title: 'Landlords, Partners & Company',
    links: [
      { href: '/landlords', label: 'Publish Your Property (Landlords)' },
      { href: '/resources', label: 'Resource Center' },
      { href: '/institutions', label: 'Institutions & Universities' },
      { href: '/partners', label: 'Collaboration & Partner Program Rewards' },
      { href: '/careers', label: 'Join Us / Work With Us' },
      { href: '/about', label: 'About Us & Company Details' },
      { href: '/blog', label: 'Blog & City Guides' },
    ],
  },
  {
    title: 'Support, Legal & Account',
    links: [
      { href: '/help', label: 'Support Center' },
      { href: '/faq', label: 'FAQ' },
      { href: '/contact', label: 'Contact Support' },
      { href: '/legal/terms', label: 'Terms & Conditions' },
      { href: '/legal/privacy', label: 'Privacy Policy' },
      { href: '/legal/cookies', label: 'Cookie Policy' },
      { href: '/legal/cancellation', label: 'Cancellation Policy' },
      { href: '/legal/landlord-terms', label: 'Landlord Terms' },
      { href: '/legal/verification', label: 'Verification Policy' },
      { href: '/login', label: 'Log In' },
      { href: '/register', label: 'Sign Up (Student / Landlord)' },
    ],
  },
];

export default function SiteMapPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-5xl space-y-10">
        <h1 className="text-[36px] text-on-surface sm:text-[44px]">Site Map</h1>
        <div className="grid gap-6 md:grid-cols-3">
          {GROUPS.map((g) => (
            <Card key={g.title} className="p-6">
              <h2 className="font-sans text-[18px] font-medium text-on-surface">{g.title}</h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-secondary hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
