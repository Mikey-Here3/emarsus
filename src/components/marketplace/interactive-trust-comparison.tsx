'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { SPLINE_EASE } from '@/components/motion/motion-provider';

const COMPARISONS = [
  {
    id: 'verification',
    label: 'Host & Listing Check',
    problemTitle: 'Unverified Classifieds & Social Groups',
    problemPoints: [
      'Anonymous accounts posting stolen or outdated interior photos',
      'Fake “reserve by bank transfer” scams targeting arriving Erasmus students',
      'No moderation or accountability before listings appear publicly',
    ],
    kwartierTitle: 'Kwartier Manual Operations Review',
    kwartierPoints: [
      'Every landlord passes contact & Warsaw property authority verification',
      'No landlord can self-publish — moderators inspect every listing first',
      'Private street addresses stay protected until a booking is confirmed',
    ],
  },
  {
    id: 'concurrency',
    label: 'Zero Double-Bookings',
    problemTitle: 'Informal Chat & Spreadsheet Agreements',
    problemPoints: [
      'Landlords promise the same room to three students over WhatsApp',
      'Your dates disappear after you have already booked your flight to Warsaw',
      'Zero formal reservation hold while you review contract terms',
    ],
    kwartierTitle: 'Exclusive Unit-Level Reservation Holds',
    kwartierPoints: [
      'Requests are free and never lock inventory prematurely',
      'Landlord acceptance creates an exclusive configurable 48-hour hold',
      'Server-side interval locks mathematically prevent overlapping stays',
    ],
  },
  {
    id: 'pricing',
    label: 'Transparent Bills & Deposit',
    problemTitle: 'Surprise Utility & Admin Charges',
    problemPoints: [
      'Rent looks low until heating, Wi-Fi, and hidden agency fees appear later',
      'Verbal deposit terms with no written itemized breakdown',
      'Exchange-rate confusion between PLN and EUR at move-in',
    ],
    kwartierTitle: 'Immutable Booking Price Snapshots',
    kwartierPoints: [
      'Monthly rent, utilities, mandatory fees, and deposit itemized upfront',
      'Clear PLN & EUR estimates tailored to your exact move-in and move-out dates',
      'Confirmed bookings store a locked snapshot that later edits cannot alter',
    ],
  },
  {
    id: 'privacy',
    label: 'Student Data Privacy',
    problemTitle: 'Risky Passport & ID Sharing',
    problemPoints: [
      'Strangers asking for passport scans or PESEL numbers over unencrypted chat',
      'No clear GDPR data boundary or audit trail for sensitive documents',
      'Zero structured support if a move-in issue occurs',
    ],
    kwartierTitle: 'Privacy-First Student Protection',
    kwartierPoints: [
      'University acceptance or enrollment confirmation — no passport scans or PESEL in MVP',
      'Dedicated Student & Landlord portals with strict server-side ownership checks',
      'Kwartier Warsaw support team with structured booking timelines',
    ],
  },
] as const;

export function InteractiveTrustComparison() {
  const [activeId, setActiveId] = useState<(typeof COMPARISONS)[number]['id']>('verification');
  const current = COMPARISONS.find((c) => c.id === activeId) ?? COMPARISONS[0];

  return (
    <div className="space-y-7">
      {/* Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {COMPARISONS.map((item) => {
          const active = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-full px-4 py-2.5 text-[13px] font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-obsidian text-white shadow-[0_8px_22px_rgba(11,15,20,0.14)]'
                  : 'border border-outline bg-neutral text-on-surface hover:border-obsidian/40'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Comparison */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: SPLINE_EASE }}
          className="grid gap-5 lg:grid-cols-2"
        >
          {/* Traditional Risk Card */}
          <div className="rounded-[26px] border border-outline bg-[#F8F6F5] p-7 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-1 text-[11px] font-semibold text-error">
              <XCircle className="h-3.5 w-3.5" />
              Typical Rental Risk
            </span>
            <h3 className="mt-4 font-heading text-[22px] font-semibold text-on-surface">
              {current.problemTitle}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {current.problemPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[14px] leading-relaxed text-secondary">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-error/80" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kwartier Standard Card */}
          <div className="rounded-[26px] border border-obsidian/15 bg-neutral p-7 shadow-[0_18px_46px_rgba(11,15,20,0.06)] sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                The Kwartier Standard
              </span>
              <Link
                href="/guarantee"
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-primary hover:underline"
              >
                Read Guarantee
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <h3 className="mt-4 font-heading text-[22px] font-semibold text-on-surface">
              {current.kwartierTitle}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {current.kwartierPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[14px] leading-relaxed text-on-surface">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
