'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';
import { SPLINE_EASE } from '@/components/motion/motion-provider';

const FORMAT_RATES = [
  { id: 'PRIVATE_ROOM', label: 'Private Room', basePln: 2150, utilitiesPln: 300 },
  { id: 'STUDIO', label: 'Studio', basePln: 3150, utilitiesPln: 420 },
  { id: 'APARTMENT', label: '1-Bed Apartment', basePln: 3750, utilitiesPln: 520 },
  { id: 'STUDENT_RESIDENCE', label: 'Student Residence', basePln: 2650, utilitiesPln: 220 },
  { id: 'SHARED_ROOM', label: 'Shared Room', basePln: 1450, utilitiesPln: 210 },
] as const;

const DISTRICT_MULTIPLIER: Record<string, number> = {
  Śródmieście: 1.12,
  Mokotów: 1.04,
  Wola: 1.0,
  Żoliborz: 1.02,
  Ochota: 0.96,
  'Praga-Północ': 0.91,
};

const EUR_RATE = 4.3;

export function InteractiveBudgetPlanner() {
  const [formatId, setFormatId] = useState<(typeof FORMAT_RATES)[number]['id']>('PRIVATE_ROOM');
  const [district, setDistrict] = useState<string>('Mokotów');
  const [months, setMonths] = useState<number>(5);
  const [currency, setCurrency] = useState<'PLN' | 'EUR'>('PLN');

  const format = FORMAT_RATES.find((f) => f.id === formatId) ?? FORMAT_RATES[0];
  const mult = DISTRICT_MULTIPLIER[district] ?? 1;

  const monthlyRentPln = Math.round((format.basePln * mult) / 50) * 50;
  const monthlyBillsPln = format.utilitiesPln;
  const monthlyTotalPln = monthlyRentPln + monthlyBillsPln;
  const semesterRentPln = monthlyRentPln * months;
  const semesterBillsPln = monthlyBillsPln * months;
  const depositPln = monthlyRentPln;
  const grandTotalPln = semesterRentPln + semesterBillsPln + depositPln;

  const fmt = (pln: number) => {
    if (currency === 'EUR') {
      return `€${Math.round(pln / EUR_RATE).toLocaleString('en-US')}`;
    }
    return `${pln.toLocaleString('pl-PL')} PLN`;
  };

  const rentPct = Math.round((semesterRentPln / grandTotalPln) * 100);
  const billsPct = Math.round((semesterBillsPln / grandTotalPln) * 100);
  const depositPct = 100 - rentPct - billsPct;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Controls */}
      <div className="rounded-[26px] border border-outline bg-neutral p-6 sm:p-8 lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-on-surface">
            <Calculator className="h-4 w-4 text-primary" />
            <span>Interactive Warsaw Stay Estimator</span>
          </div>
          <div className="inline-flex rounded-full border border-outline bg-canvas p-1">
            {(['PLN', 'EUR'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                  currency === curr ? 'bg-obsidian text-white' : 'text-secondary hover:text-on-surface'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* Accommodation Format */}
        <div>
          <span className="block text-[12px] font-semibold uppercase tracking-wider text-muted">
            Accommodation Format
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {FORMAT_RATES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFormatId(f.id)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                  formatId === f.id
                    ? 'bg-obsidian text-white'
                    : 'border border-outline bg-canvas text-on-surface hover:border-obsidian/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* District Selector */}
        <div>
          <span className="block text-[12px] font-semibold uppercase tracking-wider text-muted">
            Warsaw District
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {Object.keys(DISTRICT_MULTIPLIER).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDistrict(d)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                  district === d
                    ? 'bg-primary text-white'
                    : 'border border-outline bg-canvas text-secondary hover:text-on-surface'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Duration Slider */}
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-muted">
              Stay Duration
            </span>
            <span className="font-mono text-[14px] font-semibold text-on-surface">
              {months} {months === 1 ? 'Month' : 'Months'}{' '}
              <span className="text-[12px] font-normal text-muted">
                ({months <= 5 ? 'Semester' : months >= 9 ? 'Academic Year' : 'Extended Stay'})
              </span>
            </span>
          </div>
          <input
            type="range"
            min={3}
            max={12}
            step={1}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            aria-label="Stay duration in months"
            className="mt-3 w-full accent-obsidian cursor-pointer"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
            <span>3 mo</span>
            <span>5 mo (Semester)</span>
            <span>9 mo</span>
            <span>12 mo</span>
          </div>
        </div>
      </div>

      {/* Live Output Card */}
      <div className="flex flex-col justify-between rounded-[26px] border border-outline bg-neutral p-6 sm:p-8 lg:col-span-5">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">
            Estimated Monthly Total
          </p>
          <motion.p
            key={`${monthlyTotalPln}-${currency}`}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: SPLINE_EASE }}
            className="mt-1 font-heading text-[40px] font-semibold tracking-tight text-on-surface tabular-nums"
          >
            {fmt(monthlyTotalPln)}
            <span className="text-[15px] font-normal text-secondary"> / mo</span>
          </motion.p>
          <p className="text-[12px] text-secondary">
            {format.label} in {district}, Warsaw · includes est. electricity, water, heating &amp; Wi-Fi
          </p>

          {/* Animated Visual Cost Ratio Bar */}
          <div className="mt-6">
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface">
              <motion.div
                layout
                style={{ width: `${rentPct}%` }}
                className="h-full bg-obsidian"
                title="Base Rent"
              />
              <motion.div
                layout
                style={{ width: `${billsPct}%` }}
                className="h-full bg-primary"
                title="Utilities & Wi-Fi"
              />
              <motion.div
                layout
                style={{ width: `${depositPct}%` }}
                className="h-full bg-[#9DBAD5]"
                title="Refundable Deposit"
              />
            </div>

            <dl className="mt-5 space-y-2.5 text-[13px] tabular-nums">
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-secondary">
                  <span className="h-2.5 w-2.5 rounded-full bg-obsidian" />
                  Base rent ({months} mo)
                </dt>
                <dd className="font-semibold text-on-surface">{fmt(semesterRentPln)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-secondary">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  Utilities &amp; Wi-Fi ({months} mo)
                </dt>
                <dd className="font-semibold text-on-surface">{fmt(semesterBillsPln)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-secondary">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9DBAD5]" />
                  Refundable security deposit
                </dt>
                <dd className="font-semibold text-on-surface">{fmt(depositPln)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-outline pt-3 text-[14px]">
                <dt className="font-semibold text-on-surface">
                  Full {months}-month plan (incl. deposit)
                </dt>
                <dd className="font-heading text-[18px] font-semibold text-on-surface">
                  {fmt(grandTotalPln)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-outline pt-5">
          <p className="inline-flex items-center gap-1.5 text-[12px] text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Price snapshot locked on booking confirmation — zero surprise hikes.
          </p>
          <Link
            href={`/accommodation/search?district=${encodeURIComponent(district)}&propertyType=${encodeURIComponent(format.id)}&maxPrice=${monthlyRentPln + 500}`}
            className="light-sweep inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-obsidian px-6 text-[13px] font-semibold text-white transition-colors hover:bg-primary"
          >
            <span>Browse matching stays in {district}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
