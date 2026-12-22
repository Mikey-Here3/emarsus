'use client';

import { useMemo, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calendar, Clock, MapPin, Search, Users } from 'lucide-react';
import { getCityConfig, POLAND_CITIES } from '@/modules/locations/catalog';

const STAY_LENGTH_OPTIONS = [
  { value: '3', label: '3 months' },
  { value: '5', label: '5 months' },
  { value: '6', label: '6 months' },
  { value: '10', label: '10 months' },
  { value: '12', label: '12 months' },
];

/**
 * Generates current month + next 11 months dynamically so move-in month is NEVER hard-coded to a past month
 * (Visual Brief Page 8 Handoff Checklist).
 */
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
 * Section 02 — Hero (Visual Brief Page 3):
 * - Separate from the European Blue (#003399) header strip
 * - Student lifestyle photo with integrated "HOLA! / BONJOUR! / CIAO!" speech-bubble overlays inside the photo
 * - Exact headline/subheadline/supporting lines
 * - Working search bar (City, District, dynamic Move-in Month, Stay Length, "Find my home" #286C59 CTA)
 * - Clear Community invitation visible on the first screen without crowding the search panel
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
    <section className="bg-canvas py-6 sm:py-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="overflow-hidden rounded-[28px] border border-outline bg-[#EAF0F8] shadow-[0_14px_40px_rgba(23,43,77,0.08)]">
          {/* Top Visual Hero Grid: Copy + Student Photo with Integrated Greeting Speech Bubbles */}
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <h1 className="font-heading text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#172B4D] sm:text-[50px]">
                Live the Erasmus dream.
              </h1>
              <p className="mt-3 font-heading text-[20px] font-semibold leading-snug text-[#172B4D] sm:text-[24px]">
                Big adventure ahead. Let&apos;s find you a home.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#475569] sm:text-[16px]">
                Affordable stays. Cosy spaces. Unforgettable experiences.{' '}
                <span className="font-medium text-[#172B4D]">
                  Your room is the beginning of everything.
                </span>
              </p>

              {/* First-screen Community Invitation (Visual Brief Page 3) */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/community"
                  className="inline-flex items-center gap-2 rounded-full border border-[#003399]/20 bg-white px-4 py-2 text-[13px] font-semibold text-[#003399] shadow-xs transition-colors hover:border-[#003399] hover:bg-[#003399] hover:text-white"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Meet your Erasmus community &amp; find flatmates →</span>
                </Link>
              </div>
            </div>

            {/* Right Student Lifestyle Photo with Integrated Speech Bubbles (HOLA! BONJOUR! CIAO!) */}
            <div className="relative lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                  alt="International Erasmus students smiling and studying together"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                {/* Speech Bubbles Integrated Inside the Photograph */}
                <span className="absolute top-3.5 left-3.5 rounded-full rounded-bl-sm bg-[#FFCC00] px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-[#172B4D] shadow-sm">
                  HOLA!
                </span>
                <span className="absolute top-12 right-3.5 rounded-full rounded-br-sm bg-white/95 px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-[#003399] shadow-sm">
                  BONJOUR!
                </span>
                <span className="absolute bottom-3.5 left-5 rounded-full rounded-tl-sm bg-[#286C59] px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-white shadow-sm">
                  CIAO!
                </span>
              </div>
            </div>
          </div>

          {/* Search Panel Bar */}
          <div className="border-t border-[#DCE4F0] bg-white/95 p-4 sm:px-10 sm:py-6 lg:px-12">
            <form
              onSubmit={handleSearch}
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.9fr_auto] lg:items-end"
            >
              <div>
                <label
                  htmlFor="hero-city"
                  className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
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
                  className="mt-1.5 h-11 w-full rounded-xl border border-outline bg-canvas/60 px-3 text-[14px] font-medium text-on-surface focus:border-[#003399] focus:outline-none"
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
                  className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
                >
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  District
                </label>
                <select
                  id="hero-district"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-outline bg-canvas/60 px-3 text-[14px] font-medium text-on-surface focus:border-[#003399] focus:outline-none"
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
                  className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#003399]" aria-hidden="true" />
                  Move-in
                </label>
                <select
                  id="hero-movein"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-outline bg-canvas/60 px-3 text-[14px] font-medium text-on-surface focus:border-[#003399] focus:outline-none"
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
                  className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
                >
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Stay length
                </label>
                <select
                  id="hero-stay"
                  value={stayLength}
                  onChange={(e) => setStayLength(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-outline bg-canvas/60 px-3 text-[14px] font-medium text-on-surface focus:border-[#003399] focus:outline-none"
                >
                  {STAY_LENGTH_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#286C59] px-6 text-[14px] font-semibold text-white shadow-xs transition-colors hover:bg-[#1f5546] sm:col-span-2 lg:col-span-1 cursor-pointer"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Find my home</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
