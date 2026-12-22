import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, CalendarCheck2, DoorOpen, ShieldCheck } from 'lucide-react';
import { CornerDetails, ScrollMaskReveal } from '@/components/motion/ux-interactions';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'For Landlords — List Your Warsaw Student Property',
  description:
    'Publish rooms, studios, apartments, and student residences in Warsaw with unit-level availability and request-based booking control.',
};

const FEATURES = [
  {
    icon: Building2,
    title: 'Supported Property Types',
    body: 'Private rooms, shared rooms, self-contained studios, full apartments, and student residences in Warsaw.',
  },
  {
    icon: ShieldCheck,
    title: 'Manual Provider Verification',
    body: 'Complete a clear onboarding checklist reviewed by our operations staff — no passport scans or PESEL required in MVP.',
  },
  {
    icon: DoorOpen,
    title: 'Unit-Level Inventory',
    body: 'Add multiple rooms or studios under one property, each with independent availability, capacity, and pricing.',
  },
  {
    icon: CalendarCheck2,
    title: 'Request-Based Decisions',
    body: 'You approve or decline every student request. Accepting places a time-bound hold so double-bookings cannot happen.',
  },
];

export default function LandlordsPage() {
  return (
    <div className="bg-[#FAF8F3] py-12 sm:py-16">
      <Container className="space-y-12">
        {/* Top Deep Blue Landlord Hero Card */}
        <div className="relative overflow-hidden rounded-[26px] bg-[#0A3A82] p-8 text-white shadow-[0_16px_44px_rgba(10,58,130,0.2)] sm:p-12">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#FFCC00]">
              Warsaw Landlords &amp; Student Residences
            </span>
            <h1 className="mt-4 font-heading text-[34px] font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-[48px]">
              Host incoming international students with clarity and control
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85 sm:text-[16px]">
              Manage properties, separately bookable units, availability blocks, EUR/PLN pricing,
              and incoming booking requests from one dedicated Landlord Portal.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/register?role=landlord"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#FFCC00] px-6 text-[14px] font-bold text-[#172B4D] transition-colors hover:bg-[#ffd633]"
              >
                <span>Register as a Landlord</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-full border border-white/30 bg-white/10 px-6 text-[14px] font-semibold text-white transition-colors hover:bg-white/20"
              >
                Talk to our Warsaw team
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Landlord Pillars */}
        <ScrollMaskReveal>
          <div className="relative rounded-[26px] border border-[#DCE5DC] bg-[#F1F5F0] p-6 sm:p-9">
            <CornerDetails />
            <div className="relative z-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="rounded-2xl border-outline bg-neutral p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F2EE] text-[#286C59]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 font-heading text-[17px] font-bold text-[#172B4D]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-secondary">{item.body}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </ScrollMaskReveal>
      </Container>
    </div>
  );
}
