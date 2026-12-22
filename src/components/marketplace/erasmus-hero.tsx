'use client';

import { useMemo, useState, type FormEvent } from 'react';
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
 * Full-Bleed Real Photo Hero matching the client visual reference:
 * - Real student lifestyle photograph (zero decorative blobs, zero gradient text, zero AI badges)
 * - Clean dark-left scrim for crisp white typography readability
 * - ONE glass/elevated search bar ("use glass only once") with Stage-the-Focus ring
 * - Pulse-to-confirm + BlurCrossfadeIcon on Search (Doherty Threshold < 150ms)
 * - Balanced typography (zero orphan words) + subtle bottom-right corner note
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
    <section className="relative min-h-[520px] w-full overflow-hidden bg-[#10233D] sm:min-h-[580px] lg:min-h-[620px]">
      {/* Real Full-Bleed Student Photography */}
      <Image
        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85"
        alt="Smiling international Erasmus students outdoors in Europe"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_25%]"
      />

      {/* Restrained Directional Readability Scrim (Left text stays crisp; right photo stays bright & real) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1D36]/88 via-[#0B1D36]/62 to-[#0B1D36]/18"
      />

      <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1280px] flex-col justify-center px-4 py-12 sm:min-h-[580px] sm:px-8 lg:min-h-[620px]">
        <div className="max-w-[660px]">
          {/* Editorial Italic Accent */}
          <p className="font-editorial text-[22px] italic leading-tight text-[#FFCC00] sm:text-[26px]">
            {vb.heroTitlePrefix} {vb.heroTitleHighlight} {vb.heroTitleSuffix}
          </p>

          {/* Bold White Headline — Text-Balance kills orphan words, zero gradient text */}
          <h1 className="mt-3 font-heading text-[36px] font-bold leading-[1.06] tracking-[-0.025em] text-white text-balance sm:text-[52px] lg:text-[58px]">
            <MaskRiseText text={vb.heroSubheadline} />
          </h1>

          {/* Clear Supporting Line */}
          <p className="mt-4 text-[15px] leading-relaxed text-white/90 text-balance sm:text-[17px]">
            {vb.heroRotate1} {vb.heroRotate2} {vb.heroRotate3}
          </p>

          {/* THE Single Glass Search Pill (Stage the Focus + Fitts's Law + Pulse to Confirm) */}
          <form
            onSubmit={handleSearch}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`mt-7 rounded-2xl border bg-white/95 p-2 shadow-[0_20px_50px_rgba(6,22,48,0.34)] backdrop-blur-md transition-all duration-200 sm:rounded-full ${
              focused ? 'border-[#FFCC00] ring-4 ring-[#FFCC00]/25' : 'border-white/70'
            }`}
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.1fr_1fr_0.9fr_auto] sm:items-center sm:gap-0">
              {/* Where to? */}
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

              {/* When? (Dynamic Move-In Month) */}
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

              {/* Students */}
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

              {/* Single Bold Yellow Search Button */}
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

        {/* Subtle Bottom-Right Corner Editorial Note (Reference Image Detail) */}
        <p className="mt-8 hidden max-w-[230px] self-end text-right font-editorial text-[16px] italic leading-snug text-white/90 drop-shadow-sm lg:block">
          {vb.heroBeginning}
        </p>
      </div>
    </section>
  );
}
