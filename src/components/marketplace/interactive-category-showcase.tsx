'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Check,
  Flame,
  Maximize2,
  Users,
  Wifi,
} from 'lucide-react';
import { MagneticWrap } from '@/components/motion/interactive-effects';
import { SPLINE_EASE } from '@/components/motion/motion-provider';
import type { PropertyType } from '@prisma/client';

const CATEGORIES: {
  value: PropertyType;
  title: string;
  accentWord: string;
  priceRange: string;
  eurRange: string;
  sizeRange: string;
  capacity: string;
  bathLabel: string;
  idealFor: string;
  desc: string;
  image: string;
  secondaryImage: string;
  features: string[];
}[] = [
  {
    value: 'PRIVATE_ROOM',
    title: 'Private',
    accentWord: 'Room',
    priceRange: '1,900 – 2,600 PLN',
    eurRange: '~440 – 600 EUR / mo',
    sizeRange: '12 – 18 m²',
    capacity: '1 student',
    bathLabel: 'Shared bath',
    idealFor: 'Solo exchange & Erasmus+ students',
    desc: 'A quiet, lockable furnished bedroom inside a calm shared student apartment with your own study desk, wardrobe, and full shared kitchen.',
    image:
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1400&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
    features: ['Lockable bedroom door', 'Study desk & ergonomic chair', 'High-speed Wi-Fi', 'Shared equipped kitchen'],
  },
  {
    value: 'STUDIO',
    title: 'Furnished',
    accentWord: 'Studio',
    priceRange: '3,000 – 3,800 PLN',
    eurRange: '~700 – 880 EUR / mo',
    sizeRange: '24 – 34 m²',
    capacity: '1 – 2 tenants',
    bathLabel: 'Private bath',
    idealFor: 'Independent students & couples',
    desc: 'Complete privacy with your own kitchenette, private bathroom, double bed, dining nook, and quiet workspace near Warsaw Metro lines.',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80',
    features: ['Private bathroom', 'Equipped kitchenette', 'Double bed & wardrobe', 'Couples eligible'],
  },
  {
    value: 'APARTMENT',
    title: 'Entire',
    accentWord: 'Apartment',
    priceRange: '4,200 – 5,800 PLN',
    eurRange: '~980 – 1,350 EUR / mo',
    sizeRange: '48 – 72 m²',
    capacity: '2 – 4 tenants',
    bathLabel: '1 – 2 baths',
    idealFor: 'Friends arriving together & postgrads',
    desc: 'Full 1 to 3-bedroom Warsaw apartments featuring a separate living area, full kitchen, washing machine, and bright balcony options.',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
    features: ['Separate living room', 'Full kitchen & washer', 'Central heating', 'Balcony & elevator options'],
  },
  {
    value: 'STUDENT_RESIDENCE',
    title: 'Student',
    accentWord: 'Residence',
    priceRange: '2,600 – 3,400 PLN',
    eurRange: '~600 – 790 EUR / mo',
    sizeRange: '17 – 23 m²',
    capacity: '1 student',
    bathLabel: 'En-suite bath',
    idealFor: 'First-year & international cohorts',
    desc: 'Purpose-built student living with private en-suite rooms, bright co-study lounges, on-site laundry, and 24/7 reception support.',
    image:
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    features: ['Private en-suite bath', '24/7 reception desk', 'Shared co-study lounges', 'Step-free elevator access'],
  },
  {
    value: 'SHARED_ROOM',
    title: 'Shared',
    accentWord: 'Twin Room',
    priceRange: '1,400 – 1,850 PLN',
    eurRange: '~325 – 430 EUR / mo',
    sizeRange: '20 – 26 m²',
    capacity: '2 students',
    bathLabel: 'Shared bath',
    idealFor: 'Budget-conscious exchange students',
    desc: 'Well-organized twin rooms equipped with two separate single beds, two full study desks, storage lockers, and direct tram/metro links.',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
    secondaryImage:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    features: ['Two single beds', 'Two dedicated study desks', 'All bills transparently listed', 'Fast metro connections'],
  },
];

export function InteractiveCategoryShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const active = CATEGORIES[selectedIdx] ?? CATEGORIES[0]!;

  return (
    <div className="space-y-6">
      {/* Top Sleek Pill Switcher */}
      <div
        className="flex flex-wrap items-center gap-2 rounded-[20px] border border-outline bg-canvas p-2"
        role="tablist"
        aria-label="Accommodation types"
      >
        {CATEGORIES.map((cat, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={cat.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIdx(idx)}
              className="relative flex-1 min-w-[140px] rounded-[14px] px-4 py-2.5 text-center text-[13px] font-semibold transition-colors cursor-pointer"
            >
              {isSelected ? (
                <motion.span
                  layoutId="category-top-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-[14px] bg-obsidian shadow-xs"
                />
              ) : null}
              <span className={`relative z-10 ${isSelected ? 'text-white' : 'text-on-surface'}`}>
                {cat.title} {cat.accentWord}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Editorial Gallery + Spec Sheet */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.value}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.36, ease: SPLINE_EASE }}
          className="grid items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Left 7 Columns: 2-Photo Editorial Visual Composition */}
          <div className="relative overflow-hidden rounded-[26px] border border-outline bg-surface lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden lg:h-full lg:min-h-[460px] lg:aspect-auto">
              <Image
                src={active.image}
                alt={`${active.title} ${active.accentWord} in Warsaw`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F14]/70 via-transparent to-transparent"
              />

              {/* Secondary Detail Photo Inset (Desktop) */}
              <div className="hidden sm:block absolute top-4 right-4 h-28 w-40 overflow-hidden rounded-[16px] border-2 border-white/85 shadow-lg">
                <Image
                  src={active.secondaryImage}
                  alt={`${active.title} interior detail`}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>

              {/* Floating Frosted Glass Spec Strip on Bottom */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-white/25 bg-white/92 px-5 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-medium text-secondary">Typical Warsaw rent</p>
                  <p className="tabular-nums text-[19px] font-semibold text-on-surface">
                    {active.priceRange}{' '}
                    <span className="text-[12px] font-normal text-secondary">/ mo</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[12px] font-medium text-on-surface">
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5 text-primary" />
                    {active.sizeRange}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    {active.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Bath className="h-3.5 w-3.5 text-primary" />
                    {active.bathLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Crisp Architectural Spec Sheet */}
          <div className="flex flex-col justify-between rounded-[26px] border border-outline bg-neutral p-6 shadow-[0_16px_45px_rgba(11,15,20,0.05)] sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-[30px] font-semibold leading-tight text-on-surface sm:text-[34px]">
                {active.title}{' '}
                <span className="font-editorial font-normal italic text-primary">
                  {active.accentWord}
                </span>
              </h3>
              <p className="mt-1 text-[13px] font-medium text-secondary">{active.eurRange}</p>

              <p className="mt-4 text-[15px] leading-[24px] text-secondary">{active.desc}</p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {active.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 rounded-xl border border-outline/80 bg-canvas px-3.5 py-2.5 text-[13px] font-medium text-on-surface"
                  >
                    <Check className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl bg-info/60 px-4 py-3 text-[12px] text-on-surface">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <BedDouble className="h-4 w-4 text-primary" />
                  {active.idealFor}
                </span>
                <span className="inline-flex items-center gap-1.5 text-secondary">
                  <Wifi className="h-3.5 w-3.5" /> Wi-Fi
                </span>
                <span className="inline-flex items-center gap-1.5 text-secondary">
                  <Flame className="h-3.5 w-3.5" /> Heating
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-outline pt-5">
              <MagneticWrap>
                <Link
                  href={`/accommodation/search?city=Warsaw&propertyType=${active.value}`}
                  className="light-sweep inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-[13px] font-medium text-white transition-colors hover:bg-primary-hover"
                >
                  <span>
                    Explore {active.title} {active.accentWord}s
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticWrap>

              <Link
                href="/accommodation"
                className="text-[13px] font-medium text-secondary underline underline-offset-4 hover:text-on-surface"
              >
                Compare all
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom 5-Format Visual Mini-Preview Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map((cat, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`group flex items-center gap-3 rounded-[16px] border p-2.5 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-obsidian bg-canvas shadow-xs'
                  : 'border-outline bg-neutral hover:border-on-surface/40'
              }`}
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-surface">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="48px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-on-surface">
                  {cat.title} {cat.accentWord}
                </p>
                <p className="truncate text-[11px] text-secondary">{cat.sizeRange}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
