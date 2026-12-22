import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, Clock, Mail, MapPin, Phone, ShieldCheck, Users } from 'lucide-react';
import { CornerDetails } from '@/components/motion/ux-interactions';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'About ErasmusHousing — Company Details & Mission',
  description:
    'Learn about ErasmusHousing.org’s Warsaw-first student accommodation marketplace, student community, and moderation team.',
};

const TEAM = [
  {
    name: 'Maja Lewandowska',
    role: 'Co-Founder & Head of Warsaw Operations',
    bio: 'Former international exchange coordinator in Warsaw focused on eliminating rental scams and opaque utility billing for arriving students.',
  },
  {
    name: 'Jakub Kamiński',
    role: 'Co-Founder & Platform Architecture',
    bio: 'Leads ErasmusHousing’s unit-level availability engine, privacy-first verification boundaries, and transparent EUR/PLN pricing snapshots.',
  },
  {
    name: 'Zofia Wróbel',
    role: 'Lead Listing Moderator & Host Trust',
    bio: 'Oversees manual landlord onboarding, photo verification, and district accuracy checks before any listing goes live.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F3] py-12 sm:py-16">
      <Container className="max-w-5xl space-y-12">
        {/* Top Sky-Blue Editorial Hero */}
        <div className="relative overflow-hidden rounded-[26px] border border-[#D4E2F4] bg-[#EBF2FB] p-8 sm:p-12">
          <CornerDetails />
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex rounded-full bg-[#DCE9FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A3A82]">
              Warsaw-First Launch · Poland
            </span>
            <h1 className="mt-3 font-heading text-[34px] font-bold leading-[1.08] text-[#172B4D] text-balance sm:text-[48px]">
              Built for international students arriving in Warsaw
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#3B4C66]">
              Finding safe accommodation before arriving in a new country shouldn’t mean wiring money
              to unverified posts or guessing hidden utility bills. <strong>ErasmusHousing.org</strong>{' '}
              connects students with manually verified Warsaw landlords and a welcoming student
              community through a transparent booking workflow.
            </p>
          </div>
        </div>

        {/* Three Pillars */}
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Users,
              title: 'For Students',
              body: 'Compare verified Warsaw rooms and studios by district, Metro M1/M2 commute, and full itemized cost in EUR or PLN before committing.',
            },
            {
              icon: Building2,
              title: 'For Landlords',
              body: 'Publish moderated properties with separately bookable units, protect your exact street address, and review incoming student requests safely.',
            },
            {
              icon: ShieldCheck,
              title: 'Manual Trust & Moderation',
              body: 'No landlord can self-publish. Our Warsaw operations team reviews host details, photos, house rules, and transparent bills on every listing.',
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.title} className="rounded-2xl border-outline bg-neutral p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0F8] text-[#0A3A82]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-heading text-[18px] font-bold text-[#172B4D]">{c.title}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-secondary">{c.body}</p>
              </Card>
            );
          })}
        </div>

        {/* Team Section */}
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-[26px] font-bold text-[#172B4D]">
              Warsaw Operations &amp; Leadership
            </h2>
            <p className="mt-1 text-[14px] text-secondary">
              A focused local team building reliable student housing infrastructure across Poland.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TEAM.map((member) => (
              <Card key={member.name} className="rounded-2xl border-outline bg-neutral p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A3A82] font-heading text-[14px] font-bold text-white">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <h3 className="mt-4 font-heading text-[17px] font-bold text-[#172B4D]">
                  {member.name}
                </h3>
                <p className="text-[12px] font-semibold text-[#286C59]">{member.role}</p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-secondary">{member.bio}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Company Details */}
        <div className="relative rounded-[26px] border border-[#DCE5DC] bg-[#F1F5F0] p-7 sm:p-8">
          <CornerDetails />
          <div className="relative z-10">
            <h2 className="font-heading text-[22px] font-bold text-[#172B4D]">
              Company Details &amp; Warsaw Office
            </h2>
            <div className="mt-5 grid gap-4 text-[14px] text-secondary sm:grid-cols-2">
              <p className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A3A82]" />
                <span>
                  <strong className="text-[#172B4D]">ErasmusHousing.org</strong> (Independent Warsaw
                  Student Housing Platform)
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A3A82]" />
                <span>ul. Mokotowska 49, 00-542 Warszawa, Poland</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0A3A82]" />
                <a
                  href="mailto:support@erasmushousing.org"
                  className="text-[#0A3A82] hover:underline"
                >
                  support@erasmushousing.org
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0A3A82]" />
                <span>+48 22 390 14 20 (Mon–Fri, 09:00–18:00 CET)</span>
              </p>
              <p className="flex items-start gap-2.5 sm:col-span-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#286C59]" />
                <span>
                  Initial launch market: Warsaw, Poland — independent platform not affiliated with
                  Erasmus+ or ESN.
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/accommodation"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A3A82] px-6 text-[14px] font-semibold text-white hover:bg-[#082d66]"
          >
            <span>Browse Warsaw Places</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-full border border-outline bg-white px-6 text-[14px] font-semibold text-[#172B4D] hover:border-[#0A3A82]"
          >
            Contact Our Team
          </Link>
        </div>
      </Container>
    </div>
  );
}
