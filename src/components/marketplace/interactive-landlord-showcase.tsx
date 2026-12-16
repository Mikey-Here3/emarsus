'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { CountUpMetric, MagneticWrap, SpotlightCard } from '@/components/motion/interactive-effects';
import { SPLINE_EASE } from '@/components/motion/motion-provider';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/modules/i18n/language-context';

const STUDIO_TABS = [
  { id: 'requests', label: 'Incoming Requests', icon: UserCheck },
  { id: 'calendar', label: 'Unit Calendar', icon: CalendarCheck2 },
  { id: 'pricing', label: 'Pricing & Bills', icon: SlidersHorizontal },
] as const;

export function InteractiveLandlordShowcase() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<(typeof STUDIO_TABS)[number]['id']>('requests');
  const [demoAccepted, setDemoAccepted] = useState(false);

  return (
    <div className="space-y-12">
      {/* Top Asymmetric Editorial Header + Live Factual Metrics */}
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
            {t.landlordHeroTitle}{' '}
            <span className="font-editorial font-normal italic text-primary">
              {t.verifiedStudentsWord}
            </span>{' '}
            {t.inPolandWord}
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-[26px] text-secondary">
            {t.landlordHeroSub}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <MagneticWrap>
              <Link href="/register?role=landlord">
                <Button size="lg" variant="primary" className="light-sweep rounded-full px-7">
                  <span>{t.heroSecondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </MagneticWrap>
            <MagneticWrap>
              <Link href="/partners">
                <Button size="lg" variant="secondary" className="rounded-full bg-neutral px-7">
                  {t.becomePartner}
                </Button>
              </Link>
            </MagneticWrap>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 rounded-[22px] border border-outline bg-neutral p-6 shadow-[0_12px_35px_rgba(11,15,20,0.04)] lg:col-span-5">
          <CountUpMetric target={5} label="Polish Cities" />
          <CountUpMetric target={7} label="Languages" />
          <CountUpMetric target={100} suffix="%" label="Verified" />
        </div>
      </div>

      {/* Main Next-Level Interactive Landlord Studio Preview */}
      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        {/* Left Interactive Studio Preview with Real Photography + Live UI */}
        <div className="flex flex-col overflow-hidden rounded-[26px] border border-outline bg-neutral shadow-[0_24px_65px_rgba(11,15,20,0.06)] lg:col-span-8">
          {/* Interactive Tab Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline bg-canvas px-5 py-4 sm:px-6">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Landlord studio views">
              {STUDIO_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className="relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer"
                  >
                    {selected ? (
                      <motion.span
                        layoutId="landlord-studio-tab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-obsidian"
                      />
                    ) : null}
                    <tab.icon
                      className={`relative z-10 h-3.5 w-3.5 ${
                        selected ? 'text-primary' : 'text-secondary'
                      }`}
                    />
                    <span
                      className={`relative z-10 ${selected ? 'text-white' : 'text-on-surface'}`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-success">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified Host Portal
            </span>
          </div>

          {/* Animated Studio Body */}
          <div className="grid flex-1 items-center gap-6 p-6 sm:grid-cols-12 sm:p-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-surface sm:col-span-5 sm:h-full sm:aspect-auto">
              <Image
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80"
                alt="Warsaw apartment managed on Kwartier"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-neutral/92 p-3 backdrop-blur-md">
                <p className="text-[12px] font-semibold text-on-surface">Mokotów Student Suites</p>
                <p className="text-[11px] text-secondary">3 separately bookable units</p>
              </div>
            </div>

            <div className="sm:col-span-7">
              <AnimatePresence mode="wait">
                {activeTab === 'requests' ? (
                  <motion.div
                    key="requests"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: SPLINE_EASE }}
                    className="space-y-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[12px] font-medium text-primary">New Student Request</p>
                        <h3 className="mt-0.5 text-[20px] font-semibold text-on-surface">
                          Sofia M. · University of Warsaw
                        </h3>
                        <p className="text-[13px] text-secondary">
                          Studio Unit 01 · Oct 2026 – Jan 2027 (1 student)
                        </p>
                      </div>
                      <span className="font-tech rounded-full bg-info px-3 py-1 text-[11px] font-medium text-obsidian">
                        3,200 PLN/mo
                      </span>
                    </div>

                    <div className="rounded-2xl border border-outline bg-canvas p-4 text-[13px] text-secondary">
                      &ldquo;Arriving for Erasmus+ Autumn Semester at UW. Non-smoker, quiet study
                      schedule, university acceptance letter ready.&rdquo;
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDemoAccepted((v) => !v)}
                        className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-medium transition-colors cursor-pointer ${
                          demoAccepted
                            ? 'bg-success text-white'
                            : 'bg-obsidian text-white hover:bg-primary'
                        }`}
                      >
                        <Check className="h-4 w-4" />
                        <span>{demoAccepted ? 'Accepted · 48h Hold Created' : 'Accept & Lock 48h Hold'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDemoAccepted(false)}
                        className="inline-flex h-10 items-center rounded-full border border-outline bg-neutral px-4 text-[13px] font-medium text-secondary hover:border-on-surface hover:text-on-surface cursor-pointer"
                      >
                        Reset preview
                      </button>
                    </div>
                  </motion.div>
                ) : activeTab === 'calendar' ? (
                  <motion.div
                    key="calendar"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: SPLINE_EASE }}
                    className="space-y-3"
                  >
                    <h3 className="text-[19px] font-semibold text-on-surface">
                      Unit-Level Availability Matrix
                    </h3>
                    {[
                      { unit: 'Studio Unit 01', oct: 'Booked', nov: 'Booked', feb: 'Available' },
                      { unit: 'Studio Unit 02', oct: '48h Hold', nov: 'Available', feb: 'Available' },
                      { unit: 'Private Room A', oct: 'Available', nov: 'Available', feb: 'Available' },
                    ].map((row) => (
                      <div
                        key={row.unit}
                        className="grid grid-cols-4 items-center gap-2 rounded-xl border border-outline bg-canvas px-3.5 py-2.5 text-[12px]"
                      >
                        <span className="font-semibold text-on-surface">{row.unit}</span>
                        {[row.oct, row.nov, row.feb].map((st, idx) => (
                          <span
                            key={`${row.unit}-${idx}`}
                            className={`rounded-full px-2 py-0.5 text-center text-[11px] font-medium ${
                              st === 'Booked'
                                ? 'bg-obsidian text-white'
                                : st === '48h Hold'
                                  ? 'bg-primary/15 text-primary'
                                  : 'bg-emerald-50 text-success'
                            }`}
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="pricing"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: SPLINE_EASE }}
                    className="space-y-3"
                  >
                    <h3 className="text-[19px] font-semibold text-on-surface">
                      Transparent Pricing &amp; Rules
                    </h3>
                    <div className="grid grid-cols-2 gap-2.5 text-[13px]">
                      {[
                        { label: 'Monthly Rent', val: '3,200 PLN' },
                        { label: 'Utilities Estimate', val: '450 PLN' },
                        { label: 'Security Deposit', val: '3,200 PLN' },
                        { label: 'Admin Fee', val: '150 PLN' },
                      ].map((p) => (
                        <div
                          key={p.label}
                          className="rounded-xl border border-outline bg-canvas p-3"
                        >
                          <p className="text-[11px] text-muted">{p.label}</p>
                          <p className="font-tech mt-0.5 font-semibold text-on-surface">{p.val}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[12px] text-secondary">
                      Editing future pricing never alters existing confirmed booking price
                      snapshots.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right 3 Crisp Light Spotlight Feature Cards */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          {[
            {
              icon: KeyRound,
              title: 'Multi-Unit Control',
              text: 'List individual rooms, studios, or full flats under one property with separate calendars.',
            },
            {
              icon: ShieldCheck,
              title: 'Private Address Protection',
              text: 'Your exact street address and contact details remain hidden publicly until confirmation.',
            },
            {
              icon: CalendarCheck2,
              title: 'Zero Double-Bookings',
              text: 'Accepting a request atomically locks that unit so overlapping stays are impossible.',
            },
          ].map((f) => (
            <SpotlightCard key={f.title} className="flex-1 rounded-[20px] p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-info text-obsidian">
                  <f.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-on-surface">{f.title}</h3>
                  <p className="mt-1 text-[13px] leading-[20px] text-secondary">{f.text}</p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </div>
  );
}
