'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { SPLINE_EASE } from '@/components/motion/motion-provider';
import { MagneticWrap } from '@/components/motion/interactive-effects';

const STAGES = [
  {
    id: 'request',
    step: '01',
    shortLabel: 'Free Request',
    title: 'Inspect every detail and send a free request',
    desc: 'Review room equipment, house rules, required documents, and itemized PLN/EUR bills upfront. Sending a request never charges your card or locks dates prematurely.',
    statusLabel: 'Request Sent to Verified Host',
    statusTone: 'bg-info text-obsidian',
    highlights: [
      'Full rent, electricity, water, gas & Wi-Fi breakdown',
      'Zero upfront charge until landlord accepts',
      'Direct delivery to verified Warsaw host',
    ],
  },
  {
    id: 'hold',
    step: '02',
    shortLabel: '48h Exclusive Hold',
    title: 'Host accepts and your unit locks exclusively',
    desc: 'The moment the landlord accepts, our booking engine places an atomic 48-hour hold on your exact room so no overlapping stay can ever take your dates.',
    statusLabel: 'Unit Exclusively Held · 48h Window',
    statusTone: 'bg-primary/12 text-primary',
    highlights: [
      'Database-enforced zero double-booking lock',
      '48-hour window to review contract & confirm',
      'Expired holds release calendar automatically',
    ],
  },
  {
    id: 'confirm',
    step: '03',
    shortLabel: 'Confirmed & Keys',
    title: 'Confirm your stay and unlock the exact address',
    desc: 'Finalize confirmation within your hold window. Your price breakdown is permanently locked, the exact Warsaw street address unlocks privately, and move-in details arrive.',
    statusLabel: 'Booking Confirmed · Protected Stay',
    statusTone: 'bg-emerald-50 text-success',
    highlights: [
      'Immutable price snapshot locked at confirmation',
      'Exact Warsaw street address revealed privately',
      'Backed by Kwartier Guarantee & dedicated support',
    ],
  },
] as const;

const CALENDAR_DAYS = [
  { day: '29', active: false },
  { day: '30', active: false },
  { day: '01', active: true },
  { day: '02', active: true },
  { day: '03', active: true },
  { day: '04', active: true },
  { day: '05', active: true },
  { day: '06', active: true },
  { day: '07', active: true },
  { day: '08', active: true },
  { day: '09', active: true },
  { day: '10', active: true },
  { day: '11', active: true },
  { day: '12', active: true },
];

export function InteractiveBookingShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(47 * 3600 + 58 * 60 + 42);

  // Smooth auto-advance across the 3 booking stages unless user interacts/hovers
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Live ticking 48h hold countdown
  useEffect(() => {
    const tick = window.setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 47 * 3600 + 58 * 60 + 42));
    }, 1000);
    return () => window.clearInterval(tick);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const stage = STAGES[activeIdx] ?? STAGES[0];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-[28px] border border-outline bg-neutral p-5 shadow-[0_24px_70px_rgba(11,15,20,0.06)] sm:p-8 lg:p-10"
    >
      {/* Top Animated 3-Stage Progress Switcher */}
      <div className="grid gap-3 border-b border-outline pb-7 sm:grid-cols-3">
        {STAGES.map((s, idx) => {
          const isActive = idx === activeIdx;
          const isPast = idx < activeIdx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group relative overflow-hidden rounded-[18px] border p-4 text-left transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'border-obsidian bg-canvas shadow-xs'
                  : 'border-outline/80 bg-neutral hover:border-on-surface/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2.5">
                  <span
                    className={`font-tech flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : isPast
                          ? 'bg-obsidian text-white'
                          : 'bg-surface text-secondary'
                    }`}
                  >
                    {isPast ? <Check className="h-3.5 w-3.5" /> : s.step}
                  </span>
                  <span className="text-[14px] font-semibold text-on-surface">{s.shortLabel}</span>
                </span>
                <span className="font-tech text-[11px] text-muted">{s.step}/03</span>
              </div>

              {/* Animated Stage Progress Hairline */}
              <div className="mt-3.5 h-[2.5px] w-full overflow-hidden rounded-full bg-outline/70">
                {isActive ? (
                  <motion.div
                    key={`bar-${activeIdx}-${paused ? 'p' : 'r'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: paused ? 0.3 : 5.5, ease: 'linear' }}
                    className="h-full w-full origin-left bg-primary"
                  />
                ) : isPast ? (
                  <div className="h-full w-full bg-obsidian" />
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split Stage Canvas */}
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Kinetic Stage Narrative */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: SPLINE_EASE }}
            >
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${stage.statusTone}`}
              >
                {activeIdx === 1 ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : activeIdx === 2 ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <CalendarDays className="h-3.5 w-3.5" />
                )}
                {stage.statusLabel}
              </span>

              <h3 className="mt-5 text-[28px] font-semibold leading-[1.15] text-on-surface sm:text-[34px]">
                {stage.title}
              </h3>

              <p className="mt-3.5 text-[15px] leading-[25px] text-secondary">{stage.desc}</p>

              <ul className="mt-6 space-y-3">
                {stage.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-[14px] text-on-surface">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-info text-obsidian">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticWrap>
                  <Link
                    href="/accommodation"
                    className="light-sweep inline-flex h-11 items-center gap-2 rounded-full bg-obsidian px-6 text-[13px] font-medium text-white transition-colors hover:bg-primary"
                  >
                    <span>Try on a Warsaw Listing</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </MagneticWrap>
                <Link
                  href="/how-it-works"
                  className="text-[13px] font-medium text-secondary underline underline-offset-4 hover:text-on-surface"
                >
                  Full booking policy
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Live Animated Booking & Calendar Mockup */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[24px] border border-outline bg-canvas p-5 sm:p-7">
            {/* Property Header Row with Real Photo */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-outline bg-neutral p-4">
              <div className="flex items-center gap-3.5">
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-surface">
                  <Image
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80"
                    alt="Mokotów Warsaw studio"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-on-surface">
                    Bright Student Studio · Unit 01
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[12px] text-secondary">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {activeIdx === 2
                      ? 'ul. Rakowiecka 41, Mokotów (Unlocked)'
                      : 'Mokotów, Warsaw · 6 min to Metro M1'}
                  </p>
                </div>
              </div>
              <div className="text-right tabular-nums">
                <p className="text-[18px] font-semibold text-on-surface">3,200 PLN</p>
                <p className="text-[11px] text-muted">per month</p>
              </div>
            </div>

            {/* Dynamic Stage Visual Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`visual-${stage.id}`}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.35, ease: SPLINE_EASE }}
                className="mt-5 grid gap-4 sm:grid-cols-2"
              >
                {/* Animated Calendar Strip */}
                <div className="rounded-[18px] border border-outline bg-neutral p-4">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-on-surface">October 2026</span>
                    <span
                      className={`font-tech rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                        activeIdx === 0
                          ? 'bg-info text-obsidian'
                          : activeIdx === 1
                            ? 'bg-primary/15 text-primary'
                            : 'bg-emerald-50 text-success'
                      }`}
                    >
                      {activeIdx === 0 ? 'OPEN' : activeIdx === 1 ? '48H LOCK' : 'CONFIRMED'}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-7 gap-1.5 text-center">
                    {CALENDAR_DAYS.map((d, i) => (
                      <motion.div
                        key={d.day}
                        initial={{ scale: 0.9, opacity: 0.6 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.02, duration: 0.25 }}
                        className={`font-tech flex h-8 items-center justify-center rounded-lg text-[11px] font-medium ${
                          !d.active
                            ? 'text-muted/50'
                            : activeIdx === 0
                              ? 'bg-info/75 text-obsidian'
                              : activeIdx === 1
                                ? 'bg-primary text-white shadow-2xs'
                                : 'bg-success text-white shadow-2xs'
                        }`}
                      >
                        {d.day}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Right Dynamic Metric / Countdown / Guarantee Card */}
                <div className="flex flex-col justify-between rounded-[18px] border border-outline bg-neutral p-4">
                  {activeIdx === 0 ? (
                    <>
                      <p className="text-[12px] font-semibold text-on-surface">
                        Transparent Cost Estimate
                      </p>
                      <dl className="mt-3 space-y-2 text-[12px] tabular-nums">
                        <div className="flex justify-between text-secondary">
                          <dt>Monthly rent</dt>
                          <dd className="font-medium text-on-surface">3,200 PLN</dd>
                        </div>
                        <div className="flex justify-between text-secondary">
                          <dt>Bills &amp; Wi-Fi (est.)</dt>
                          <dd className="font-medium text-on-surface">450 PLN</dd>
                        </div>
                        <div className="flex justify-between text-secondary">
                          <dt>Refundable deposit</dt>
                          <dd className="font-medium text-on-surface">3,200 PLN</dd>
                        </div>
                      </dl>
                      <p className="mt-3 rounded-lg bg-canvas px-3 py-1.5 text-[11px] text-secondary">
                        0 PLN charged when sending request
                      </p>
                    </>
                  ) : activeIdx === 1 ? (
                    <>
                      <div className="flex items-center gap-2 text-[12px] font-semibold text-primary">
                        <Clock className="h-4 w-4" />
                        <span>Exclusive Hold Countdown</span>
                      </div>
                      <p className="font-tech my-3 text-[30px] font-semibold tracking-tight text-on-surface tabular-nums">
                        {hours}:{mins}:{secs}
                      </p>
                      <p className="text-[12px] leading-relaxed text-secondary">
                        Competing overlapping requests are automatically blocked while you confirm.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 text-[12px] font-semibold text-success">
                        <ShieldCheck className="h-4 w-4" />
                        <span>Kwartier Guarantee Active</span>
                      </div>
                      <p className="mt-2 text-[15px] font-semibold text-on-surface">
                        Move-in Ready · Warsaw
                      </p>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-secondary">
                        Exact street address unlocked, price snapshot immutable, and host check-in
                        instructions delivered.
                      </p>
                    </>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
