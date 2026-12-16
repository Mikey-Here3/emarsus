'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CalendarDays, Globe2, MapPin, Search, Users } from 'lucide-react';
import { CustomDropdown } from '@/components/ui/dropdown';
import { useLanguage } from '@/modules/i18n/language-context';
import {
  CATEGORY_OPTIONS,
  getCityConfig,
  POLAND_CITIES,
} from '@/modules/locations/catalog';
import type { PropertyType } from '@prisma/client';

interface HeroSearchBarProps {
  initialCity?: string;
  initialDistrict?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  initialPropertyType?: PropertyType | '';
  showLocationOptions?: boolean;
}

const MOVE_IN_MONTHS = [
  { value: '2026-09-01', label: 'September 2026', sublabel: 'Autumn semester start' },
  { value: '2026-10-01', label: 'October 2026', sublabel: 'Academic year start' },
  { value: '2026-11-01', label: 'November 2026', sublabel: 'Mid-semester move-in' },
  { value: '2027-01-01', label: 'January 2027', sublabel: 'Winter arrival' },
  { value: '2027-02-01', label: 'February 2027', sublabel: 'Spring semester start' },
];

const STAY_DURATIONS = [
  { value: '1', label: '1 Month', sublabel: 'Short stay' },
  { value: '3', label: '3 Months', sublabel: 'Quarter stay' },
  { value: '5', label: '5 Months', sublabel: 'One semester' },
  { value: '10', label: '10 Months', sublabel: 'Full academic year' },
];

function addMonthsIso(startIso: string, months: number): string {
  const d = new Date(startIso);
  if (Number.isNaN(d.getTime())) return '';
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

/**
 * Wide architectural Search & Location Explorer with clean Month/Year stay period
 * dropdowns, live City -> District updates, and calm editorial category tabs.
 */
export function HeroSearchBar({
  initialCity = 'Warsaw',
  initialDistrict = '',
  initialCheckIn = '2026-10-01',
  initialCheckOut = '',
  initialGuests = 1,
  initialPropertyType = '',
  showLocationOptions = true,
}: HeroSearchBarProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [city, setCity] = useState(initialCity || 'Warsaw');
  const [district, setDistrict] = useState(initialDistrict);
  const [moveInMonth, setMoveInMonth] = useState(initialCheckIn || '2026-10-01');
  const [durationMonths, setDurationMonths] = useState('5');
  const [guests, setGuests] = useState(initialGuests);
  const [propertyType, setPropertyType] = useState<PropertyType | ''>(initialPropertyType);

  const activeCity = getCityConfig(city);

  const cityOptions = POLAND_CITIES.map((c) => ({
    value: c.name,
    label: `${c.name}, Poland`,
    badge: c.status === 'ACTIVE' ? 'Live' : 'Soon',
    sublabel: c.universities[0],
  }));

  const districtOptions = [
    { value: '', label: `${t.allDistricts} (${activeCity.name})` },
    ...activeCity.districts.map((d) => ({ value: d, label: d })),
  ];

  const guestOptions = [1, 2, 3, 4].map((n) => ({
    value: String(n),
    label: `${n} ${n === 1 ? t.studentLabel : t.studentsLabel}`,
  }));

  function handleCityChange(nextCity: string) {
    setCity(nextCity);
    setDistrict('');
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (city.trim()) qs.set('city', city.trim());
    if (district.trim()) qs.set('district', district.trim());
    if (propertyType) qs.set('propertyType', propertyType);
    if (moveInMonth) {
      qs.set('checkIn', moveInMonth);
      qs.set(
        'checkOut',
        initialCheckOut || addMonthsIso(moveInMonth, Number(durationMonths) || 5),
      );
    }
    if (guests > 1) qs.set('guests', String(guests));

    router.push(`/accommodation/search${qs.toString() ? `?${qs.toString()}` : ''}`);
  }

  return (
    <div id="explore-search" className="mx-auto w-full max-w-[1320px]">
      <div className="rounded-[32px] border border-outline bg-neutral p-5 shadow-[0_24px_70px_rgba(17,19,21,0.06)] sm:p-7">
        {/* Top Row: Clean Architectural 5-Column Search Grid */}
        <form
          onSubmit={handleSubmit}
          aria-label="Search student accommodation in Poland"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:items-end"
        >
          {/* City */}
          <div className="lg:col-span-3">
            <span className="mb-1.5 block text-[12px] font-medium text-secondary">
              {t.cityLabel}
            </span>
            <CustomDropdown
              ariaLabel="City in Poland"
              value={city}
              options={cityOptions}
              onChange={handleCityChange}
              icon={<Globe2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
              triggerClassName="h-[54px] rounded-[16px] border border-outline bg-canvas px-4 hover:border-on-surface"
              menuClassName="min-w-[270px]"
            />
          </div>

          {/* District */}
          <div className="lg:col-span-3">
            <span className="mb-1.5 block text-[12px] font-medium text-secondary">
              {t.districtLabel}
            </span>
            <CustomDropdown
              ariaLabel="District"
              value={district}
              options={districtOptions}
              onChange={setDistrict}
              icon={<MapPin className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />}
              triggerClassName="h-[54px] rounded-[16px] border border-outline bg-canvas px-4 hover:border-on-surface"
              menuClassName="min-w-[240px]"
            />
          </div>

          {/* Move-in Month & Year */}
          <div className="lg:col-span-2">
            <span className="mb-1.5 block text-[12px] font-medium text-secondary">
              {t.moveInLabel}
            </span>
            <CustomDropdown
              ariaLabel="Move-in month and year"
              value={moveInMonth}
              options={MOVE_IN_MONTHS}
              onChange={setMoveInMonth}
              icon={<CalendarDays className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />}
              triggerClassName="h-[54px] rounded-[16px] border border-outline bg-canvas px-4 hover:border-on-surface"
              menuClassName="min-w-[230px]"
            />
          </div>

          {/* Stay Duration */}
          <div className="lg:col-span-2">
            <span className="mb-1.5 block text-[12px] font-medium text-secondary">
              {t.stayLengthLabel}
            </span>
            <CustomDropdown
              ariaLabel="Stay length"
              value={durationMonths}
              options={STAY_DURATIONS}
              onChange={setDurationMonths}
              align="right"
              triggerClassName="h-[54px] rounded-[16px] border border-outline bg-canvas px-4 hover:border-on-surface"
              menuClassName="min-w-[210px]"
            />
          </div>

          {/* Tenants + Search Button */}
          <div className="flex items-end gap-2.5 md:col-span-2 lg:col-span-2">
            <div className="w-28 shrink-0 lg:hidden">
              <span className="mb-1.5 block text-[12px] font-medium text-secondary">Tenants</span>
              <CustomDropdown
                ariaLabel="Tenants"
                value={String(guests)}
                options={guestOptions}
                onChange={(v) => setGuests(Number(v))}
                icon={<Users className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />}
                triggerClassName="h-[54px] rounded-[16px] border border-outline bg-canvas px-3"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-obsidian px-6 text-[14px] font-medium text-neutral transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{t.searchButton}</span>
            </button>
          </div>
        </form>

        {/* Bottom Architectural Strip: Categories & Neighborhoods */}
        {showLocationOptions ? (
          <div className="mt-6 flex flex-col gap-4 border-t border-outline pt-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPropertyType('')}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  propertyType === ''
                    ? 'border-obsidian bg-obsidian text-neutral'
                    : 'border-outline bg-canvas text-on-surface hover:border-on-surface'
                }`}
              >
                {t.allTypes}
              </button>
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() =>
                    setPropertyType((prev) => (prev === cat.value ? '' : cat.value))
                  }
                  className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    propertyType === cat.value
                      ? 'border-primary bg-primary text-neutral'
                      : 'border-outline bg-canvas text-on-surface hover:border-on-surface'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeCity.districts.slice(0, 5).map((d) => (
                <Link
                  key={d}
                  href={`/accommodation/search?city=${encodeURIComponent(activeCity.name)}&district=${encodeURIComponent(d)}${propertyType ? `&propertyType=${propertyType}` : ''}`}
                  className="rounded-full bg-surface px-3.5 py-1.5 text-[12px] font-medium text-secondary transition-colors hover:bg-obsidian hover:text-neutral"
                >
                  {d}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
