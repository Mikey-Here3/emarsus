'use client';

import { useMemo, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Calendar, MapPin, Search, Users } from 'lucide-react';
import { CanvasCurlBackdrop } from '@/components/motion/canvas-curl-backdrop';
import {
  MagneticButton,
  MarkerHighlight,
  MaskRiseText,
  SpotlightSurface,
  SquiggleUnderline,
  TypewriterText,
} from '@/components/motion/text-effects';
import { useLanguage } from '@/modules/i18n/language-context';
import { getCityConfig, POLAND_CITIES } from '@/modules/locations/catalog';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function addMonthsIso(months: number): string {
  const d = new Date();
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function ErasmusHero() {
  const router = useRouter();
  const { vb } = useLanguage();

  const typewriterPhrases = useMemo(
    () => [vb.heroRotate1, vb.heroRotate2, vb.heroRotate3] as const,
    [vb.heroRotate1, vb.heroRotate2, vb.heroRotate3],
  );

  const [city, setCity] = useState('Warsaw');
  const [district, setDistrict] = useState('');
  const [checkIn, setCheckIn] = useState(() => addMonthsIso(1));
  const [checkOut, setCheckOut] = useState(() => addMonthsIso(6));

  const activeCity = getCityConfig(city);
  const minDate = useMemo(() => todayIso(), []);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (city) qs.set('city', city);
    if (district) qs.set('district', district);
    if (checkIn) qs.set('checkIn', checkIn);
    if (checkOut) qs.set('checkOut', checkOut);
    router.push(`/accommodation/search?${qs.toString()}`);
  }

  return (
    <section className="relative overflow-hidden border-b border-outline bg-[#F6F4EC] py-8 sm:py-14 lg:py-16">
      <CanvasCurlBackdrop />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Top Editorial Split */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography + Large Student Accommodation & Community Lead + Typewriter */}
          <div className="min-w-0 lg:col-span-7">
            <p className="mb-4 font-heading text-[18px] font-bold tracking-tight text-[#003399] sm:text-[22px]">
              {vb.heroBoardSub}
            </p>

            <h1 className="font-heading text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#172B4D] sm:text-[54px] lg:text-[62px]">
              <MaskRiseText text={vb.heroTitlePrefix} />{' '}
              <MarkerHighlight>{vb.heroTitleHighlight}</MarkerHighlight>{' '}
              {vb.heroTitleSuffix !== '.' ? <MaskRiseText text={vb.heroTitleSuffix} /> : '.'}
            </h1>

            <p className="mt-3.5 font-heading text-[19px] font-semibold leading-snug text-[#172B4D] sm:mt-4 sm:text-[25px]">
              {vb.heroSubheadline}
            </p>

            {/* Live Typewriter Switching One-by-One + Squiggle Underline */}
            <div className="mt-3.5 max-w-xl space-y-1.5 text-[15px] leading-relaxed text-[#475569] sm:text-[17px]">
              <p className="min-h-[28px] font-heading text-[18px] font-semibold text-[#003399] sm:text-[20px]">
                <TypewriterText phrases={typewriterPhrases} />
              </p>
              <p>
                <SquiggleUnderline color="#286C59" className="font-medium text-[#172B4D]">
                  {vb.heroBeginning}
                </SquiggleUnderline>
              </p>
            </div>

            {/* First-screen Erasmus Community Invitation */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7">
              <Link
                href="/community"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#003399]/25 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#003399] shadow-xs transition-all hover:border-[#003399] hover:bg-[#003399] hover:text-white"
              >
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{vb.heroCommunityCta}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Clean Real Photography — Including Joyful Celebrating Student Crowd */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-2.5 sm:gap-3">
              {/* Main Crowd of Happy Students Celebrating Together */}
              <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-[20px] border border-white/90 bg-white shadow-[0_18px_45px_rgba(23,43,77,0.1)] sm:rounded-[22px]">
                <Image
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80"
                  alt="Crowd of joyful Erasmus students cheering and celebrating together"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative col-span-7 aspect-[16/10] overflow-hidden rounded-[16px] border border-white/90 bg-white shadow-[0_10px_28px_rgba(23,43,77,0.08)] sm:rounded-[18px]">
                <Image
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
                  alt="Sunlit furnished student studio in Warsaw"
                  fill
                  sizes="(max-width: 1024px) 60vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative col-span-5 aspect-[16/10] overflow-hidden rounded-[16px] border border-white/90 bg-white shadow-[0_10px_28px_rgba(23,43,77,0.08)] sm:rounded-[18px]">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                  alt="International students connecting on campus"
                  fill
                  sizes="(max-width: 1024px) 40vw, 18vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Spotlight Search Bar — City, District, Calendar Move-in & Calendar Move-out */}
        <SpotlightSurface className="mt-8 rounded-[22px] border border-outline bg-white p-4 shadow-[0_16px_44px_rgba(23,43,77,0.08)] sm:mt-10 sm:rounded-[24px] sm:p-6">
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end"
          >
            <div className="min-w-0">
              <label
                htmlFor="hero-city"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <MapPin className="h-3.5 w-3.5 text-[#003399]" aria-hidden="true" />
                {vb.fieldCity}
              </label>
              <select
                id="hero-city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setDistrict('');
                }}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[16px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none sm:text-[14px]"
              >
                {POLAND_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="hero-district"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <MapPin className="h-3.5 w-3.5 text-[#286C59]" aria-hidden="true" />
                {vb.fieldDistrict}
              </label>
              <select
                id="hero-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[16px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none sm:text-[14px]"
              >
                <option value="">{vb.fieldAllDistricts}</option>
                {activeCity.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Proper Calendar Date Picker for Move-in */}
            <div className="min-w-0">
              <label
                htmlFor="hero-movein"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <Calendar className="h-3.5 w-3.5 text-[#003399]" aria-hidden="true" />
                {vb.fieldMoveIn}
              </label>
              <input
                id="hero-movein"
                type="date"
                min={minDate}
                value={checkIn}
                onChange={(e) => {
                  const nextIn = e.target.value;
                  setCheckIn(nextIn);
                  if (checkOut && nextIn && checkOut <= nextIn) {
                    const d = new Date(nextIn);
                    d.setUTCMonth(d.getUTCMonth() + 4);
                    setCheckOut(d.toISOString().slice(0, 10));
                  }
                }}
                className="mt-1.5 h-12 w-full min-w-0 max-w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3 text-[16px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none sm:px-3.5 sm:text-[14px]"
              />
            </div>

            {/* Proper Calendar Date Picker for Move-out */}
            <div className="min-w-0">
              <label
                htmlFor="hero-moveout"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <Calendar className="h-3.5 w-3.5 text-[#286C59]" aria-hidden="true" />
                Move-out
              </label>
              <input
                id="hero-moveout"
                type="date"
                min={checkIn || minDate}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="mt-1.5 h-12 w-full min-w-0 max-w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3 text-[16px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none sm:px-3.5 sm:text-[14px]"
              />
            </div>

            <MagneticButton
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#286C59] px-7 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(40,108,89,0.24)] hover:bg-[#1f5546] sm:col-span-2 sm:text-[14px] lg:col-span-1 lg:w-auto"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{vb.ctaFindMyHome}</span>
            </MagneticButton>
          </form>
        </SpotlightSurface>
      </div>
    </section>
  );
}
