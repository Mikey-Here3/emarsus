import type { Metadata } from 'next';
import Link from 'next/link';
import { ScrollTriggerSection } from '@/components/motion/scroll-trigger-section';
import { SplineEntrance } from '@/components/motion/spline-transition';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'For Landlords — List Your Warsaw Student Property',
  description:
    'Publish rooms, studios, apartments, and student residences in Warsaw with unit-level availability and request-based booking control.',
};

export default function LandlordsPage() {
  return (
    <div>
      <section className="bg-info py-16 sm:py-24">
        <Container className="max-w-3xl text-center">
          <SplineEntrance>
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-secondary">
              Warsaw Landlords &amp; Student Residences
            </p>
            <h1 className="mt-3 text-[36px] leading-tight text-on-surface sm:text-[50px]">
              Host incoming international students with clarity and control
            </h1>
            <p className="mt-4 text-[16px] text-secondary">
              Manage properties, separately bookable units, availability blocks, PLN/EUR pricing,
              and incoming booking requests from one dedicated Landlord Portal.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/register?role=landlord">
                <Button size="lg">Register as a Landlord</Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-neutral">
                  Talk to our Warsaw team
                </Button>
              </Link>
            </div>
          </SplineEntrance>
        </Container>
      </section>

      <ScrollTriggerSection className="py-16">
        <Container className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Supported Property Types',
              body: 'Private rooms, shared rooms, self-contained studios, full apartments, and student residences in Warsaw.',
            },
            {
              title: 'Manual Provider Verification',
              body: 'Complete a clear onboarding checklist reviewed by our operations staff — no passport scans or PESEL required in MVP.',
            },
            {
              title: 'Unit-Level Inventory',
              body: 'Add multiple rooms or studios under one property, each with independent availability, capacity, and pricing.',
            },
            {
              title: 'Request-Based Decisions',
              body: 'You approve or decline every student request. Accepting places a time-bound hold so double-bookings cannot happen.',
            },
          ].map((item) => (
            <Card key={item.title} data-scroll-item className="p-6">
              <h2 className="font-sans text-[18px] font-medium text-on-surface">{item.title}</h2>
              <p className="mt-2.5 text-[14px] leading-[22px] text-secondary">{item.body}</p>
            </Card>
          ))}
        </Container>
      </ScrollTriggerSection>
    </div>
  );
}
