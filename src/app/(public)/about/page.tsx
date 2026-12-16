import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, Clock, Mail, MapPin, Phone, ShieldCheck, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'About Kwartier — Company Details & Mission',
  description:
    'Learn about Kwartier’s Warsaw-first student accommodation marketplace, our moderation team, and company details.',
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
    bio: 'Leads Kwartier’s unit-level availability engine, privacy-first verification boundaries, and transparent PLN/EUR pricing snapshots.',
  },
  {
    name: 'Zofia Wróbel',
    role: 'Lead Listing Moderator & Host Trust',
    bio: 'Oversees manual landlord onboarding, photo verification, and district accuracy checks before any listing goes live.',
  },
];

export default function AboutPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-5xl space-y-14">
        {/* Hero */}
        <div className="max-w-3xl">
          <Badge variant="info">Warsaw-First Launch · Poland</Badge>
          <h1 className="mt-4 font-heading text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[50px]">
            Built for international students{' '}
            <span className="font-editorial font-normal italic text-primary">
              arriving in Warsaw
            </span>
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-secondary">
            Finding safe accommodation before arriving in a new country shouldn’t mean wiring money
            to unverified social media posts or guessing hidden utility bills. <strong>Kwartier</strong>{' '}
            connects students with manually verified Warsaw landlords and student residences through
            a moderated, transparent booking workflow with unit-level inventory protection.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Users,
              title: 'For Students',
              body: 'Compare verified Warsaw rooms and studios by district, Metro M1/M2 commute, and full itemized cost in PLN or EUR before committing.',
            },
            {
              icon: Building2,
              title: 'For Landlords',
              body: 'Publish moderated properties with separately bookable units, protect your exact street address, and review incoming student requests safely.',
            },
            {
              icon: ShieldCheck,
              title: 'Manual Trust & Moderation',
              body: 'No landlord can self-publish. Our Warsaw operations team reviews host identity, photos, house rules, and transparent bills on every listing.',
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.title} className="p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-info text-obsidian">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-heading text-[19px] font-semibold text-on-surface">
                  {c.title}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-secondary">{c.body}</p>
              </Card>
            );
          })}
        </div>

        {/* Team Section */}
        <section className="space-y-6">
          <div>
            <h2 className="font-heading text-[28px] font-semibold text-on-surface">
              Warsaw Operations &amp; Leadership
            </h2>
            <p className="mt-1 text-[14px] text-secondary">
              A focused local team building reliable student housing infrastructure across Poland.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TEAM.map((member) => (
              <Card key={member.name} className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-obsidian font-heading text-[14px] font-semibold text-white">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <h3 className="mt-4 font-heading text-[17px] font-semibold text-on-surface">
                  {member.name}
                </h3>
                <p className="text-[12px] font-medium text-primary">{member.role}</p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-secondary">{member.bio}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Company Details */}
        <Card className="p-7 sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold text-on-surface">
            Company Details &amp; Warsaw Office
          </h2>
          <div className="mt-5 grid gap-4 text-[14px] text-secondary sm:grid-cols-2">
            <p className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong className="text-on-surface">Kwartier Living Sp. z o.o.</strong> (Warsaw MVP
                Marketplace Operations)
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>ul. Mokotowska 49, 00-542 Warszawa, Poland</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href="mailto:hello@kwartier.eu" className="text-on-surface hover:text-primary underline">
                hello@kwartier.eu
              </a>
            </p>
            <p className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>+48 22 390 14 20 (Mon–Fri, 09:00–18:00 CET)</span>
            </p>
            <p className="flex items-start gap-2.5 sm:col-span-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                Initial launch market: Warsaw, Poland — expanding to Kraków, Wrocław, Gdańsk, and
                Poznań.
              </span>
            </p>
          </div>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Link href="/accommodation">
            <Button size="lg" className="rounded-full">
              Browse Warsaw Places
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="rounded-full">
              Contact Our Team
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
