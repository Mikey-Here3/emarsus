import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Alert } from '@/components/ui/alert';
import { Card, Container } from '@/components/ui/card';

const POLICIES: Record<
  string,
  { title: string; summary: string; sections: { heading: string; body: string }[] }
> = {
  terms: {
    title: 'Terms & Conditions',
    summary: 'Platform terms governing student, landlord, and visitor use of ErasmusHousing.org.',
    sections: [
      {
        heading: '1. Marketplace Scope (Warsaw MVP)',
        body: '[PLACEHOLDER] Final legal wording defining ErasmusHousing.org as an intermediary student accommodation marketplace for Warsaw, Poland will be inserted following Polish/EU legal review.',
      },
      {
        heading: '2. Booking Requests & Temporary Holds',
        body: '[PLACEHOLDER] Final contractual terms covering request submission, landlord acceptance, temporary hold expiry, and tenancy agreements between student and landlord.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy (GDPR)',
    summary: 'How ErasmusHousing.org collects, minimizes, protects, and retains personal data.',
    sections: [
      {
        heading: '1. Data Minimization & Controller Roles',
        body: '[PLACEHOLDER] Controller/processor designations, lawful bases under GDPR, and Warsaw contact details to be completed by qualified legal counsel prior to public launch.',
      },
      {
        heading: '2. Sensitive Identity Documents (MVP Exclusion)',
        body: 'In accordance with SRS NFR-021, ErasmusHousing.org does not collect passport scans or PESEL numbers in the initial Warsaw MVP.',
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    summary: 'Essential session and preference cookies used by ErasmusHousing.org.',
    sections: [
      {
        heading: '1. Strictly Necessary Cookies',
        body: '[PLACEHOLDER] Details of HTTP-only session cookies (`eh_session`) used exclusively for secure authentication and CSRF protection.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation & Refund Policy',
    summary: 'Rules governing cancellation of booking requests, holds, and confirmed stays.',
    sections: [
      {
        heading: '1. Request & Hold Cancellations',
        body: '[PLACEHOLDER] Final cancellation windows, dispute handling, and refund eligibility rules to be finalized with Polish/EU legal advisers before live payments are enabled.',
      },
    ],
  },
  'landlord-terms': {
    title: 'Landlord & Provider Terms',
    summary: 'Obligations for Warsaw landlords and student residences publishing listings.',
    sections: [
      {
        heading: '1. Listing Accuracy & Moderation',
        body: '[PLACEHOLDER] Final provider agreement covering accurate unit descriptions, pricing transparency (PLN/EUR), availability maintenance, and compliance with moderation decisions.',
      },
    ],
  },
  verification: {
    title: 'Provider & Listing Verification Policy',
    summary: 'How ErasmusHousing operations staff manually review providers and listings.',
    sections: [
      {
        heading: '1. Manual Warsaw Verification Checklist',
        body: '[PLACEHOLDER] Documented operations checklist verifying landlord contact details, non-sensitive property management declarations, photo standards, and private address redaction prior to publication.',
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(POLICIES).map((policy) => ({ policy }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ policy: string }>;
}): Promise<Metadata> {
  const { policy } = await params;
  const doc = POLICIES[policy];
  return { title: doc ? `${doc.title} (Draft)` : 'Policy Not Found' };
}

export default async function LegalPolicyPage({
  params,
}: {
  params: Promise<{ policy: string }>;
}) {
  const { policy } = await params;
  const doc = POLICIES[policy];
  if (!doc) notFound();

  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-3xl space-y-8">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">
            Legal &amp; Policy Structure
          </p>
          <h1 className="mt-2 text-[34px] text-on-surface sm:text-[42px]">{doc.title}</h1>
          <p className="mt-2 text-[15px] text-secondary">{doc.summary}</p>
        </div>

        <Alert variant="warning" title="PLACEHOLDER — PENDING LEGAL REVIEW">
          This page provides the approved structural template for {doc.title}. Final legally binding
          policy text must be reviewed and approved by qualified Polish/EU legal advisers before
          production launch.
        </Alert>

        <Card className="p-7 space-y-6">
          {doc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-sans text-[18px] font-medium text-on-surface">{sec.heading}</h2>
              <p className="mt-2 text-[14px] leading-[22px] text-secondary">{sec.body}</p>
            </section>
          ))}
        </Card>

        <div className="flex flex-wrap gap-3 text-[13px] text-secondary">
          {Object.entries(POLICIES).map(([slug, p]) => (
            <Link
              key={slug}
              href={`/legal/${slug}`}
              className={`rounded-full border px-3.5 py-1.5 ${
                slug === policy
                  ? 'border-on-surface bg-on-surface text-neutral'
                  : 'border-outline bg-neutral hover:border-on-surface'
              }`}
            >
              {p.title}
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
