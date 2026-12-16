import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, CalendarCheck2, FileCheck2, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Kwartier Website Guarantee',
  description: 'How Kwartier protects students and landlords with moderation, transparent costs, and booking holds.',
};

export default function GuaranteePage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-5xl space-y-12">
        <div className="max-w-3xl">
          <h1 className="text-[36px] leading-tight text-on-surface sm:text-[46px]">
            The Kwartier Guarantee
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-secondary">
            Every booking on Kwartier is backed by manual moderation, transparent upfront pricing,
            and concurrency-safe inventory protection — giving peace of mind to both students and
            landlords.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {[
            {
              icon: ShieldCheck,
              title: 'Verified Landlords & Moderated Listings',
              body: 'Every property and landlord profile is manually checked by our operations team before going live. Unapproved drafts are never visible publicly.',
            },
            {
              icon: CalendarCheck2,
              title: 'Zero Double-Booking Protection',
              body: 'When a landlord accepts your request, our booking engine locks that exact unit for your temporary hold window so no conflicting stay can override it.',
            },
            {
              icon: FileCheck2,
              title: 'Upfront Bills, Deposit & House Rules',
              body: 'Monthly rent, electricity, water, gas, Wi-Fi, deposit, admin fees, required documents, and cancellation policies are shown before you request.',
            },
            {
              icon: Headphones,
              title: 'Dedicated Operations Support',
              body: 'Students and landlords can open tracked support cases tied directly to a booking, handled by our role-separated Support team.',
            },
          ].map((item) => (
            <Card key={item.title} className="p-7">
              <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <h2 className="mt-4 font-sans text-[19px] font-medium text-on-surface">
                {item.title}
              </h2>
              <p className="mt-2 text-[14px] leading-[22px] text-secondary">{item.body}</p>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/accommodation">
            <Button size="lg" className="rounded-full">
              Browse Verified Homes
            </Button>
          </Link>
          <Link href="/landlords">
            <Button size="lg" variant="secondary" className="rounded-full">
              Guarantee for Landlords
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
