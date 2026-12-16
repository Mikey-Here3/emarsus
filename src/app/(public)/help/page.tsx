import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Help Center',
  description: 'Guidance for students, landlords, booking holds, and verification on ErasmusHousing.org.',
};

const TOPICS = [
  {
    title: 'For Students',
    items: [
      'How to search Warsaw districts and filter by semester dates',
      'Understanding PLN & EUR monthly, nightly, and fixed-stay quotes',
      'What happens after you submit a booking request',
    ],
  },
  {
    title: 'For Landlords',
    items: [
      'Completing manual provider verification in Warsaw',
      'Setting up properties and separately bookable units',
      'Managing availability blocks and responding to requests',
    ],
  },
  {
    title: 'Bookings & Temporary Holds',
    items: [
      'Why requests do not block inventory until landlord acceptance',
      'How temporary reservation holds and automatic expiry work',
      'MVP sandbox payment demonstration vs. future live payments',
    ],
  },
  {
    title: 'Verification & Privacy',
    items: [
      'What our "Verified Host" badge means',
      'Why exact street addresses are hidden on public pages',
      'Why we do not collect passport scans or PESEL in MVP',
    ],
  },
];

export default function HelpPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-5xl space-y-10">
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">
            Help Center
          </p>
          <h1 className="mt-2 text-[36px] text-on-surface sm:text-[44px]">How can we help?</h1>
          <p className="mt-3 text-[15px] text-secondary">
            Find answers about searching in Warsaw, listing properties, temporary booking holds, and
            our verification process.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {TOPICS.map((topic) => (
            <Card key={topic.title} className="p-6">
              <h2 className="font-sans text-[19px] font-medium text-on-surface">{topic.title}</h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-secondary">
                {topic.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/faq">
            <Button size="lg">Browse Categorized FAQ</Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Contact Support
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
