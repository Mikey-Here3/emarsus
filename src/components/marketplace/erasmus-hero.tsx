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
import { useLanguage } from '@/modules/i18n/language-context';
import { getCityConfig, POLAND_CITIES } from '@/modules/locations/catalog';

const STAY_LENGTH_VALUES = ['3', '5', '6', '10', '12'] as const;

function buildDynamicMoveInMonths(locale: string, chooseLabel: string): { value: string; label: string }[] {
  const now = new Date();
  const options: { value: string; label: string }[] = [{ value: '', label: chooseLabel }];
  const formatter = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' });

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

export function ErasmusHero() {
  const router = useRouter();
  const { lang, vb } = useLanguage();
  const moveInOptions = useMemo(
    () => buildDynamicMoveInMonths(lang, vb.fieldChooseMonth),
    [lang, vb.fieldChooseMonth],
  );

  const rotatingLines = useMemo(
    () => [vb.heroRotate1, vb.heroRotate2, vb.heroRotate3] as const,
    [vb.heroRotate1, vb.heroRotate2, vb.heroRotate3],
  );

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
    <section className="relative overflow-hidden border-b border-outline bg-[#F6F4EC] py-8 sm:py-14 lg:py-16">
      <CanvasCurlBackdrop />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Top Editorial Split */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography & Interactive Split-Flap */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2.5 sm:mb-5 sm:gap-3">
              <SplitFlapText text={`${city} · PL`} />
              <span className="text-[12px] font-medium text-secondary">{vb.heroBoardSub}</span>
            </div>

            <h1 className="font-heading text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#172B4D] sm:text-[54px] lg:text-[62px]">
              <MaskRiseText text={vb.heroTitlePrefix} />{' '}
              <MarkerHighlight>{vb.heroTitleHighlight}</MarkerHighlight>{' '}
              {vb.heroTitleSuffix !== '.' ? <MaskRiseText text={vb.heroTitleSuffix} /> : '.'}
            </h1>

            <p className="mt-3.5 font-heading text-[18px] font-semibold leading-snug text-[#172B4D] sm:mt-4 sm:text-[25px]">
              {vb.heroSubheadline}
            </p>

            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-[16px]">
              <RotatingWord
                words={rotatingLines}
                className="font-semibold text-[#003399]"
              />{' '}
              <SquiggleUnderline color="#286C59" className="font-medium text-[#172B4D]">
                {vb.heroBeginning}
              </SquiggleUnderline>
            </p>

            {/* First-screen Community Invitation */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7 sm:gap-4">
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

              <Link
                href="/accommodation"
                className="text-[13px] font-semibold text-[#172B4D] underline decoration-[#286C59]/60 underline-offset-4 transition-colors hover:text-[#286C59]"
              >
                {vb.heroBrowseWarsaw}
              </Link>
            </div>
          </div>

          {/* Right Clean Architectural Photography */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-2.5 sm:gap-3">
              <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-[20px] border border-white/90 bg-white shadow-[0_18px_45px_rgba(23,43,77,0.1)] sm:rounded-[22px]">
                <Image
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
                  alt="Sunlit furnished student studio in Warsaw"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative col-span-7 aspect-[16/10] overflow-hidden rounded-[16px] border border-white/90 bg-white shadow-[0_10px_28px_rgba(23,43,77,0.08)] sm:rounded-[18px]">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80"
                  alt="International students connecting and studying together"
                  fill
                  sizes="(max-width: 1024px) 60vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative col-span-5 aspect-[16/10] overflow-hidden rounded-[16px] border border-white/90 bg-white shadow-[0_10px_28px_rgba(23,43,77,0.08)] sm:rounded-[18px]">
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

        {/* Full-Width Spotlight Search Bar — Audited for Mobile (16px font prevents iOS zoom, 48px tap targets) */}
        <SpotlightSurface className="mt-8 rounded-[22px] border border-outline bg-white p-4 shadow-[0_16px_44px_rgba(23,43,77,0.08)] sm:mt-10 sm:rounded-[24px] sm:p-6">
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.9fr_auto] lg:items-end"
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

            <div className="min-w-0">
              <label
                htmlFor="hero-movein"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <Calendar className="h-3.5 w-3.5 text-[#003399]" aria-hidden="true" />
                {vb.fieldMoveIn}
              </label>
              <select
                id="hero-movein"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[16px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none sm:text-[14px]"
              >
                {moveInOptions.map((m) => (
                  <option key={m.value || 'any'} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="hero-stay"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted"
              >
                <Clock className="h-3.5 w-3.5 text-[#286C59]" aria-hidden="true" />
                {vb.fieldStayLength}
              </label>
              <select
                id="hero-stay"
                value={stayLength}
                onChange={(e) => setStayLength(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl border border-outline bg-[#F6F4EC]/70 px-3.5 text-[16px] font-medium text-[#172B4D] transition-colors focus:border-[#003399] focus:bg-white focus:outline-none sm:text-[14px]"
              >
                {STAY_LENGTH_VALUES.map((val) => (
                  <option key={val} value={val}>
                    {val} {vb.monthsUnit}
                  </option>
                ))}
              </select>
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
