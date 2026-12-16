import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Join Us — Work With Kwartier',
  description: 'Careers and collaboration opportunities building the next generation of student housing in Poland.',
};

const OPENINGS = [
  { role: 'Warsaw City Operations & Landlord Verification Lead', type: 'Hybrid · Warsaw' },
  { role: 'Full-Stack TypeScript / Next.js Engineer', type: 'Remote · Poland / EU' },
  { role: 'International Student Support Specialist (PL/EN/ES/DE)', type: 'Remote · Poland' },
];

export default function CareersPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-4xl space-y-10">
        <div>
          <h1 className="text-[36px] leading-tight text-on-surface sm:text-[46px]">
            Work with us
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-secondary">
            We are building a transparent, high-trust housing platform for international students
            starting in Poland and expanding across Europe.
          </p>
        </div>

        <div className="space-y-4">
          {OPENINGS.map((job) => (
            <Card key={job.role} className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <h2 className="font-sans text-[17px] font-medium text-on-surface">{job.role}</h2>
                <p className="mt-1 text-[13px] text-secondary">{job.type}</p>
              </div>
              <Link href="/contact">
                <Button variant="secondary" size="sm" className="rounded-full">
                  Apply via Contact
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
