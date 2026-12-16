'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ChevronLeft, ChevronRight, ShieldAlert } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { addDemoLandlordListing } from '@/modules/portal/demo-portal-store';

const STEPS = [
  '1. Property Basics',
  '2. Location',
  '3. Units',
  '4. Photos',
  '5. Amenities & Room',
  '6. Rules & Docs',
  '7. Pricing & Bills',
  '8. Availability',
  '9. Preview & Submit',
] as const;

const AMENITY_OPTIONS = [
  'Central Heating',
  'Study Desk & Chair',
  'Exterior Window',
  'High-Speed Wi-Fi',
  'Wardrobe / Closet',
  'Private Bathroom',
  'Washing Machine',
  'Equipped Kitchen',
  'Balcony',
  'Elevator',
  'Air Conditioning',
];

const SAMPLE_PHOTOS = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
];

export default function LandlordNewPropertyPage() {
  const [step, setStep] = useState(0);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  // Full Detailed Listing State
  const [title, setTitle] = useState('Bright Private Room near Metro Politechnika');
  const [summary, setSummary] = useState(
    'Quiet, renovated student room with south-facing balcony, study desk, fiber Wi-Fi, and 4-minute walk to Metro Politechnika.',
  );
  const [propertyType, setPropertyType] = useState<
    'PRIVATE_ROOM' | 'STUDIO' | 'APARTMENT' | 'STUDENT_RESIDENCE' | 'SHARED_ROOM'
  >('PRIVATE_ROOM');
  const [floorInfo, setFloorInfo] = useState('3rd floor · Elevator available');
  const [district, setDistrict] = useState('Śródmieście');
  const [privateStreet, setPrivateStreet] = useState('ul. Mokotowska 48/12, Warsaw');
  const [unitName, setUnitName] = useState('Room A — South Balcony');
  const [areaSqm, setAreaSqm] = useState('18');
  const [bedrooms, setBedrooms] = useState('1');
  const [bathrooms, setBathrooms] = useState('1');
  const [maxGuests, setMaxGuests] = useState('1');
  const [imageUrl, setImageUrl] = useState(SAMPLE_PHOTOS[0]!);
  const [amenities, setAmenities] = useState<string[]>([
    'Central Heating',
    'Study Desk & Chair',
    'High-Speed Wi-Fi',
    'Washing Machine',
    'Equipped Kitchen',
    'Balcony',
  ]);
  const [smokingAllowed, setSmokingAllowed] = useState(false);
  const [petsAllowed, setPetsAllowed] = useState(false);
  const [couplesAllowed, setCouplesAllowed] = useState(false);
  const [overnightGuests, setOvernightGuests] = useState(true);
  const [landlordLivesIn, setLandlordLivesIn] = useState(false);
  const [monthlyRent, setMonthlyRent] = useState('2450');
  const [utilities, setUtilities] = useState('350');
  const [deposit, setDeposit] = useState('2500');
  const [adminFee, setAdminFee] = useState('0');
  const [minMonths, setMinMonths] = useState('4');
  const [maxMonths, setMaxMonths] = useState('12');
  const [checkInTime, setCheckInTime] = useState('14:00 – 20:00');
  const [checkOutTime, setCheckOutTime] = useState('Before 11:00');

  function toggleAmenity(item: string) {
    setAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item],
    );
  }

  function handleSubmit() {
    const created = addDemoLandlordListing({
      headline: title.trim() || 'Warsaw Student Stay',
      summary: summary.trim(),
      propertyType,
      district,
      city: 'Warsaw',
      privateStreetAddress: privateStreet.trim(),
      floorInfo,
      unitName: unitName.trim() || 'Unit A',
      areaSqm: Math.max(8, Number(areaSqm) || 16),
      bedrooms: Math.max(1, Number(bedrooms) || 1),
      bathrooms: Math.max(1, Number(bathrooms) || 1),
      maxGuests: Math.max(1, Number(maxGuests) || 1),
      monthlyRentPln: Math.max(500, Number(monthlyRent) || 2200),
      utilitiesPln: Math.max(0, Number(utilities) || 0),
      depositPln: Math.max(0, Number(deposit) || 0),
      adminFeePln: Math.max(0, Number(adminFee) || 0),
      minMonths: Math.max(1, Number(minMonths) || 4),
      maxMonths: Math.max(1, Number(maxMonths) || 12),
      checkInTime,
      checkOutTime,
      amenities,
      houseRules: {
        smokingAllowed,
        petsAllowed,
        couplesAllowed,
        overnightGuests,
        landlordLivesIn,
      },
      requiredDocs: ['University acceptance letter', 'Student enrollment confirmation'],
      cancellationPolicy: 'Free cancellation prior to landlord acceptance.',
      landlordName: 'Marek Zieliński',
      landlordEmail: 'landlord@demo.kwartier.eu',
      imageUrl,
    });
    setSubmittedId(created.id);
  }

  if (submittedId) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-outline bg-neutral p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-heading text-[26px] font-semibold text-on-surface">
          Submitted to Admin Moderation ({submittedId})
        </h1>
        <p className="mt-2 text-[14px] text-secondary">
          <strong>{title}</strong> ({district}, Warsaw) is now saved in your Landlord Portal as{' '}
          <Badge variant="warning">SUBMITTED</Badge> and queued in the Admin Moderation Queue. Once an Admin approves it, students can discover and apply to it directly — and their requests will arrive in your Requests inbox!
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/landlord/properties"
            className="rounded-full bg-obsidian px-5 py-2.5 text-[13px] font-semibold text-white"
          >
            View My Properties
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedId(null);
              setStep(0);
            }}
            className="rounded-full border border-outline px-5 py-2.5 text-[13px] font-semibold text-on-surface cursor-pointer"
          >
            Create Another Property
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Publish a Property (9-Step Detailed Workflow)
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Provide full property, unit, equipment, house rules, and pricing details. Submissions enter Admin Moderation before going live to students.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex flex-wrap gap-1.5">
        {STEPS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
              idx === step
                ? 'bg-obsidian text-white'
                : idx < step
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-neutral text-secondary border border-outline hover:text-on-surface'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Form Panel */}
      <div className="rounded-2xl border border-outline bg-neutral p-6 sm:p-8">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">1. Property Basics</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5 sm:col-span-2">
                <span className="text-[13px] font-medium text-on-surface">Listing Headline</span>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5 sm:col-span-2">
                <span className="text-[13px] font-medium text-on-surface">Detailed Description</span>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas p-3.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Accommodation Category</span>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as typeof propertyType)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                >
                  <option value="PRIVATE_ROOM">Private Room</option>
                  <option value="STUDIO">Studio Apartment</option>
                  <option value="APARTMENT">Entire Apartment</option>
                  <option value="STUDENT_RESIDENCE">Student Residence</option>
                  <option value="SHARED_ROOM">Shared Room</option>
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Floor &amp; Elevator</span>
                <input
                  value={floorInfo}
                  onChange={(e) => setFloorInfo(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">2. Location &amp; Privacy Split</h2>
            <p className="text-[13px] text-secondary">
              Only the public Warsaw district is visible publicly. Exact street address is revealed only after a booking is confirmed.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Warsaw District (Public)</span>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                >
                  <option>Śródmieście</option>
                  <option>Mokotów</option>
                  <option>Wola</option>
                  <option>Ochota</option>
                  <option>Praga-Północ</option>
                  <option>Żoliborz</option>
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Exact Street Address (Private)</span>
                <input
                  value={privateStreet}
                  onChange={(e) => setPrivateStreet(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">3. Separately Bookable Unit</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block space-y-1.5 sm:col-span-2 lg:col-span-4">
                <span className="text-[13px] font-medium text-on-surface">Unit Name</span>
                <input
                  value={unitName}
                  onChange={(e) => setUnitName(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Area (m²)</span>
                <input
                  type="number"
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Bedrooms</span>
                <input
                  type="number"
                  min={1}
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Bathrooms</span>
                <input
                  type="number"
                  min={1}
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Max Guests</span>
                <input
                  type="number"
                  min={1}
                  max={4}
                  value={maxGuests}
                  onChange={(e) => setMaxGuests(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">4. Verified Cover Photo</h2>
            <p className="text-[13px] text-secondary">
              Select a preview photo or paste an image URL (production uses S3-compatible object storage).
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {SAMPLE_PHOTOS.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setImageUrl(url)}
                  className={`overflow-hidden rounded-2xl border-2 text-left cursor-pointer ${
                    imageUrl === url ? 'border-primary' : 'border-outline'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={`Sample interior ${idx + 1}`} className="h-32 w-full object-cover" />
                  <p className="px-3 py-2 text-[12px] font-medium text-on-surface">
                    {imageUrl === url ? 'Selected Cover' : `Option ${idx + 1}`}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">
              5. Amenities &amp; Bedroom Equipment
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {AMENITY_OPTIONS.map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-outline bg-canvas px-3.5 py-2.5 text-[13px] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={amenities.includes(item)}
                    onChange={() => toggleAmenity(item)}
                    className="accent-obsidian"
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">
              6. House Rules &amp; Required Student Documents
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Smoking allowed', val: smokingAllowed, set: setSmokingAllowed },
                { label: 'Pets allowed', val: petsAllowed, set: setPetsAllowed },
                { label: 'Couples allowed', val: couplesAllowed, set: setCouplesAllowed },
                { label: 'Overnight guests permitted', val: overnightGuests, set: setOvernightGuests },
                { label: 'Landlord lives in property', val: landlordLivesIn, set: setLandlordLivesIn },
              ].map((rule) => (
                <label
                  key={rule.label}
                  className="flex items-center justify-between rounded-xl border border-outline bg-canvas px-4 py-3 text-[13px] cursor-pointer"
                >
                  <span className="font-medium text-on-surface">{rule.label}</span>
                  <input
                    type="checkbox"
                    checked={rule.val}
                    onChange={(e) => rule.set(e.target.checked)}
                    className="h-4 w-4 accent-obsidian"
                  />
                </label>
              ))}
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-[12px] text-amber-900">
              <strong>Privacy Guard (MVP):</strong> University acceptance letter or enrollment confirmation is supported. Passport scans and PESEL collection are disabled on-platform in MVP.
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">7. Pricing, Bills &amp; Deposit (PLN)</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Monthly Rent (PLN)</span>
                <input
                  type="number"
                  value={monthlyRent}
                  onChange={(e) => setMonthlyRent(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Utilities / Bills (PLN)</span>
                <input
                  type="number"
                  value={utilities}
                  onChange={(e) => setUtilities(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Security Deposit (PLN)</span>
                <input
                  type="number"
                  value={deposit}
                  onChange={(e) => setDeposit(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Admin Fee (PLN)</span>
                <input
                  type="number"
                  value={adminFee}
                  onChange={(e) => setAdminFee(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">8. Availability &amp; Check-In Rules</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Minimum Stay (Months)</span>
                <input
                  type="number"
                  value={minMonths}
                  onChange={(e) => setMinMonths(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Maximum Stay (Months)</span>
                <input
                  type="number"
                  value={maxMonths}
                  onChange={(e) => setMaxMonths(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Check-in Window</span>
                <input
                  value={checkInTime}
                  onChange={(e) => setCheckInTime(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-on-surface">Check-out Time</span>
                <input
                  value={checkOutTime}
                  onChange={(e) => setCheckOutTime(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
                />
              </label>
            </div>
          </div>
        )}

        {step === 8 && (
          <div className="space-y-4">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">9. Preview &amp; Submit for Moderation</h2>
            <div className="grid gap-3 rounded-xl border border-outline bg-canvas p-4 text-[13px] sm:grid-cols-2">
              <p><span className="text-muted">Title:</span> <strong>{title}</strong></p>
              <p><span className="text-muted">District:</span> <strong>{district}, Warsaw</strong></p>
              <p><span className="text-muted">Unit:</span> <strong>{unitName} ({areaSqm} m², {bedrooms} bed)</strong></p>
              <p><span className="text-muted">Monthly Total:</span> <strong>{Number(monthlyRent) + Number(utilities)} PLN/mo</strong></p>
              <p><span className="text-muted">Deposit:</span> <strong>{deposit} PLN</strong></p>
              <p><span className="text-muted">Stay Range:</span> <strong>{minMonths}–{maxMonths} months</strong></p>
              <p className="sm:col-span-2"><span className="text-muted">Amenities:</span> <strong>{amenities.join(', ')}</strong></p>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-outline bg-info/40 p-4 text-[13px] text-obsidian">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Submitting saves all details and places this listing in the <strong>Admin Moderation Queue</strong>. Once approved, students can discover and apply to it directly.
              </span>
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-outline pt-5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-outline px-4 py-2 text-[13px] font-medium text-on-surface disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-5 py-2 text-[13px] font-semibold text-white cursor-pointer"
            >
              Next Step
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-2.5 text-[13px] font-semibold text-white cursor-pointer"
            >
              Submit for Moderation
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
