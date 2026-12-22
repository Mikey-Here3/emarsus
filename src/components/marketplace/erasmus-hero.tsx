'use client';

import { useMemo, useState, type FormEvent, type MouseEvent } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Calendar, Check, MapPin, Search, Users } from 'lucide-react';
import { MaskRiseText } from '@/components/motion/text-effects';
import { BlurCrossfadeIcon } from '@/components/motion/ux-interactions';
import { useLanguage } from '@/modules/i18n/language-context';
import { POLAND_CITIES } from '@/modules/locations/catalog';

function buildDynamicMoveInMonths(
  locale: string,
  chooseLabel: string,
): { value: string; label: string }[] {
  const now = new Date();
  const options: { value: string; label: string }[] = [{ value: '', label: chooseLabel }];
  const formatter = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' });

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
 * Creative Editorial Warsaw Hero Banner:
 * - Full-bleed golden-hour Warsaw Old Town backdrop with restrained readability scrim.
 * - Right side: tactile, pointer-reactive layered gallery frames (real student life + sunlit Warsaw room)
 *   with crisp white editorial matting and subtle European Yellow (#FFCC00) framing.
 * - Left side: balanced white/yellow typography + ONE glass search pill with Stage-the-Focus,
 *   Pulse-to-Confirm, and BlurCrossfadeIcon.
 */
export function ErasmusHero() {
  const router = useRouter();
  const { lang, vb } = useLanguage();
  const moveInOptions = useMemo(
    () => buildDynamicMoveInMonths(lang, vb.fieldChooseMonth),
    [lang, vb.fieldChooseMonth],
  );

  const [city, setCity] = useState('Warsaw');
  const [checkIn, setCheckIn] = useState('');
  const [guests, setGuests] = useState('1');
  const [focused, setFocused] = useState(false);
  const [confirmPulse, setConfirmPulse] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 12, y: ny * 8 });
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    setConfirmPulse(true);
    const qs = new URLSearchParams();
    if (city) qs.set('city', city);
    if (checkIn) qs.set('checkIn', checkIn);
    if (guests) qs.set('guests', guests);
    window.setTimeout(() => {
      router.push(`/accommodation/search?${qs.toString()}`);
    }, 120);
  }

  return (
    <section
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-[560px] w-full overflow-hidden bg-[#0A2558] sm:min-h-[600px] lg:min-h-[640px]"
    >
      {/* Full-Bleed Sunlit Warsaw Skyline Backdrop */}
      <Image
        src="https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=1920&q=85"
        alt="Golden-hour view of historic Warsaw architecture"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-[1.03] transition-transform duration-700 ease-out"
        style={{
          transform: `scale(1.04) translate3d(${-parallax.x * 0.4}px, ${-parallax.y * 0.4}px, 0)`,
        }}
      />

      {/* Clean Directional Readability Scrim (Crisp left contrast, warm open right vista) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071D46]/92 via-[#0A2B66]/76 to-[#0A2B66]/42"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071D46]/55 via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[560px] max-w-[1280px] items-center px-4 py-12 sm:min-h-[600px] sm:px-8 lg:min-h-[640px]">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Copy + Single Glass Search Pill */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-editorial text-[22px] italic leading-tight text-[#FFCC00] sm:text-[26px]">
              {vb.heroTitlePrefix} {vb.heroTitleHighlight} {vb.heroTitleSuffix}
            </p>

            <h1 className="mt-3 font-heading text-[36px] font-bold leading-[1.06] tracking-[-0.025em] text-white text-balance sm:text-[50px] lg:text-[56px]">
              <MaskRiseText text={vb.heroSubheadline} />
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/90 text-balance sm:text-[17px]">
              {vb.heroRotate1} {vb.heroRotate2} {vb.heroRotate3}
            </p>

            {/* THE Single Glass Search Pill */}
            <form
              onSubmit={handleSearch}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className={`mt-7 rounded-2xl border bg-white/95 p-2 shadow-[0_22px_54px_rgba(4,16,40,0.38)] backdrop-blur-md transition-all duration-200 sm:rounded-full ${
                focused ? 'border-[#FFCC00] ring-4 ring-[#FFCC00]/25' : 'border-white/75'
              }`}
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.1fr_1fr_0.9fr_auto] sm:items-center sm:gap-0">
                <div className="flex min-w-0 items-center gap-2 px-3 py-1 sm:border-r sm:border-outline">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0A3A82]" aria-hidden="true" />
                  <select
                    aria-label={vb.fieldCity}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-10 w-full min-w-0 bg-transparent text-[16px] font-medium text-[#172B4D] focus:outline-none sm:text-[14px]"
                  >
                    {POLAND_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}, Poland
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex min-w-0 items-center gap-2 px-3 py-1 sm:border-r sm:border-outline">
                  <Calendar className="h-4 w-4 shrink-0 text-[#0A3A82]" aria-hidden="true" />
                  <select
                    aria-label={vb.fieldMoveIn}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="h-10 w-full min-w-0 bg-transparent text-[16px] font-medium text-[#172B4D] focus:outline-none sm:text-[14px]"
                  >
                    {moveInOptions.map((m) => (
                      <option key={m.value || 'any'} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex min-w-0 items-center gap-2 px-3 py-1">
                  <Users className="h-4 w-4 shrink-0 text-[#0A3A82]" aria-hidden="true" />
                  <select
                    aria-label="Students"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="h-10 w-full min-w-0 bg-transparent text-[16px] font-medium text-[#172B4D] focus:outline-none sm:text-[14px]"
                  >
                    <option value="1">1 Student</option>
                    <option value="2">2 Students</option>
                    <option value="3">3+ Students</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FFCC00] px-6 text-[15px] font-bold text-[#172B4D] transition-all duration-150 hover:bg-[#ffd633] active:scale-[0.97] sm:h-11 sm:w-auto sm:rounded-full sm:text-[14px] cursor-pointer ${
                    confirmPulse ? 'scale-[0.97] ring-4 ring-[#FFCC00]/50' : ''
                  }`}
                >
                  <BlurCrossfadeIcon
                    active={confirmPulse}
                    inactiveIcon={<Search className="h-4 w-4" aria-hidden="true" />}
                    activeIcon={<Check className="h-4 w-4 text-[#286C59]" aria-hidden="true" />}
                  />
                  <span>{vb.ctaFindMyHome}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right: Creative Layered Editorial Gallery Frames (Student Life + Furnished Warsaw Room) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative mx-auto h-[440px] w-full max-w-[460px]">
              {/* Subtle Yellow Architectural Corner Offset Frame */}
              <div
                aria-hidden="true"
                className="absolute top-2 right-0 h-[320px] w-[340px] rounded-[24px] border-2 border-[#FFCC00]/65"
                style={{
                  transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
                }}
              />

              {/* Primary Frame: International Erasmus Students in Warm Daylight */}
              <div
                className="absolute top-6 right-4 h-[320px] w-[340px] overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-[0_26px_60px_rgba(4,16,40,0.45)] transition-transform duration-300 ease-out"
                style={{
                  transform: `rotate(1.4deg) translate3d(${parallax.x * 0.8}px, ${parallax.y * 0.8}px, 0)`,
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85"
                  alt="International Erasmus students smiling together in golden afternoon light"
                  fill
                  sizes="340px"
                  className="object-cover"
                />
              </div>

              {/* Secondary Overlapping Frame: Sunlit Furnished Warsaw Student Studio */}
              <div
                className="absolute bottom-2 left-0 w-[235px] overflow-hidden rounded-[18px] border-[4px] border-white bg-white shadow-[0_22px_50px_rgba(4,16,40,0.42)] transition-transform duration-300 ease-out"
                style={{
                  transform: `rotate(-2deg) translate3d(${-parallax.x * 0.9}px, ${-parallax.y * 0.9}px, 0)`,
                }}
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=85"
                    alt="Bright furnished student room in Warsaw"
                    fill
                    sizes="235px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between bg-white px-3 py-2 text-[11px] font-semibold text-[#172B4D]">
                  <span>Mokotów · Warsaw</span>
                  <span className="text-[#286C59]">Student studio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
