import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Become a Partner & Rewards Program',
  description: 'Collaborate with Kwartier as a university, ESN chapter, property agency, or student ambassador.',
};

export default function PartnersPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-5xl space-y-12">
        <div className="max-w-3xl">
          <h1 className="text-[36px] leading-tight text-on-surface sm:text-[46px]">
            Collaborate with Kwartier &amp; earn Partner Program rewards
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-secondary">
            We partner with universities, Erasmus Student Network (ESN) sections, relocation
            advisors, and multi-unit student residences across Poland.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'University & ESN Collaborations',
              body: 'Provide incoming international students with curated verified housing links and dedicated arrival support.',
            },
            {
              title: 'Partner Program Rewards',
              body: 'Earn transparent referral rewards when verified students or landlords join through your partner attribution code (commercial terms finalized per agreement).',
            },
            {
              title: 'Student Residences & Portfolios',
              body: 'Onboard multiple rooms and studios with dedicated moderation priority and unit-level calendar tooling.',
            },
          ].map((p) => (
            <Card key={p.title} className="p-6">
              <h2 className="font-sans text-[18px] font-medium text-on-surface">{p.title}</h2>
              <p className="mt-2.5 text-[14px] leading-[22px] text-secondary">{p.body}</p>
            </Card>
          ))}
        </div>

        <div>
          <Link href="/contact">
            <Button size="lg" className="rounded-full">
              Become a Partner
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
