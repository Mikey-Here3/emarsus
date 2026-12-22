'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Bath,
  BedDouble,
  Bookmark,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  MapPin,
  Maximize2,
  ShieldCheck,
  Users,
  Wind,
  Wifi,
  Tv,
  Flame,
  X,
} from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatMoney } from '@/lib/utilities/currency';
import { PROPERTY_TYPE_LABELS, type PublicListingDTO } from '@/modules/listings/types';
import {
  addDemoRequest,
  getSavedSlugs,
  subscribeDemoStore,
  toggleSavedSlug,
} from '@/modules/portal/demo-portal-store';
import type { HeaderUser } from '@/components/layout/public-header';

interface QuoteResponse {
  currency: 'PLN' | 'EUR';
  pricingModel: 'PER_NIGHT' | 'PER_MONTH' | 'FIXED_STAY';
  nights: number;
  baseRentMinor: number;
  utilitiesMinor: number;
  mandatoryChargesMinor: number;
  depositMinor: number;
  platformFeeMinor: number;
  estimatedTotalMinor: number;
}

const AVAILABILITY_MONTHS = [
  { month: 'Oct 2026', status: 'available' as const },
  { month: 'Nov 2026', status: 'available' as const },
  { month: 'Dec 2026', status: 'available' as const },
  { month: 'Jan 2027', status: 'available' as const },
  { month: 'Feb 2027', status: 'limited' as const },
  { month: 'Mar 2027', status: 'available' as const },
  { month: 'Apr 2027', status: 'available' as const },
  { month: 'May 2027', status: 'booked' as const },
];

export function PropertyDetailClient({
  listing,
  currentUser = null,
}: {
  listing: PublicListingDTO;
  currentUser?: HeaderUser | null;
}) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedUnitId, setSelectedUnitId] = useState(listing.units[0]?.id ?? '');
  const [checkIn, setCheckIn] = useState('2026-10-01');
  const [checkOut, setCheckOut] = useState('2027-01-31');
  const [guests, setGuests] = useState(1);
  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [studentNote, setStudentNote] = useState('');
  const [submittedRequestId, setSubmittedRequestId] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const sync = () => setIsSaved(getSavedSlugs().includes(listing.slug));
    sync();
    return subscribeDemoStore(sync);
  }, [listing.slug]);

  function handleToggleSave() {
    const next = toggleSavedSlug(listing.slug);
    setIsSaved(next.includes(listing.slug));
  }

  function handleStudentApply() {
    if (!currentUser) return;
    const created = addDemoRequest({
      slug: listing.slug,
      listingHeadline: listing.headline,
      unitName: activeUnit.name,
      district: listing.property.district,
      studentName: currentUser.fullName,
      studentEmail: currentUser.email,
      university: 'University of Warsaw · Erasmus+',
      checkIn,
      checkOut,
      guests,
      estimatedTotalMinor: quote?.estimatedTotalMinor ?? activeUnit.pricing.baseAmountMinor,
      currency: quote?.currency ?? activeUnit.pricing.currency,
      note:
        studentNote.trim() ||
        'Submitted from public marketplace. University enrollment confirmation ready.',
    });
    setSubmittedRequestId(created.id);
  }

  const activeUnit = listing.units.find((u) => u.id === selectedUnitId) ?? listing.units[0]!;
  const activeImage = listing.images[selectedImageIdx] ?? listing.images[0];
  const isPrivateBath =
    listing.property.propertyType === 'STUDIO' ||
    listing.property.propertyType === 'APARTMENT' ||
    listing.property.propertyType === 'STUDENT_RESIDENCE';

  useEffect(() => {
    let cancelled = false;
    async function fetchQuote() {
      if (!selectedUnitId || !checkIn || !checkOut) return;
      setLoadingQuote(true);
      setQuoteError(null);
      try {
        const res = await fetch('/api/v1/pricing/quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            slug: listing.slug,
            unitId: selectedUnitId,
            checkIn,
            checkOut,
            guests,
          }),
        });
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setQuote(null);
          setQuoteError(data?.error?.message ?? 'Unable to calculate price for these dates.');
        } else {
          setQuote(data.quote);
        }
      } catch {
        if (!cancelled) {
          setQuoteError('Could not connect to pricing service.');
        }
      } finally {
        if (!cancelled) setLoadingQuote(false);
      }
    }
    fetchQuote();
    return () => {
      cancelled = true;
    };
  }, [listing.slug, selectedUnitId, checkIn, checkOut, guests]);

  const roomEquipment = [
    { label: activeUnit.maxGuests > 1 ? 'Double bed' : 'Single bed', icon: BedDouble },
    { label: isPrivateBath ? 'Private bathroom' : 'Shared bathroom', icon: Bath },
    { label: 'Central heating', icon: Flame },
    { label: 'Exterior / courtyard window view', icon: Maximize2 },
    { label: 'Study desk & chair', icon: FileText },
    { label: 'High-speed Wi-Fi', icon: Wifi },
    { label: 'Air conditioning / ventilation', icon: Wind },
    { label: 'Smart TV & wardrobe', icon: Tv },
  ];

  const tenantPreferences = [
    { label: 'Couples allowed', value: activeUnit.maxGuests >= 2 ? 'Yes' : 'No' },
    { label: 'Ideal for', value: 'Students & young professionals' },
    { label: 'Preferred age range', value: '18 – 34 years' },
    { label: 'Smoking permitted', value: listing.property.houseRules.smoking ? 'Yes' : 'No' },
    { label: 'Pets permitted', value: listing.property.houseRules.pets ? 'Yes' : 'No' },
    { label: 'Overnight guests', value: 'Allowed with notice' },
    { label: 'Landlord lives in property', value: 'No' },
  ];

  const requiredDocuments = [
    { name: 'Government ID or Passport', note: 'Verified directly with landlord upon contract signing' },
    { name: 'University Acceptance / Erasmus Letter', note: 'Required for student tenancy rate' },
    { name: 'Proof of Income or Work Contract', note: 'Or guarantor letter for non-working students' },
    { name: 'Temporary Residence / Enrollment Proof', note: 'Applicable for stays over 90 days' },
  ];

  return (
    <div className="space-y-10">
      {/* Gallery */}
      <div className="grid gap-3 md:grid-cols-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-surface md:col-span-8">
          {activeImage ? (
            <Image
              src={activeImage.url}
              alt={activeImage.altText}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="grid grid-cols-3 gap-3 md:col-span-4 md:grid-cols-1">
          {listing.images.slice(0, 3).map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setSelectedImageIdx(idx)}
              className={`relative aspect-[16/10] overflow-hidden rounded-[18px] border-2 transition-colors cursor-pointer ${
                idx === selectedImageIdx ? 'border-primary' : 'border-transparent'
              }`}
            >
              <Image src={img.url} alt={img.altText} fill sizes="30vw" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content + Sticky Booking Panel */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-9 lg:col-span-7">
          {/* Header */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="info">{PROPERTY_TYPE_LABELS[listing.property.propertyType]}</Badge>
              {listing.provider.verified ? (
                <button
                  type="button"
                  onClick={() => setVerifyModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[12px] font-medium text-success hover:bg-emerald-100 cursor-pointer"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Landlord
                </button>
              ) : null}
              <Link
                href="/guarantee"
                className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-neutral px-3 py-1 text-[12px] font-medium text-on-surface hover:border-on-surface"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Kwartier Guarantee
              </Link>
            </div>

            <h1 className="mt-4 text-[30px] leading-tight text-on-surface sm:text-[38px]">
              {listing.headline}
            </h1>

            <p className="mt-3 inline-flex items-center gap-2 text-[14px] text-secondary">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{listing.property.publicAreaSummary}</span>
            </p>
            <p className="mt-1 text-[12px] text-muted">
              Exact street address is shared privately once your booking is confirmed.
            </p>
          </div>

          {/* Quick Spec Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Bedrooms', value: `${activeUnit.bedrooms}` },
              { label: 'Bathrooms', value: `${activeUnit.bathrooms} (${isPrivateBath ? 'Private' : 'Shared'})` },
              { label: 'Floor Area', value: activeUnit.sizeSqm ? `${activeUnit.sizeSqm} m²` : 'Standard' },
              { label: 'Max Capacity', value: `${activeUnit.maxGuests} ${activeUnit.maxGuests === 1 ? 'person' : 'people'}` },
            ].map((spec) => (
              <div key={spec.label} className="rounded-[18px] border border-outline bg-neutral p-4">
                <p className="text-[12px] text-muted">{spec.label}</p>
                <p className="mt-1 text-[15px] font-medium text-on-surface">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* Property Overview */}
          <section className="border-t border-outline pt-7">
            <h2 className="font-sans text-[20px] font-medium text-on-surface">Property Overview</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-secondary">
              {listing.property.description}
            </p>
          </section>

          {/* Separately Bookable Units */}
          <section className="border-t border-outline pt-7">
            <h2 className="font-sans text-[20px] font-medium text-on-surface">
              Bookable Units ({listing.units.length})
            </h2>
            <div className="mt-4 space-y-3">
              {listing.units.map((unit) => {
                const selected = unit.id === activeUnit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`w-full rounded-[20px] border p-5 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-primary bg-info/35'
                        : 'border-outline bg-neutral hover:border-secondary'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[15px] font-medium text-on-surface">{unit.name}</p>
                        <div className="mt-1.5 flex flex-wrap gap-4 text-[13px] text-secondary">
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5" /> Up to {unit.maxGuests}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <BedDouble className="h-3.5 w-3.5" /> {unit.bedrooms} bed
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Bath className="h-3.5 w-3.5" /> {unit.bathrooms} bath
                          </span>
                          {unit.sizeSqm ? (
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="h-3.5 w-3.5" /> {unit.sizeSqm} m²
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <div className="text-right tabular-nums">
                        <p className="text-[18px] font-medium text-on-surface">
                          {formatMoney(unit.pricing.baseAmountMinor, unit.pricing.currency)}
                        </p>
                        <p className="text-[12px] text-secondary">
                          Min {unit.pricing.minStayDays}d · Max {unit.pricing.maxStayDays ?? 365}d
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Room Equipment & Features */}
          <section className="border-t border-outline pt-7">
            <h2 className="font-sans text-[20px] font-medium text-on-surface">
              Room Equipment &amp; Features
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {roomEquipment.map((eq) => (
                <div
                  key={eq.label}
                  className="flex items-center gap-3 rounded-[16px] border border-outline bg-neutral px-4 py-3 text-[14px] text-on-surface"
                >
                  <eq.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{eq.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Tenant Preferences & House Rules */}
          <section className="border-t border-outline pt-7">
            <h2 className="font-sans text-[20px] font-medium text-on-surface">
              Tenant Preferences &amp; House Rules
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {tenantPreferences.map((rule) => (
                <div
                  key={rule.label}
                  className="flex items-center justify-between rounded-[16px] border border-outline bg-neutral px-4 py-3 text-[13px]"
                >
                  <span className="text-secondary">{rule.label}</span>
                  <span className="font-medium text-on-surface">{rule.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Contract & Required Documents */}
          <section className="border-t border-outline pt-7">
            <h2 className="font-sans text-[20px] font-medium text-on-surface">
              Contract &amp; Required Documents to Book
            </h2>
            <p className="mt-2 text-[14px] text-secondary">
              Prepare these documents to finalize your tenancy agreement after the landlord accepts
              your booking request:
            </p>
            <div className="mt-4 space-y-2.5">
              {requiredDocuments.map((doc) => (
                <div
                  key={doc.name}
                  className="flex items-start gap-3 rounded-[16px] border border-outline bg-neutral p-4"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <div>
                    <p className="text-[14px] font-medium text-on-surface">{doc.name}</p>
                    <p className="text-[12px] text-secondary">{doc.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Moving In/Out, Bills Breakdown & Cancellation Policy */}
          <section className="border-t border-outline pt-7 space-y-6">
            <h2 className="font-sans text-[20px] font-medium text-on-surface">
              Move-in, Bills &amp; Cancellation Policy
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-5">
                <p className="text-[14px] font-medium text-on-surface">Check-in &amp; Check-out</p>
                <p className="mt-2 text-[13px] leading-relaxed text-secondary">
                  {listing.property.checkInOutRules ?? 'Check-in from 14:00 · Check-out by 11:00 (Europe/Warsaw).'}
                </p>
                {listing.property.accessibilityInfo ? (
                  <p className="mt-2 text-[12px] text-muted">{listing.property.accessibilityInfo}</p>
                ) : null}
              </Card>

              <Card className="p-5">
                <p className="text-[14px] font-medium text-on-surface">Bills &amp; Utilities Policy</p>
                <ul className="mt-2 space-y-1 text-[13px] text-secondary">
                  <li>Electricity, Water &amp; Gas: Estimated in utilities line</li>
                  <li>High-speed Wi-Fi: Included</li>
                  <li>Security Deposit: {formatMoney(activeUnit.pricing.depositMinor, activeUnit.pricing.currency)}</li>
                  <li>Admin / Mandatory Fee: {formatMoney(activeUnit.pricing.mandatoryChargesMinor, activeUnit.pricing.currency)}</li>
                </ul>
              </Card>
            </div>

            <Card className="p-5">
              <p className="text-[14px] font-medium text-on-surface">Cancellation Policy</p>
              <p className="mt-2 text-[13px] leading-relaxed text-secondary">
                Booking requests can be cancelled freely before landlord acceptance. Once confirmed,
                cancellation windows and refund eligibility follow the{' '}
                <Link href="/legal/cancellation" className="font-medium text-on-surface underline">
                  ErasmusHousing Cancellation Policy
                </Link>
                .
              </p>
            </Card>
          </section>

          {/* Availability Calendar Overview */}
          <section className="border-t border-outline pt-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-sans text-[20px] font-medium text-on-surface">
                Availability Calendar
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-secondary">
                <CalendarDays className="h-4 w-4 text-primary" />
                Min {activeUnit.pricing.minStayDays} days · Max {activeUnit.pricing.maxStayDays ?? 365} days
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {AVAILABILITY_MONTHS.map((m) => (
                <div
                  key={m.month}
                  className={`rounded-[16px] border p-3.5 text-center ${
                    m.status === 'available'
                      ? 'border-emerald-200 bg-emerald-50/70 text-on-surface'
                      : m.status === 'limited'
                        ? 'border-amber-200 bg-amber-50/70 text-on-surface'
                        : 'border-outline bg-surface text-muted line-through'
                  }`}
                >
                  <p className="text-[13px] font-medium">{m.month}</p>
                  <p className="mt-0.5 text-[11px] capitalize">{m.status}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Embedded Approximate District Map (Privacy-Preserving) */}
          <section className="border-t border-outline pt-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-sans text-[20px] font-medium text-on-surface">
                Neighborhood &amp; Transit Map
              </h2>
              <span className="text-[12px] text-muted">
                {listing.property.district}, {listing.property.city} (approximate area)
              </span>
            </div>
            <p className="mt-1.5 text-[13px] text-secondary">
              {listing.property.publicAreaSummary}. Exact street address is shared privately after booking confirmation.
            </p>
            <div className="mt-4 overflow-hidden rounded-[22px] border border-outline bg-surface">
              <iframe
                title={`Map of ${listing.property.district}, Warsaw`}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                  listing.property.district === 'Mokotów'
                    ? '20.995%2C52.185%2C21.045%2C52.215'
                    : listing.property.district === 'Wola'
                      ? '20.955%2C52.222%2C21.005%2C52.250'
                      : listing.property.district === 'Ochota'
                        ? '20.960%2C52.202%2C21.005%2C52.228'
                        : listing.property.district === 'Praga-Północ'
                          ? '21.025%2C52.245%2C21.075%2C52.272'
                          : '20.995%2C52.218%2C21.040%2C52.245'
                }&layer=mapnik`}
                loading="lazy"
                className="h-[280px] w-full border-0"
              />
            </div>
          </section>

          {/* Landlord Profile & How to Book */}
          <section className="border-t border-outline pt-7 space-y-6">
            <Card className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-sans text-[19px] font-medium text-on-surface">
                    Hosted by {listing.provider.displayName}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-secondary">
                    {listing.provider.bio ?? 'Verified Warsaw student accommodation host.'}
                  </p>
                </div>
                <ShieldCheck className="h-7 w-7 shrink-0 text-success" aria-hidden="true" />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-outline pt-4 text-[13px]">
                <div>
                  <p className="text-muted">Avg. response</p>
                  <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-on-surface">
                    <Clock className="h-3.5 w-3.5 text-primary" />
                    {listing.provider.avgResponseTime ?? '< 4 hours'}
                  </p>
                </div>
                <div>
                  <p className="text-muted">Response rate</p>
                  <p className="mt-0.5 font-medium text-on-surface">
                    {listing.provider.responseRate ?? '98%'}
                  </p>
                </div>
                <div>
                  <p className="text-muted">Member since</p>
                  <p className="mt-0.5 font-medium text-on-surface">
                    {listing.provider.memberSince ?? '2024'}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-sans text-[17px] font-medium text-on-surface">
                How to book this home
              </h3>
              <ol className="mt-4 space-y-2.5 text-[14px] text-secondary">
                <li>1. Choose your unit, move-in/move-out dates, and review the full price estimate.</li>
                <li>2. Submit a free booking request from your Student account.</li>
                <li>3. Once the landlord accepts, your dates are held exclusively until confirmation.</li>
              </ol>
            </Card>
          </section>
        </div>

        {/* Sticky Booking Panel */}
        <aside className="lg:col-span-5">
          <Card className="sticky top-24 p-6 sm:p-7">
            <div className="flex items-baseline justify-between border-b border-outline pb-4">
              <div>
                <p className="text-[12px] text-muted">Selected unit</p>
                <p className="text-[15px] font-medium text-on-surface">{activeUnit.name}</p>
              </div>
              <div className="text-right tabular-nums">
                <span className="text-[24px] font-medium text-on-surface">
                  {formatMoney(activeUnit.pricing.baseAmountMinor, activeUnit.pricing.currency)}
                </span>
                <span className="block text-[12px] text-secondary">
                  {activeUnit.pricing.pricingModel === 'PER_MONTH'
                    ? 'per month'
                    : activeUnit.pricing.pricingModel === 'PER_NIGHT'
                      ? 'per night'
                      : 'fixed stay'}
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="detail-checkin" className="block text-[12px] font-medium text-secondary">
                  Move-in
                </label>
                <input
                  id="detail-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-outline bg-neutral px-3 text-[13px] text-on-surface"
                />
              </div>
              <div>
                <label htmlFor="detail-checkout" className="block text-[12px] font-medium text-secondary">
                  Move-out
                </label>
                <input
                  id="detail-checkout"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-outline bg-neutral px-3 text-[13px] text-on-surface"
                />
              </div>
            </div>

            <div className="mt-3">
              <label htmlFor="detail-guests" className="block text-[12px] font-medium text-secondary">
                Tenants (max {activeUnit.maxGuests})
              </label>
              <select
                id="detail-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1 h-11 w-full rounded-xl border border-outline bg-neutral px-3 text-[13px] text-on-surface"
              >
                {Array.from({ length: activeUnit.maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'person' : 'people'}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 rounded-[18px] bg-surface p-4 text-[13px]">
              <p className="font-medium text-on-surface">Full Cost Breakdown</p>
              {loadingQuote ? (
                <p className="mt-2 text-muted">Calculating quote…</p>
              ) : quoteError ? (
                <Alert variant="danger" className="mt-2">
                  {quoteError}
                </Alert>
              ) : quote ? (
                <dl className="mt-3 space-y-2 tabular-nums">
                  <div className="flex justify-between text-secondary">
                    <dt>Rent ({quote.nights} nights)</dt>
                    <dd>{formatMoney(quote.baseRentMinor, quote.currency)}</dd>
                  </div>
                  <div className="flex justify-between text-secondary">
                    <dt>Electricity, Water &amp; Gas (est.)</dt>
                    <dd>{formatMoney(quote.utilitiesMinor, quote.currency)}</dd>
                  </div>
                  <div className="flex justify-between text-secondary">
                    <dt>Admin / mandatory fee</dt>
                    <dd>{formatMoney(quote.mandatoryChargesMinor, quote.currency)}</dd>
                  </div>
                  <div className="flex justify-between text-secondary">
                    <dt>Security deposit</dt>
                    <dd>{formatMoney(quote.depositMinor, quote.currency)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-outline pt-2.5 text-[15px] font-medium text-on-surface">
                    <dt>Estimated total</dt>
                    <dd>{formatMoney(quote.estimatedTotalMinor, quote.currency)}</dd>
                  </div>
                </dl>
              ) : null}
            </div>

            <div className="mt-5 space-y-3">
              {currentUser?.role === 'STUDENT' ? (
                submittedRequestId ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                      <div>
                        <p className="text-[14px] font-semibold text-emerald-950">
                          Booking Request Sent ({submittedRequestId})
                        </p>
                        <p className="mt-0.5 text-[12px] text-emerald-800">
                          Added to your Student Portal and sent to the landlord for review.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link href="/student/requests" className="flex-1">
                        <Button size="sm" className="w-full rounded-full">
                          View in Student Portal
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setSubmittedRequestId(null)}
                        className="rounded-full"
                      >
                        New Request
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <label
                        htmlFor="student-apply-note"
                        className="block text-[12px] font-medium text-secondary"
                      >
                        Note to landlord (optional)
                      </label>
                      <textarea
                        id="student-apply-note"
                        rows={2}
                        value={studentNote}
                        onChange={(e) => setStudentNote(e.target.value)}
                        placeholder="Share your university, arrival date, or study program..."
                        className="mt-1 w-full rounded-xl border border-outline bg-neutral px-3 py-2 text-[13px] text-on-surface"
                      />
                    </div>
                    <Button
                      size="lg"
                      disabled={Boolean(quoteError) || loadingQuote}
                      onClick={handleStudentApply}
                      className="w-full rounded-full"
                    >
                      Submit Booking Request
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="md"
                      onClick={handleToggleSave}
                      className="w-full rounded-full"
                    >
                      <Bookmark
                        className={`h-4 w-4 ${isSaved ? 'fill-primary text-primary' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isSaved ? 'Saved in Student Portal' : 'Save to Shortlist'}</span>
                    </Button>
                  </>
                )
              ) : currentUser?.role === 'LANDLORD' ? (
                <div className="rounded-2xl border border-outline bg-surface p-4 space-y-3">
                  <p className="text-[13px] font-semibold text-on-surface">
                    Signed in as Landlord ({currentUser.fullName})
                  </p>
                  <p className="text-[12px] text-secondary">
                    Manage your properties, unit calendars, and incoming student booking requests from your Landlord Portal.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <Link href="/landlord/listings">
                      <Button size="sm" className="w-full rounded-full">
                        My Listings
                      </Button>
                    </Link>
                    <Link href="/landlord/requests">
                      <Button size="sm" variant="secondary" className="w-full rounded-full">
                        Requests
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : currentUser ? (
                <div className="rounded-2xl border border-outline bg-surface p-4 space-y-3">
                  <p className="text-[13px] font-semibold text-on-surface">
                    Admin Preview ({currentUser.role.replace('_', ' ')})
                  </p>
                  <p className="text-[12px] text-secondary">
                    Review moderation status, verification records, or suspend non-compliant listings in Operations.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <Link href="/admin/moderation">
                      <Button size="sm" className="w-full rounded-full">
                        Moderation Queue
                      </Button>
                    </Link>
                    <Link href="/admin/listings">
                      <Button size="sm" variant="secondary" className="w-full rounded-full">
                        All Listings
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  href={`/login?returnTo=${encodeURIComponent(`/accommodation/${listing.slug}`)}`}
                  className="block"
                >
                  <Button size="lg" className="w-full rounded-full">
                    Sign in to Request Booking
                  </Button>
                </Link>
              )}
              <p className="flex items-start gap-2 text-[12px] text-muted">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Free booking request. No charge until landlord accepts and you confirm.</span>
              </p>
            </div>
          </Card>
        </aside>
      </div>

      {/* Inspectable Verified Landlord Modal */}
      {verifyModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="What Verified Landlord means"
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 p-4"
        >
          <Card className="w-full max-w-md p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-sans text-[18px] font-medium text-on-surface">
                Verified Landlord
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setVerifyModalOpen(false)}
                className="rounded-full p-1.5 text-secondary hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-secondary">
              This landlord passed ErasmusHousing’s manual operations check: contact details, property
              management declaration, photos, and pricing terms were verified prior to publication.
            </p>
            <div className="mt-5">
              <Button onClick={() => setVerifyModalOpen(false)} className="w-full rounded-full">
                Close
              </Button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
