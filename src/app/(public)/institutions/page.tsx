import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';
import { POLAND_CITIES } from '@/modules/locations/catalog';

export const metadata: Metadata = {
  title: 'Universities & Institutions',
  description: 'Partnering with Polish universities, Erasmus+ offices, and ESN chapters for verified student housing.',
};

export default function InstitutionsPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-5xl space-y-12">
        <div className="max-w-3xl">
          <h1 className="text-[36px] leading-tight text-on-surface sm:text-[46px]">
            Trusted housing support for Polish universities &amp; international offices
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-secondary">
            We help Erasmus+ coordinators, student unions, and mobility offices guide incoming
            students toward manually verified rooms, studios, and residences near campus.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact">
              <Button size="lg" className="rounded-full">
                Contact University Partnerships
              </Button>
            </Link>
            <Link href="/partners">
              <Button size="lg" variant="secondary" className="rounded-full">
                Partner Program &amp; Rewards
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POLAND_CITIES.map((city) => (
            <Card key={city.slug} className="p-6">
              <h2 className="font-sans text-[18px] font-medium text-on-surface">
                {city.name} Campuses
              </h2>
              <ul className="mt-3 space-y-1.5 text-[14px] text-secondary">
                {city.universities.map((u) => (
                  <li key={u}>• {u}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
