import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Resource Center',
  description: 'Checklists, pricing guides, document templates, and hosting tips for students and landlords.',
};

const RESOURCES = [
  {
    group: 'For Students',
    items: [
      { title: 'Arrival Checklist for Warsaw Exchange Students', href: '/blog' },
      { title: 'Required Documents Guide (ID, University Letter, Proof of Income)', href: '/faq' },
      { title: 'How Temporary Booking Holds Work', href: '/how-it-works' },
    ],
  },
  {
    group: 'For Landlords',
    items: [
      { title: 'Structuring Multi-Unit Properties & Room Equipment', href: '/landlords' },
      { title: 'Pricing Rules: Monthly Rent, Utilities, Deposit & Admin Fee', href: '/landlords' },
      { title: 'Provider Verification & Privacy Standards', href: '/legal/verification' },
    ],
  },
];

export default function ResourceCenterPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-5xl space-y-10">
        <div className="max-w-2xl">
          <h1 className="text-[36px] leading-tight text-on-surface sm:text-[46px]">
            Resource Center
          </h1>
          <p className="mt-3 text-[15px] text-secondary">
            Practical playbooks and checklists for smooth mid-term student rentals in Poland.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {RESOURCES.map((section) => (
            <Card key={section.group} className="p-7">
              <h2 className="font-sans text-[20px] font-medium text-on-surface">{section.group}</h2>
              <ul className="mt-4 space-y-3 text-[14px]">
                {section.items.map((item) => (
                  <li key={item.title}>
                    <Link href={item.href} className="text-secondary hover:text-primary underline-offset-4 hover:underline">
                      {item.title}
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
