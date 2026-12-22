'use client';

import { useMemo, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Calendar, Clock, MapPin, Search, Users } from 'lucide-react';
import { CanvasCurlBackdrop } from '@/components/motion/canvas-curl-backdrop';
import {
  MagneticButton,
  MarkerHighlight,
  MaskRiseText,
  RotatingWord,
  SplitFlapText,
  SpotlightSurface,
  SquiggleUnderline,
} from '@/components/motion/text-effects';
import { getCityConfig, POLAND_CITIES } from '@/modules/locations/catalog';

const STAY_LENGTH_OPTIONS = [
  { value: '3', label: '3 months' },
  { value: '5', label: '5 months' },
  { value: '6', label: '6 months' },
  { value: '10', label: '10 months' },
  { value: '12', label: '12 months' },
];

const HERO_ROTATING_LINES = [
  'Affordable stays.',
  'Cosy spaces.',
  'Unforgettable experiences.',
] as const;

function buildDynamicMoveInMonths(): { value: string; label: string }[] {
  const now = new Date();
  const options: { value: string; label: string }[] = [{ value: '', label: 'Choose month' }];
  const formatter = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

  for (let i = 0; i < 12; i++) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 1));
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    options.push({
      value: `${yyyy}-${mm}-01`,
      label: formatter.format(d),
    });
  }
  return options;
}

/**
 * Upgraded Editorial Hero Section:
 * - Zero floating speech bubbles or decorative clutter.
 * - Curl-noise canvas texture + soft architectural God Rays.
 * - Live Split-Flap destination board synced to selected city.
 * - Mask Rise headline + European Yellow Marker Highlight + Rotating Word + Squiggle Underline.
 * - Spotlight Search Panel + Magnetic "Find my home" primary button.
 * - Clean real photography + first-screen Community invitation.
 */
export function ErasmusHero() {
  const router = useRouter();
  const moveInOptions = useMemo(() => buildDynamicMoveInMonths(), []);

  const [city, setCity] = useState('Warsaw');
  const [district, setDistrict] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [stayLength, setStayLength] = useState('5');

  const activeCity = getCityConfig(city);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (city) qs.set('city', city);
    if (district) qs.set('district', district);
    if (checkIn) qs.set('checkIn', checkIn);
    if (stayLength) qs.set('stayMonths', stayLength);
    router.push(`/accommodation/search?${qs.toString()}`);
  }

  return (
    <section className="relative overflow-hidden border-b border-outline bg-[#F6F4EC] py-10 sm:py-14 lg:py-16">
      <CanvasCurlBackdrop />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Top Editorial Split */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Typography & Interactive Split-Flap */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <SplitFlapText text={`${city} · PL`} />
              <span className="text-[12px] font-medium text-secondary">
                Student accommodation &amp; community
              </span>
            </div>

            <h1 className="font-heading text-[40px] font-bold leading-[1.04] tracking-[-0.03em] text-[#172B4D] sm:text-[56px] lg:text-[62px]">
              <MaskRiseText text="Live the" />{' '}
              <MarkerHighlight>Erasmus</MarkerHighlight>{' '}
              <MaskRiseText text="dream." />
            </h1>

            <p className="mt-4 font-heading text-[20px] font-semibold leading-snug text-[#172B4D] sm:text-[25px]">
              Big adventure ahead. Let&apos;s find you a home.
            </p>

            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-[16px]">
              <RotatingWord
                words={HERO_ROTATING_LINES}
                className="font-semibold text-[#003399]"
              />{' '}
              <SquiggleUnderline color="#286C59" className="font-medium text-[#172B4D]">
                Your room is the beginning of everything.
              </SquiggleUnderline>
            </p>

            {/* First-screen Community Invitation */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/community"
                className="group inline-flex items-center gap-2 rounded-full border border-[#003399]/25 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#003399] shadow-xs transition-all hover:border-[#003399] hover:bg-[#003399] hover:text-white"
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Meet your Erasmus community</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/accommodation"
                className="text-[13px] font-semibold text-[#172B4D] underline decoration-[#286C59]/60 underline-offset-4 transition-colors hover:text-[#286C59]"
              >
                Browse all Warsaw rooms
              </Link>
            </div>
          </div>

          {/* Right Clean Architectural Photography (Zero Floating Clutter) */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-3">
              <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-[22px] border border-white/90 bg-white shadow-[0_18px_45px_rgba(23,43,77,0.1)]">
                <Image
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
                  alt="Sunlit furnished student studio in Warsaw"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative col-span-7 aspect-[16/10] overflow-hidden rounded-[18px] border border-white/90 bg-white shadow-[0_10px_28px_rgba(23,43,77,0.08)]">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80"
                  alt="International students connecting and studying together"
                  fill
                  sizes="(max-width: 1024px) 60vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative col-span-5 aspect-[16/10] overflow-hidden rounded-[18px] border border-white/90 bg-white shadow-[0_10px_28px_rgba(23,43,77,0.08)]">
                <Image
                  src="https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=800&q=80"
                  alt="Warsaw city center streets and architecture"
                  fill
                  sizes="(max-width: 1024px) 40vw, 18vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Spotlight Search Bar */}
        <SpotlightSurface className="mt-10 rounded-[24px] border border-outline bg-white p-4 shadow-[0_16px_44px_rgba(23,43,77,0.08)] sm:p-6">
          <form
            onSubmit={handleSearch}
            className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.9fr_auto] lg:items-end"
          >
            <div>
              <label
                htmlFor="hero-city"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <MapPin className="h-3.5 w-3.5 text-[#003399]" aria-hidden="true" />
                City
              </label>
              <select
                id="hero-city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setDistrict('');
                }}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[14px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none"
              >
                {POLAND_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="hero-district"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <MapPin className="h-3.5 w-3.5 text-[#286C59]" aria-hidden="true" />
                District
              </label>
              <select
                id="hero-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[14px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none"
              >
                <option value="">All districts</option>
                {activeCity.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="hero-movein"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <Calendar className="h-3.5 w-3.5 text-[#003399]" aria-hidden="true" />
                Move-in
              </label>
              <select
                id="hero-movein"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[14px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none"
              >
                {moveInOptions.map((m) => (
                  <option key={m.value || 'any'} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="hero-stay"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <Clock className="h-3.5 w-3.5 text-[#286C59]" aria-hidden="true" />
                Stay length
              </label>
              <select
                id="hero-stay"
                value={stayLength}
                onChange={(e) => setStayLength(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[14px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none"
              >
                {STAY_LENGTH_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <MagneticButton
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#286C59] px-7 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(40,108,89,0.24)] hover:bg-[#1f5546] sm:col-span-2 lg:col-span-1"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Find my home</span>
            </MagneticButton>
          </form>
        </SpotlightSurface>
      </div>
    </section>
  );
}
