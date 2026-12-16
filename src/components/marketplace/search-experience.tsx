'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowUpDown,
  CalendarDays,
  CheckCircle2,
  Globe2,
  LayoutGrid,
  List,
  MapPin,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { ListingCard } from '@/components/marketplace/listing-card';
import { Button } from '@/components/ui/button';
import { CustomDropdown } from '@/components/ui/dropdown';
import { EmptyState } from '@/components/ui/empty-state';
import {
  PROPERTY_TYPE_LABELS,
  type ListingSearchParams,
  type ListingSearchResult,
} from '@/modules/listings/types';
import { CATEGORY_OPTIONS, getCityConfig, POLAND_CITIES } from '@/modules/locations/catalog';
import { useLanguage } from '@/modules/i18n/language-context';

interface SearchExperienceProps {
  basePath: '/accommodation' | '/accommodation/search';
  params: ListingSearchParams;
  result: ListingSearchResult;
}

const AMENITY_CHIPS = [
  { code: 'wifi', label: 'Wi-Fi' },
  { code: 'desk', label: 'Study Desk' },
  { code: 'kitchen', label: 'Kitchen' },
  { code: 'washer', label: 'Washer' },
  { code: 'elevator', label: 'Elevator' },
  { code: 'transit', label: 'Near Metro' },
] as const;

const MOVE_IN_OPTIONS = [
  { value: '', label: 'Any move-in date' },
  { value: '2026-09-01', label: 'September 2026', sublabel: 'Autumn semester' },
  { value: '2026-10-01', label: 'October 2026', sublabel: 'Academic year start' },
  { value: '2026-11-01', label: 'November 2026', sublabel: 'Mid-semester' },
  { value: '2027-02-01', label: 'February 2027', sublabel: 'Spring semester' },
];

const STAY_LENGTH_OPTIONS = [
  { value: '', label: 'Flexible stay' },
  { value: '1', label: '1 Month' },
  { value: '3', label: '3 Months' },
  { value: '5', label: '5 Months (Semester)' },
  { value: '10', label: '10 Months (Year)' },
];

const BUDGET_PRESETS = [
  { label: 'Under 2,000', min: '', max: '2000' },
  { label: '2,000 – 3,500', min: '2000', max: '3500' },
  { label: '3,500+', min: '3500', max: '' },
];

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
];

function addMonthsIso(startIso: string, months: number): string {
  const d = new Date(startIso);
  if (Number.isNaN(d.getTime())) return '';
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function SearchExperience({ basePath, params, result }: SearchExperienceProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [city, setCity] = useState(params.city ?? 'Warsaw');
  const [district, setDistrict] = useState(params.district ?? '');
  const [q, setQ] = useState(params.q ?? '');
  const [checkIn, setCheckIn] = useState(params.checkIn ?? '');
  const [stayMonths, setStayMonths] = useState('');
  const [guests, setGuests] = useState(params.guests ? String(params.guests) : '');
  const [propertyType, setPropertyType] = useState<string>(params.propertyType ?? '');
  const [amenity, setAmenity] = useState<string>(params.amenity ?? '');
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(Boolean(params.verifiedOnly));
  const [currency, setCurrency] = useState<string>(params.currency ?? '');
  const [minPrice, setMinPrice] = useState(params.minPrice !== undefined ? String(params.minPrice) : '');
  const [maxPrice, setMaxPrice] = useState(params.maxPrice !== undefined ? String(params.maxPrice) : '');
  const [sort, setSort] = useState<string>(params.sort ?? 'recommended');

  useEffect(() => {
    setCity(params.city ?? 'Warsaw');
    setDistrict(params.district ?? '');
    setQ(params.q ?? '');
    setCheckIn(params.checkIn ?? '');
    setGuests(params.guests ? String(params.guests) : '');
    setPropertyType(params.propertyType ?? '');
    setAmenity(params.amenity ?? '');
    setVerifiedOnly(Boolean(params.verifiedOnly));
    setCurrency(params.currency ?? '');
    setMinPrice(params.minPrice !== undefined ? String(params.minPrice) : '');
    setMaxPrice(params.maxPrice !== undefined ? String(params.maxPrice) : '');
    setSort(params.sort ?? 'recommended');
  }, [params]);

  const activeCity = getCityConfig(city);

  const cityOptions = POLAND_CITIES.map((c) => ({
    value: c.name,
    label: `${c.name}, Poland`,
    badge: c.status === 'ACTIVE' ? 'Live' : 'Soon',
  }));

  const districtOptions = [
    { value: '', label: `All ${activeCity.name} districts` },
    ...activeCity.districts.map((d) => ({ value: d, label: d })),
  ];

  const guestOptions = [
    { value: '', label: 'Any capacity' },
    { value: '1', label: '1+ tenant' },
    { value: '2', label: '2+ tenants' },
    { value: '3', label: '3+ tenants' },
  ];

  function pushFilters(overrides?: Partial<Record<string, string | undefined>>) {
    const computedCheckOut =
      checkIn && stayMonths ? addMonthsIso(checkIn, Number(stayMonths)) : undefined;

    const state: Record<string, string | undefined> = {
      city: city || undefined,
      district: district || undefined,
      q: q || undefined,
      checkIn: checkIn || undefined,
      checkOut: computedCheckOut || undefined,
      guests: guests || undefined,
      propertyType: propertyType || undefined,
      amenity: amenity || undefined,
      verifiedOnly: verifiedOnly ? 'true' : undefined,
      currency: currency || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
      sort: sort !== 'recommended' ? sort : undefined,
      page: undefined,
      ...overrides,
    };

    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(state)) {
      if (v) qs.set(k, v);
    }
    setMobileFiltersOpen(false);
    router.push(`${basePath}${qs.toString() ? `?${qs.toString()}` : ''}`);
  }

  function clearAll() {
    setCity('Warsaw');
    setDistrict('');
    setQ('');
    setCheckIn('');
    setStayMonths('');
    setGuests('');
    setPropertyType('');
    setAmenity('');
    setVerifiedOnly(false);
    setCurrency('');
    setMinPrice('');
    setMaxPrice('');
    setSort('recommended');
    setMobileFiltersOpen(false);
    router.push(basePath);
  }

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (params.district)
    activeChips.push({
      label: `District: ${params.district}`,
      onRemove: () => pushFilters({ district: undefined }),
    });
  if (params.q)
    activeChips.push({
      label: `Search: "${params.q}"`,
      onRemove: () => pushFilters({ q: undefined }),
    });
  if (params.propertyType)
    activeChips.push({
      label: PROPERTY_TYPE_LABELS[params.propertyType],
      onRemove: () => pushFilters({ propertyType: undefined }),
    });
  if (params.amenity)
    activeChips.push({
      label: `Amenity: ${AMENITY_CHIPS.find((a) => a.code === params.amenity)?.label ?? params.amenity}`,
      onRemove: () => pushFilters({ amenity: undefined }),
    });
  if (params.verifiedOnly)
    activeChips.push({
      label: 'Verified hosts only',
      onRemove: () => pushFilters({ verifiedOnly: undefined }),
    });
  if (params.guests)
    activeChips.push({
      label: `${params.guests}+ tenants`,
      onRemove: () => pushFilters({ guests: undefined }),
    });
  if (params.currency)
    activeChips.push({
      label: `Currency: ${params.currency}`,
      onRemove: () => pushFilters({ currency: undefined }),
    });
  if (params.minPrice !== undefined)
    activeChips.push({
      label: `Min ${params.minPrice}`,
      onRemove: () => pushFilters({ minPrice: undefined }),
    });
  if (params.maxPrice !== undefined)
    activeChips.push({
      label: `Max ${params.maxPrice}`,
      onRemove: () => pushFilters({ maxPrice: undefined }),
    });
  if (params.checkIn)
    activeChips.push({
      label: `Move-in: ${params.checkIn}`,
      onRemove: () => pushFilters({ checkIn: undefined, checkOut: undefined }),
    });

  const filterFields = (
    <div className="space-y-5">
      {/* Keyword Search */}
      <div>
        <label htmlFor="filter-q" className="block text-[12px] font-semibold text-secondary">
          Keyword or University
        </label>
        <div className="relative mt-1.5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="filter-q"
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') pushFilters();
            }}
            placeholder="SGH, Metro M1, balcony..."
            className="h-10 w-full rounded-[12px] border border-outline bg-canvas pr-3.5 pl-10 text-[13px] text-on-surface placeholder:text-muted transition-colors focus:border-obsidian focus:bg-neutral focus:outline-none"
          />
        </div>
      </div>

      {/* City & District */}
      <div className="space-y-3">
        <div>
          <span className="mb-1 block text-[12px] font-semibold text-secondary">
            City in Poland
          </span>
          <CustomDropdown
            ariaLabel="City in Poland"
            value={city}
            options={cityOptions}
            onChange={(val) => {
              setCity(val);
              setDistrict('');
            }}
            icon={<Globe2 className="h-4 w-4 shrink-0 text-primary" />}
            triggerClassName="h-10 rounded-[12px] border border-outline bg-canvas px-3.5 hover:border-on-surface"
          />
        </div>

        <div>
          <span className="mb-1 block text-[12px] font-semibold text-secondary">Neighborhood</span>
          <CustomDropdown
            ariaLabel="Neighborhood"
            value={district}
            options={districtOptions}
            onChange={setDistrict}
            icon={<MapPin className="h-4 w-4 shrink-0 text-secondary" />}
            triggerClassName="h-10 rounded-[12px] border border-outline bg-canvas px-3.5 hover:border-on-surface"
          />
        </div>
      </div>

      {/* Move-in Month, Stay Length & Capacity */}
      <div className="space-y-3">
        <div>
          <span className="mb-1 block text-[12px] font-semibold text-secondary">Move-in Month</span>
          <CustomDropdown
            ariaLabel="Move-in month"
            value={checkIn}
            options={MOVE_IN_OPTIONS}
            onChange={setCheckIn}
            icon={<CalendarDays className="h-4 w-4 shrink-0 text-secondary" />}
            triggerClassName="h-10 rounded-[12px] border border-outline bg-canvas px-3.5 hover:border-on-surface"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <span className="mb-1 block text-[12px] font-semibold text-secondary">Stay</span>
            <CustomDropdown
              ariaLabel="Stay length"
              value={stayMonths}
              options={STAY_LENGTH_OPTIONS}
              onChange={setStayMonths}
              triggerClassName="h-10 rounded-[12px] border border-outline bg-canvas px-3 text-[12px] hover:border-on-surface"
              menuClassName="min-w-[180px]"
            />
          </div>
          <div>
            <span className="mb-1 block text-[12px] font-semibold text-secondary">Tenants</span>
            <CustomDropdown
              ariaLabel="Capacity"
              value={guests}
              options={guestOptions}
              onChange={setGuests}
              align="right"
              icon={<Users className="h-3.5 w-3.5 shrink-0 text-secondary" />}
              triggerClassName="h-10 rounded-[12px] border border-outline bg-canvas px-3 text-[12px] hover:border-on-surface"
              menuClassName="min-w-[160px]"
            />
          </div>
        </div>
      </div>

      {/* Currency + Quick Budget Presets + Min/Max */}
      <div className="border-t border-outline pt-4">
        <span className="block text-[12px] font-semibold text-secondary">Currency &amp; Budget</span>
        <div className="mt-2 grid grid-cols-3 gap-1 rounded-[12px] border border-outline bg-canvas p-1">
          {[
            { val: '', label: 'All' },
            { val: 'PLN', label: 'PLN' },
            { val: 'EUR', label: 'EUR' },
          ].map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => setCurrency(c.val)}
              className={`h-8 rounded-[8px] text-[12px] font-semibold transition-colors cursor-pointer ${
                currency === c.val
                  ? 'bg-obsidian text-white'
                  : 'text-secondary hover:text-on-surface'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {BUDGET_PRESETS.map((preset) => {
            const active = minPrice === preset.min && maxPrice === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setMinPrice(preset.min);
                  setMaxPrice(preset.max);
                }}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-outline bg-canvas text-secondary hover:border-on-surface'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <input
            type="number"
            min={0}
            aria-label="Minimum monthly rent"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min"
            className="h-9 w-full rounded-[10px] border border-outline bg-canvas px-3 text-[12px] tabular-nums focus:border-obsidian focus:bg-neutral focus:outline-none"
          />
          <input
            type="number"
            min={0}
            aria-label="Maximum monthly rent"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max"
            className="h-9 w-full rounded-[10px] border border-outline bg-canvas px-3 text-[12px] tabular-nums focus:border-obsidian focus:bg-neutral focus:outline-none"
          />
        </div>
      </div>

      {/* Equipment & Amenities */}
      <div className="border-t border-outline pt-4">
        <span className="block text-[12px] font-semibold text-secondary">Equipment &amp; Amenities</span>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {AMENITY_CHIPS.map((a) => {
            const active = amenity === a.code;
            return (
              <button
                key={a.code}
                type="button"
                onClick={() => setAmenity(active ? '' : a.code)}
                className={`rounded-full border px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-obsidian bg-obsidian text-white'
                    : 'border-outline bg-canvas text-on-surface hover:border-on-surface'
                }`}
              >
                {a.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Verified Toggle */}
      <div className="border-t border-outline pt-4">
        <button
          type="button"
          onClick={() => setVerifiedOnly((v) => !v)}
          className={`flex w-full items-center justify-between rounded-[12px] border px-3.5 py-2.5 text-left text-[12px] font-medium transition-colors cursor-pointer ${
            verifiedOnly
              ? 'border-emerald-300 bg-emerald-50/70 text-success'
              : 'border-outline bg-canvas text-on-surface hover:border-on-surface'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Verified landlords only
          </span>
          <span
            className={`h-5 w-9 rounded-full p-0.5 transition-colors ${
              verifiedOnly ? 'bg-success' : 'bg-outline'
            }`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                verifiedOnly ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-7">
      {/* Top Horizontal Format, Sort & Grid/List View Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-outline bg-neutral p-3 shadow-[0_6px_24px_rgba(11,15,20,0.03)]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPropertyType('');
              pushFilters({ propertyType: undefined });
            }}
            className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
              !propertyType
                ? 'bg-obsidian text-white'
                : 'text-secondary hover:bg-canvas hover:text-on-surface'
            }`}
          >
            {t.allFormats}
          </button>
          {CATEGORY_OPTIONS.map((cat) => {
            const active = propertyType === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => {
                  const next = active ? '' : cat.value;
                  setPropertyType(next);
                  pushFilters({ propertyType: next || undefined });
                }}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary text-white'
                    : 'text-secondary hover:bg-canvas hover:text-on-surface'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setMobileFiltersOpen(true)}
            className="rounded-full lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}
          </Button>

          {/* Grid / List View Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-outline bg-canvas p-1"
            role="group"
            aria-label="Layout view mode"
          >
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex h-8 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-obsidian text-white'
                  : 'text-secondary hover:text-on-surface'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
              className={`inline-flex h-8 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-obsidian text-white'
                  : 'text-secondary hover:text-on-surface'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          <div className="w-[185px]">
            <CustomDropdown
              ariaLabel="Sort listings"
              value={sort}
              options={SORT_OPTIONS}
              align="right"
              icon={<ArrowUpDown className="h-3.5 w-3.5 text-secondary" />}
              onChange={(val) => {
                setSort(val);
                pushFilters({ sort: val === 'recommended' ? undefined : val });
              }}
              triggerClassName="h-10 rounded-full border border-outline bg-canvas px-3.5 text-[13px]"
            />
          </div>
        </div>
      </div>

      {/* Main 2-Column Discovery Layout */}
      <div className="grid gap-8 lg:grid-cols-[310px_1fr]">
        {/* Desktop Sticky Filter Sidebar with ALWAYS-VISIBLE Pinned Apply Footer */}
        <aside aria-label="Filter accommodation" className="hidden lg:block">
          <div className="sticky top-24 flex max-h-[calc(100vh-112px)] flex-col overflow-hidden rounded-[24px] border border-outline bg-neutral shadow-[0_12px_36px_rgba(11,15,20,0.04)]">
            {/* Fixed Sidebar Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-outline px-6 py-4">
              <h2 className="text-[16px] font-semibold text-on-surface">{t.refineSearch}</h2>
              {activeChips.length > 0 ? (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-[12px] font-medium text-primary hover:underline cursor-pointer"
                >
                  {t.resetAll} ({activeChips.length})
                </button>
              ) : null}
            </div>

            {/* Scrollable Middle Filter Controls */}
            <div className="flex-1 overflow-y-auto px-6 py-5">{filterFields}</div>

            {/* Pinned Always-Visible Apply Action Footer */}
            <div className="shrink-0 border-t border-outline bg-neutral px-6 py-4">
              <Button
                type="button"
                onClick={() => pushFilters()}
                className="light-sweep h-11 w-full rounded-full"
              >
                {t.applyFilters}
              </Button>
            </div>
          </div>
        </aside>

        {/* Results Column */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <p className="text-[15px] font-semibold text-on-surface">
              {result.total} {t.verifiedHomesIn} {activeCity.name}
            </p>
            <p className="text-[13px] text-secondary">{t.transparentRentNote}</p>
          </div>

          {/* Active Filter Chips */}
          {activeChips.length > 0 ? (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-neutral px-3.5 py-1.5 text-[12px] font-medium text-on-surface transition-colors hover:border-obsidian cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="ml-1 text-[12px] font-semibold text-primary hover:underline cursor-pointer"
              >
                Clear all
              </button>
            </div>
          ) : null}

          {result.items.length > 0 ? (
            <div
              className={
                viewMode === 'list' ? 'flex flex-col gap-5' : 'grid gap-6 sm:grid-cols-2'
              }
            >
              {result.items.map((listing) => (
                <ListingCard key={listing.id} listing={listing} viewMode={viewMode} />
              ))}
            </div>
          ) : (
            <div className="mt-4">
              <EmptyState
                icon={<Search className="h-8 w-8" />}
                title={`No verified homes matched in ${activeCity.name}`}
                description="Try clearing a filter, widening your monthly budget, or switching to Warsaw where live listings are active."
                action={
                  <Button type="button" onClick={clearAll} className="rounded-full">
                    Reset all filters
                  </Button>
                }
              />
            </div>
          )}

          {/* Pagination */}
          {result.totalPages > 1 ? (
            <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) => {
                const qs = new URLSearchParams();
                if (params.city) qs.set('city', params.city);
                if (params.district) qs.set('district', params.district);
                if (params.q) qs.set('q', params.q);
                if (params.propertyType) qs.set('propertyType', params.propertyType);
                if (params.sort) qs.set('sort', params.sort);
                qs.set('page', String(p));
                const active = p === result.page;
                return (
                  <Link
                    key={p}
                    href={`${basePath}?${qs.toString()}`}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
                      active
                        ? 'bg-obsidian text-white'
                        : 'border border-outline bg-neutral text-on-surface hover:border-obsidian'
                    }`}
                  >
                    {p}
                  </Link>
                );
              })}
            </nav>
          ) : null}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer with Pinned Apply Footer */}
      {mobileFiltersOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter accommodation"
          className="fixed inset-0 z-50 flex justify-end bg-obsidian/45 backdrop-blur-xs lg:hidden"
        >
          <div className="flex h-full w-full max-w-sm flex-col bg-neutral shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-outline px-6 py-4">
              <h2 className="text-[17px] font-semibold text-on-surface">Refine search</h2>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-full p-2 text-on-surface hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5">{filterFields}</div>
            <div className="shrink-0 flex gap-2 border-t border-outline bg-neutral px-6 py-4">
              <Button type="button" variant="secondary" onClick={clearAll} className="rounded-full">
                Reset
              </Button>
              <Button type="button" onClick={() => pushFilters()} className="flex-1 rounded-full">
                Apply filters
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
