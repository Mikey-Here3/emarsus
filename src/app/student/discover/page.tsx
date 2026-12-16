'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Bookmark,
  CheckCircle2,
  LayoutGrid,
  List,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';
import { PROPERTY_TYPE_LABELS } from '@/modules/listings/types';
import {
  addDemoRequest,
  getDemoLandlordListings,
  getSavedSlugs,
  subscribeDemoStore,
  toggleSavedSlug,
  type DemoLandlordListing,
} from '@/modules/portal/demo-portal-store';

interface UnifiedListing {
  id: string;
  slug: string;
  isPublicRoute: boolean;
  headline: string;
  summary: string;
  district: string;
  propertyType: string;
  areaSqm: number;
  maxGuests: number;
  monthlyPln: number;
  utilitiesPln: number;
  depositPln: number;
  minMonths: number;
  amenities: string[];
  couplesAllowed: boolean;
  petsAllowed: boolean;
  landlordName: string;
  landlordEmail: string;
  imageUrl: string;
  unitName: string;
  isNewlyPublished?: boolean;
}

const DISTRICTS = ['All Districts', 'Śródmieście', 'Mokotów', 'Wola', 'Ochota', 'Praga-Północ', 'Żoliborz'];
const TYPES = [
  { value: 'ALL', label: 'All Types' },
  { value: 'PRIVATE_ROOM', label: 'Private Room' },
  { value: 'STUDIO', label: 'Studio' },
  { value: 'APARTMENT', label: 'Entire Apartment' },
  { value: 'STUDENT_RESIDENCE', label: 'Student Residence' },
  { value: 'SHARED_ROOM', label: 'Shared Room' },
];
const AMENITY_FILTERS = [
  'Wi-Fi',
  'Study Desk',
  'Heating',
  'Washing Machine',
  'Kitchen',
  'Balcony',
  'Elevator',
];

export default function StudentDiscoverPage() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [publishedLandlordListings, setPublishedLandlordListings] = useState<DemoLandlordListing[]>([]);

  // Deep Filter State
  const [query, setQuery] = useState('');
  const [district, setDistrict] = useState('All Districts');
  const [propertyType, setPropertyType] = useState('ALL');
  const [maxBudget, setMaxBudget] = useState(5000);
  const [minArea, setMinArea] = useState(0);
  const [guests, setGuests] = useState(1);
  const [stayPreset, setStayPreset] = useState<'ANY' | 'SHORT' | 'SEMESTER' | 'YEAR'>('ANY');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [couplesOnly, setCouplesOnly] = useState(false);
  const [petsOnly, setPetsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'RECOMMENDED' | 'PRICE_ASC' | 'PRICE_DESC' | 'AREA_DESC'>('RECOMMENDED');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Quick Apply Modal State
  const [applyingItem, setApplyingItem] = useState<UnifiedListing | null>(null);
  const [checkIn, setCheckIn] = useState('2026-10-01');
  const [checkOut, setCheckOut] = useState('2027-02-28');
  const [applyNote, setApplyNote] = useState('');
  const [appliedId, setAppliedId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setSavedSlugs(getSavedSlugs());
      setPublishedLandlordListings(
        getDemoLandlordListings().filter((l) => l.status === 'PUBLISHED'),
      );
    };
    sync();
    return subscribeDemoStore(sync);
  }, []);

  const allListings: UnifiedListing[] = useMemo(() => {
    const fromLandlord: UnifiedListing[] = publishedLandlordListings.map((l) => ({
      id: l.id,
      slug: l.slug,
      isPublicRoute: false,
      headline: l.headline,
      summary: l.summary,
      district: l.district,
      propertyType: l.propertyType,
      areaSqm: l.areaSqm,
      maxGuests: l.maxGuests,
      monthlyPln: l.monthlyRentPln,
      utilitiesPln: l.utilitiesPln,
      depositPln: l.depositPln,
      minMonths: l.minMonths,
      amenities: l.amenities,
      couplesAllowed: l.houseRules.couplesAllowed,
      petsAllowed: l.houseRules.petsAllowed,
      landlordName: l.landlordName,
      landlordEmail: l.landlordEmail,
      imageUrl: l.imageUrl,
      unitName: l.unitName,
      isNewlyPublished: true,
    }));

    const fromSeed: UnifiedListing[] = DEMO_SEED_LISTINGS.map((item) => {
      const unit = item.units[0]!;
      const rawPln =
        item.startingCurrency === 'EUR'
          ? Math.round((item.startingPriceMinor / 100) * 4.3)
          : Math.round(item.startingPriceMinor / 100);
      return {
        id: item.id,
        slug: item.slug,
        isPublicRoute: true,
        headline: item.headline,
        summary: item.summary,
        district: item.property.district,
        propertyType: item.property.propertyType,
        areaSqm: unit.sizeSqm ?? 18,
        maxGuests: item.maxGuests,
        monthlyPln: rawPln,
        utilitiesPln: Math.round(unit.pricing.utilitiesMinor / 100),
        depositPln: Math.round(unit.pricing.depositMinor / 100),
        minMonths: Math.max(1, Math.round(unit.pricing.minStayDays / 30)),
        amenities: item.property.amenities.map((a) => a.label),
        couplesAllowed: item.maxGuests >= 2,
        petsAllowed: Boolean(item.property.houseRules.petsAllowed),
        landlordName: item.provider.displayName,
        landlordEmail: 'landlord@demo.kwartier.eu',
        imageUrl: item.images[0]?.url ?? '',
        unitName: unit.name,
      };
    });

    return [...fromLandlord, ...fromSeed];
  }, [publishedLandlordListings]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allListings.filter((item) => {
      if (q && !`${item.headline} ${item.district} ${item.summary} ${item.landlordName}`.toLowerCase().includes(q)) {
        return false;
      }
      if (district !== 'All Districts' && item.district !== district) return false;
      if (propertyType !== 'ALL' && item.propertyType !== propertyType) return false;
      if (item.monthlyPln > maxBudget) return false;
      if (item.areaSqm < minArea) return false;
      if (item.maxGuests < guests) return false;
      if (stayPreset === 'SHORT' && item.minMonths > 3) return false;
      if (stayPreset === 'SEMESTER' && item.minMonths > 5) return false;
      if (couplesOnly && !item.couplesAllowed) return false;
      if (petsOnly && !item.petsAllowed) return false;
      if (selectedAmenities.length > 0) {
        const joined = item.amenities.join(' ').toLowerCase();
        const ok = selectedAmenities.every((am) => joined.includes(am.toLowerCase()));
        if (!ok) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'PRICE_ASC') return a.monthlyPln - b.monthlyPln;
      if (sortBy === 'PRICE_DESC') return b.monthlyPln - a.monthlyPln;
      if (sortBy === 'AREA_DESC') return b.areaSqm - a.areaSqm;
      return (b.isNewlyPublished ? 1 : 0) - (a.isNewlyPublished ? 1 : 0);
    });
  }, [
    allListings,
    query,
    district,
    propertyType,
    maxBudget,
    minArea,
    guests,
    stayPreset,
    couplesOnly,
    petsOnly,
    selectedAmenities,
    sortBy,
  ]);

  function resetFilters() {
    setQuery('');
    setDistrict('All Districts');
    setPropertyType('ALL');
    setMaxBudget(5000);
    setMinArea(0);
    setGuests(1);
    setStayPreset('ANY');
    setSelectedAmenities([]);
    setCouplesOnly(false);
    setPetsOnly(false);
    setSortBy('RECOMMENDED');
  }

  function toggleAmenity(label: string) {
    setSelectedAmenities((prev) =>
      prev.includes(label) ? prev.filter((a) => a !== label) : [...prev, label],
    );
  }

  function submitQuickApply() {
    if (!applyingItem) return;
    const months = 5;
    const totalMinor = (applyingItem.monthlyPln + applyingItem.utilitiesPln) * months * 100;
    const created = addDemoRequest({
      slug: applyingItem.slug,
      listingHeadline: applyingItem.headline,
      unitName: applyingItem.unitName,
      district: applyingItem.district,
      landlordEmail: applyingItem.landlordEmail,
      landlordName: applyingItem.landlordName,
      studentName: 'Anna Kowalska',
      studentEmail: 'student@demo.kwartier.eu',
      university: 'University of Warsaw · Erasmus+',
      checkIn,
      checkOut,
      guests,
      estimatedTotalMinor: totalMinor,
      currency: 'PLN',
      note:
        applyNote.trim() ||
        'Applied directly from Student Portal Discover. Enrollment confirmation ready.',
    });
    setAppliedId(created.id);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[28px] font-semibold text-on-surface">
            Discover Warsaw Accommodation
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Deep filters across districts, budget, room size, amenities, and house rules. Newly Admin-approved landlord listings appear here live.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold cursor-pointer ${
              viewMode === 'grid' ? 'bg-obsidian text-white' : 'border border-outline bg-neutral text-secondary'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Grid
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold cursor-pointer ${
              viewMode === 'list' ? 'bg-obsidian text-white' : 'border border-outline bg-neutral text-secondary'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            List
          </button>
        </div>
      </div>

      {/* Deep Filter Bar */}
      <div className="rounded-2xl border border-outline bg-neutral p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-on-surface">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            Deep Search &amp; Filters ({filtered.length} matching stays)
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-secondary hover:text-on-surface cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset all filters
          </button>
        </div>

        {/* Row 1: Primary Criteria */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search district, metro, university, or host..."
              className="h-10 w-full rounded-xl border border-outline bg-canvas pl-10 pr-3 text-[13px]"
            />
          </div>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="h-10 rounded-xl border border-outline bg-canvas px-3 text-[13px]"
          >
            {DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="h-10 rounded-xl border border-outline bg-canvas px-3 text-[13px]"
          >
            {TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-10 rounded-xl border border-outline bg-canvas px-3 text-[13px]"
          >
            <option value="RECOMMENDED">Sort: Recommended</option>
            <option value="PRICE_ASC">Price: Low to High</option>
            <option value="PRICE_DESC">Price: High to Low</option>
            <option value="AREA_DESC">Largest Area (m²)</option>
          </select>
        </div>

        {/* Row 2: Budget, Area, Guests, Stay Length */}
        <div className="grid gap-4 border-t border-outline pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex justify-between text-[12px]">
              <span className="font-medium text-secondary">Max Monthly Rent</span>
              <span className="font-mono font-semibold text-on-surface">
                {maxBudget >= 5000 ? 'Any' : `≤ ${maxBudget.toLocaleString('pl-PL')} PLN`}
              </span>
            </div>
            <input
              type="range"
              min={1500}
              max={5000}
              step={100}
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="mt-2 w-full accent-obsidian"
            />
          </div>

          <div>
            <div className="flex justify-between text-[12px]">
              <span className="font-medium text-secondary">Min Room Area</span>
              <span className="font-mono font-semibold text-on-surface">{minArea} m²+</span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={2}
              value={minArea}
              onChange={(e) => setMinArea(Number(e.target.value))}
              className="mt-2 w-full accent-obsidian"
            />
          </div>

          <div>
            <span className="block text-[12px] font-medium text-secondary">Stay Length</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {[
                { id: 'ANY', label: 'Any' },
                { id: 'SHORT', label: '1–3m' },
                { id: 'SEMESTER', label: 'Semester' },
                { id: 'YEAR', label: 'Year' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setStayPreset(p.id as typeof stayPreset)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    stayPreset === p.id
                      ? 'bg-obsidian text-white'
                      : 'border border-outline bg-canvas text-secondary'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[12px] font-medium text-secondary">Tenants &amp; Rules</span>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="h-7 rounded-full border border-outline bg-canvas px-2.5 text-[11px] font-medium"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
              </select>
              <button
                type="button"
                onClick={() => setCouplesOnly((v) => !v)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  couplesOnly ? 'bg-obsidian text-white' : 'border border-outline bg-canvas text-secondary'
                }`}
              >
                Couples OK
              </button>
              <button
                type="button"
                onClick={() => setPetsOnly((v) => !v)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  petsOnly ? 'bg-obsidian text-white' : 'border border-outline bg-canvas text-secondary'
                }`}
              >
                Pets OK
              </button>
            </div>
          </div>
        </div>

        {/* Row 3: Deep Amenity Chips */}
        <div className="flex flex-wrap items-center gap-2 border-t border-outline pt-4">
          <span className="text-[12px] font-medium text-secondary">Amenities:</span>
          {AMENITY_FILTERS.map((am) => {
            const active = selectedAmenities.includes(am);
            return (
              <button
                key={am}
                type="button"
                onClick={() => toggleAmenity(am)}
                className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary text-white'
                    : 'border border-outline bg-canvas text-secondary hover:text-on-surface'
                }`}
              >
                {am}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-outline bg-neutral p-10 text-center space-y-3">
          <p className="text-[16px] font-semibold text-on-surface">No stays match these filters</p>
          <p className="text-[13px] text-secondary">
            Try increasing your monthly budget or clearing one of the amenity filters.
          </p>
          <Button variant="secondary" onClick={resetFilters} className="rounded-full">
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-4'}>
          {filtered.map((item) => {
            const saved = savedSlugs.includes(item.slug);
            return (
              <article
                key={item.id}
                className={`overflow-hidden rounded-2xl border border-outline bg-neutral transition-all hover:border-obsidian/40 ${
                  viewMode === 'list' ? 'grid sm:grid-cols-[260px_1fr]' : 'flex flex-col'
                }`}
              >
                <div className={`relative bg-surface ${viewMode === 'list' ? 'h-52 sm:h-full' : 'h-48'}`}>
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.headline}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  ) : null}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <Badge variant="success">Verified</Badge>
                    {item.isNewlyPublished ? <Badge variant="primary">New Landlord Listing</Badge> : null}
                  </div>
                  <button
                    type="button"
                    aria-label={saved ? 'Remove from saved' : 'Save stay'}
                    onClick={() => toggleSavedSlug(item.slug)}
                    className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-on-surface shadow-sm hover:bg-white cursor-pointer"
                  >
                    <Bookmark className={`h-4 w-4 ${saved ? 'fill-primary text-primary' : ''}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        {item.district}, Warsaw
                      </span>
                      <span>
                        {PROPERTY_TYPE_LABELS[item.propertyType as keyof typeof PROPERTY_TYPE_LABELS] ??
                          item.propertyType.replaceAll('_', ' ')}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-heading text-[18px] font-semibold text-on-surface">
                      {item.headline}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-[12px] text-secondary">{item.summary}</p>
                    <p className="mt-2 text-[12px] text-muted">
                      {item.areaSqm} m² · Max {item.maxGuests} {item.maxGuests === 1 ? 'guest' : 'guests'} · Host:{' '}
                      <strong className="text-on-surface">{item.landlordName}</strong>
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-outline pt-4">
                    <div>
                      <span className="font-heading text-[20px] font-semibold text-on-surface">
                        {item.monthlyPln.toLocaleString('pl-PL')} PLN
                      </span>
                      <span className="text-[12px] text-muted"> / month</span>
                    </div>
                    <div className="flex gap-2">
                      {item.isPublicRoute ? (
                        <Link href={`/accommodation/${item.slug}`}>
                          <Button size="sm" variant="secondary" className="rounded-full">
                            Details
                          </Button>
                        </Link>
                      ) : null}
                      <Button
                        size="sm"
                        onClick={() => {
                          setApplyingItem(item);
                          setAppliedId(null);
                          setApplyNote('');
                        }}
                        className="rounded-full"
                      >
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Apply Modal — Sends Request Directly to Specific Landlord */}
      {applyingItem ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/50 p-4"
        >
          <div className="w-full max-w-lg rounded-3xl border border-outline bg-neutral p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="info">Direct Landlord Request</Badge>
                <h2 className="mt-2 font-heading text-[20px] font-semibold text-on-surface">
                  {applyingItem.headline}
                </h2>
                <p className="text-[12px] text-secondary">
                  {applyingItem.district}, Warsaw · Unit: {applyingItem.unitName} · Host:{' '}
                  <strong>{applyingItem.landlordName}</strong>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setApplyingItem(null)}
                className="rounded-full p-1.5 text-secondary hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {appliedId ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700" />
                  <div>
                    <p className="text-[14px] font-semibold text-emerald-950">
                      Request {appliedId} sent to {applyingItem.landlordName}!
                    </p>
                    <p className="mt-1 text-[12px] text-emerald-800">
                      It is now visible in your Student Booking Requests and in the Landlord’s incoming Requests inbox.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 pt-1">
                  <Link href="/student/requests" className="flex-1">
                    <Button size="sm" className="w-full rounded-full">
                      View My Requests
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setApplyingItem(null)}
                    className="rounded-full"
                  >
                    Continue Browsing
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[12px] font-medium text-secondary">Move-in Date</span>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[12px] font-medium text-secondary">Move-out Date</span>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-[12px] font-medium text-secondary">
                    Message to {applyingItem.landlordName}
                  </span>
                  <textarea
                    rows={3}
                    value={applyNote}
                    onChange={(e) => setApplyNote(e.target.value)}
                    placeholder="Introduce yourself, mention your university and arrival date..."
                    className="w-full rounded-xl border border-outline bg-canvas p-3 text-[13px]"
                  />
                </label>

                <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-[13px]">
                  <span className="inline-flex items-center gap-1.5 text-secondary">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    Monthly rent + utilities
                  </span>
                  <strong className="font-mono text-on-surface">
                    {(applyingItem.monthlyPln + applyingItem.utilitiesPln).toLocaleString('pl-PL')} PLN/mo
                  </strong>
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="secondary" onClick={() => setApplyingItem(null)} className="rounded-full">
                    Cancel
                  </Button>
                  <Button onClick={submitQuickApply} className="rounded-full">
                    Send Booking Request
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
