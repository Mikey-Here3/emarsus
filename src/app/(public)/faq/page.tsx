import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Categorized FAQ for students, landlords, bookings, and verification on ErasmusHousing.org.',
};

const FAQ_CATEGORIES = [
  {
    category: 'Students',
    items: [
      {
        q: 'Do I need an account to browse Warsaw accommodation?',
        a: 'No. You can search, filter, and calculate server-side price estimates without signing in. A Student account is required to submit a booking request or save listings.',
      },
      {
        q: 'Why can’t I see the exact apartment door number on a public listing?',
        a: 'To protect landlord and tenant privacy, public pages show the Warsaw district and approximate area. The full address is shared only after booking confirmation.',
      },
    ],
  },
  {
    category: 'Bookings & Holds',
    items: [
      {
        q: 'Does my booking request block the unit for other students?',
        a: 'No. Requests do not block inventory. Once the landlord accepts, the unit enters a temporary hold (RESERVED_PENDING_PAYMENT) with an expiry deadline so no overlapping booking can be confirmed.',
      },
      {
        q: 'Are live credit card payments active in the Warsaw MVP?',
        a: 'No. Live payment collection, payouts, and custody of deposits are disabled in the initial MVP. Eligible holds use a clearly labelled sandbox demonstration flow.',
      },
    ],
  },
  {
    category: 'Landlords & Verification',
    items: [
      {
        q: 'Can I publish my listing immediately after creating it?',
        a: 'No. Every listing must be reviewed and approved by an ErasmusHousing moderator before appearing on the public marketplace.',
      },
      {
        q: 'Do I need to upload a passport scan or PESEL during MVP onboarding?',
        a: 'No. Per our MVP privacy minimization standard (NFR-021), we do not collect passport scans or PESEL in the initial Warsaw release.',
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-4xl space-y-12">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">FAQ</p>
          <h1 className="mt-2 text-[36px] text-on-surface sm:text-[44px]">
            Frequently asked questions
          </h1>
        </div>

        {FAQ_CATEGORIES.map((group) => (
          <section key={group.category} className="space-y-4">
            <h2 className="font-sans text-[20px] font-medium text-on-surface">{group.category}</h2>
            <div className="space-y-3">
              {group.items.map((item) => (
                <Card key={item.q} className="p-6">
                  <details className="group">
                    <summary className="cursor-pointer list-none font-sans text-[16px] font-medium text-on-surface flex items-center justify-between gap-4">
                      <span>{item.q}</span>
                      <span className="text-primary transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-[14px] leading-[22px] text-secondary">{item.a}</p>
                  </details>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <p className="text-[14px] text-secondary">
          Still have a question?{' '}
          <Link href="/contact" className="font-medium text-on-surface underline">
            Send us a message
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
