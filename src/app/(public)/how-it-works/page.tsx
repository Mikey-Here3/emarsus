import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, GraduationCap, KeyRound, ShieldCheck } from 'lucide-react';
import {
  CornerDetails,
  ErasmusLogoMark,
  ScrollMaskReveal,
} from '@/components/motion/ux-interactions';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'How ErasmusHousing Works',
  description:
    'Learn how Students, Landlords, and ErasmusHousing moderation work together for safe student accommodation in Warsaw.',
};

const JOURNEYS = [
  {
    icon: GraduationCap,
    accent: 'bg-[#EAF0F8] text-[#0A3A82]',
    role: '1. Student Journey',
    steps: [
      'Search Warsaw districts by dates, budget (EUR/PLN), room type, and capacity.',
      'Inspect verified host badges, unit amenities, rules, and transparent cost breakdown.',
      'Submit a free booking request (does not block dates prematurely).',
      'When accepted, confirm during the temporary hold window before expiry.',
    ],
  },
  {
    icon: KeyRound,
    accent: 'bg-[#E6F2EE] text-[#286C59]',
    role: '2. Landlord Journey',
    steps: [
      'Register as a landlord and complete manual Warsaw provider verification.',
      'Create properties with separately bookable units, photos, pricing, and availability.',
      'Submit listings for moderation — never self-published without review.',
      'Review student requests and accept (creating a temporary hold) or decline.',
    ],
  },
  {
    icon: ShieldCheck,
    accent: 'bg-[#FFF7D6] text-[#7A5900]',
    role: '3. Moderation & Trust',
    steps: [
      'Review landlord onboarding and non-sensitive verification details privately.',
      'Inspect listing photos, pricing clarity, and privacy redaction before publishing.',
      'Monitor holds, bookings, and support cases with role-separated permissions.',
      'Every sensitive decision is recorded in an immutable audit trail.',
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-[#FAF8F3] py-12 sm:py-16">
      <Container className="space-y-12">
        {/* Top Sky-Blue Editorial Header Card */}
        <div className="relative overflow-hidden rounded-[26px] border border-[#D4E2F4] bg-[#EBF2FB] p-8 text-center sm:p-12">
          <CornerDetails />
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex rounded-full bg-[#DCE9FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A3A82]">
              How ErasmusHousing Works
            </span>
            <h1 className="mt-3 font-heading text-[34px] font-bold leading-[1.08] tracking-tight text-[#172B4D] text-balance sm:text-[46px]">
              From &lsquo;Where to?&rsquo; to &lsquo;I&apos;m home!&rsquo;
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3B4C66] text-balance sm:text-[16px]">
              Transparent workflows for international students, Warsaw landlords, and our moderation
              team — built so every booking is clear, safe, and concurrency-protected.
            </p>
          </div>
        </div>

        {/* 3 Journey Cards */}
        <ScrollMaskReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {JOURNEYS.map((col) => {
              const Icon = col.icon;
              return (
                <Card key={col.role} className="rounded-2xl border-outline bg-neutral p-7 shadow-xs">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${col.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-heading text-[20px] font-bold text-[#172B4D]">
                    {col.role}
                  </h2>
                  <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-secondary">
                    {col.steps.map((s) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#286C59]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </ScrollMaskReveal>

        {/* Unified Deep Blue Closing CTA */}
        <div className="flex flex-col items-start justify-between gap-5 rounded-[22px] bg-[#0A3A82] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9">
          <div className="flex items-center gap-4">
            <ErasmusLogoMark className="h-9 w-9 shrink-0 text-white" />
            <div>
              <p className="font-heading text-[19px] font-bold">
                Ready to start your Warsaw chapter?
              </p>
              <p className="mt-0.5 text-[13px] text-white/80">
                Explore verified student rooms and studios or join the student community.
              </p>
            </div>
          </div>
          <Link
            href="/accommodation"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#FFCC00] px-6 text-[14px] font-bold text-[#172B4D] hover:bg-[#ffd633]"
          >
            <span>Find my home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
