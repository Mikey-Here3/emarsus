import type { Metadata } from 'next';
import Link from 'next/link';
import { ScrollTriggerSection } from '@/components/motion/scroll-trigger-section';
import { SplineEntrance } from '@/components/motion/spline-transition';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'Learn how Students, Landlords, and ErasmusHousing Operations Staff work together for safe student accommodation in Warsaw.',
};

export default function HowItWorksPage() {
  return (
    <div>
      <section className="bg-info py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <SplineEntrance>
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-secondary">
              Three-Role Marketplace Architecture
            </p>
            <h1 className="mt-3 text-[36px] leading-tight text-on-surface sm:text-[48px]">
              How Kwartier works
            </h1>
            <p className="mt-4 text-[16px] text-secondary">
              Transparent workflows for international students, Warsaw landlords, and our moderation
              team — designed so every booking is verified and concurrency-safe.
            </p>
          </SplineEntrance>
        </Container>
      </section>

      <ScrollTriggerSection className="py-16">
        <Container className="space-y-12">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                role: '1. Student Journey',
                steps: [
                  'Search Warsaw districts by dates, budget (PLN/EUR), room type, and capacity.',
                  'Inspect verified host badges, unit amenities, rules, and full price breakdown.',
                  'Submit a free booking request (does not block dates immediately).',
                  'When accepted, confirm during the temporary hold window before expiry.',
                ],
              },
              {
                role: '2. Landlord Journey',
                steps: [
                  'Register as a landlord and complete manual Warsaw provider verification.',
                  'Create properties with separately bookable units, photos, pricing, and availability.',
                  'Submit listings for moderation — never self-published without review.',
                  'Review student requests and accept (creating a temporary hold) or decline.',
                ],
              },
              {
                role: '3. Admin & Moderation',
                steps: [
                  'Review landlord onboarding and non-sensitive verification evidence privately.',
                  'Inspect listing photos, pricing clarity, and privacy redaction before publishing.',
                  'Monitor holds, bookings, and support cases with role-separated permissions.',
                  'Every sensitive decision is recorded in an immutable audit trail.',
                ],
              },
            ].map((col) => (
              <Card key={col.role} data-scroll-item className="p-7">
                <h2 className="font-sans text-[20px] font-medium text-on-surface">{col.role}</h2>
                <ul className="mt-4 space-y-3 text-[14px] leading-[22px] text-secondary">
                  {col.steps.map((s) => (
                    <li key={s} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/accommodation">
              <Button size="lg" variant="primary">
                Explore Warsaw Places
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="secondary">
                Create Student or Landlord Account
              </Button>
            </Link>
          </div>
        </Container>
      </ScrollTriggerSection>
    </div>
  );
}
