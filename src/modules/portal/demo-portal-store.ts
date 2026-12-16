'use client';

export type DemoRequestStatus =
  | 'PENDING_HOST'
  | 'RESERVED_PENDING_PAYMENT'
  | 'CONFIRMED'
  | 'REJECTED'
  | 'CANCELLED';

export type DemoListingModStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'PUBLISHED'
  | 'CHANGES_REQUESTED'
  | 'REJECTED'
  | 'SUSPENDED';

export interface DemoBookingRequest {
  id: string;
  slug: string;
  listingHeadline: string;
  unitName: string;
  district: string;
  landlordEmail: string;
  landlordName: string;
  studentName: string;
  studentEmail: string;
  university: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  estimatedTotalMinor: number;
  currency: 'PLN' | 'EUR';
  note: string;
  status: DemoRequestStatus;
  createdAt: string;
}

export interface DemoLandlordListing {
  id: string;
  slug: string;
  headline: string;
  summary: string;
  propertyType: 'PRIVATE_ROOM' | 'STUDIO' | 'APARTMENT' | 'STUDENT_RESIDENCE' | 'SHARED_ROOM';
  district: string;
  city: string;
  privateStreetAddress: string;
  floorInfo: string;
  unitName: string;
  areaSqm: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  monthlyRentPln: number;
  utilitiesPln: number;
  depositPln: number;
  adminFeePln: number;
  minMonths: number;
  maxMonths: number;
  checkInTime: string;
  checkOutTime: string;
  amenities: string[];
  houseRules: {
    smokingAllowed: boolean;
    petsAllowed: boolean;
    couplesAllowed: boolean;
    overnightGuests: boolean;
    landlordLivesIn: boolean;
  };
  requiredDocs: string[];
  cancellationPolicy: string;
  landlordName: string;
  landlordEmail: string;
  imageUrl: string;
  status: DemoListingModStatus;
  moderationReason?: string;
  createdAt: string;
}

export interface DemoSiteConfig {
  holdDurationHours: number;
  sandboxPaymentEnabled: boolean;
  defaultLanguage: 'pl' | 'en' | 'de' | 'es' | 'fr' | 'it' | 'pt';
  defaultCurrency: 'PLN' | 'EUR';
  maxPendingRequestsPerStudent: number;
  requireAdminModeration: boolean;
  hidePrivateAddressUntilConfirmed: boolean;
  allowInstantLandlordOnboarding: boolean;
  activeDistricts: string[];
  enabledPropertyTypes: string[];
  pagesEnabled: {
    homepage: boolean;
    accommodation: boolean;
    howItWorks: boolean;
    landlords: boolean;
    guarantee: boolean;
    blog: boolean;
    faq: boolean;
    contact: boolean;
    legalDraftBanner: boolean;
  };
  portalAnnouncement: string;
}

const REQUESTS_KEY = 'kwartier_demo_requests_v2';
const SAVED_KEY = 'kwartier_demo_saved_slugs_v1';
const LANDLORD_LISTINGS_KEY = 'kwartier_demo_landlord_listings_v1';
const SITE_CONFIG_KEY = 'kwartier_demo_site_config_v1';
const STORE_EVENT = 'kwartier:demo-store-updated';

const DEFAULT_SAVED_SLUGS = [
  'srodmiescie-studio-metro-centrum',
  'mokotow-bright-room-metro-raclawicka',
];

const DEFAULT_REQUESTS: DemoBookingRequest[] = [
  {
    id: 'REQ-4812',
    slug: 'mokotow-bright-room-metro-raclawicka',
    listingHeadline: 'Sunlit Private Room near Metro Racławicka',
    unitName: 'Room A — South Window',
    district: 'Mokotów',
    landlordEmail: 'landlord@demo.kwartier.eu',
    landlordName: 'Marek Zieliński',
    studentName: 'Anna Kowalska',
    studentEmail: 'student@demo.kwartier.eu',
    university: 'University of Warsaw · Erasmus+',
    checkIn: '2026-10-01',
    checkOut: '2027-02-28',
    guests: 1,
    estimatedTotalMinor: 1125000,
    currency: 'PLN',
    note: 'Quiet architecture student arriving Sep 30. University acceptance letter ready.',
    status: 'PENDING_HOST',
    createdAt: '2026-09-12T10:15:00.000Z',
  },
  {
    id: 'REQ-4819',
    slug: 'srodmiescie-studio-metro-centrum',
    listingHeadline: 'Quiet Corner Studio — Śródmieście Południowe',
    unitName: 'Studio 12B',
    district: 'Śródmieście',
    landlordEmail: 'landlord@demo.kwartier.eu',
    landlordName: 'Marek Zieliński',
    studentName: 'Lucas Meyer',
    studentEmail: 'lucas.meyer@student.example',
    university: 'Warsaw University of Technology',
    checkIn: '2026-10-01',
    checkOut: '2027-06-30',
    guests: 1,
    estimatedTotalMinor: 3195000,
    currency: 'PLN',
    note: 'Full academic year stay with reliable fiber internet.',
    status: 'PENDING_HOST',
    createdAt: '2026-09-13T14:40:00.000Z',
  },
];

const DEFAULT_LANDLORD_LISTINGS: DemoLandlordListing[] = [
  {
    id: 'LST-204',
    slug: 'ochota-sunny-room-banacha-campus',
    headline: 'Sunny Private Room — Ochota near Banacha Campus',
    summary:
      'Bright 16 m² private student bedroom 6 minutes from UW Ochota Campus with study desk, fiber Wi-Fi, and shared modern kitchen.',
    propertyType: 'PRIVATE_ROOM',
    district: 'Ochota',
    city: 'Warsaw',
    privateStreetAddress: 'ul. Grójecka 74/15, 02-359 Warsaw',
    floorInfo: '4th floor · Elevator available',
    unitName: 'Room B — Park View',
    areaSqm: 16,
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 1,
    monthlyRentPln: 2150,
    utilitiesPln: 320,
    depositPln: 2200,
    adminFeePln: 0,
    minMonths: 4,
    maxMonths: 12,
    checkInTime: '14:00 – 20:00',
    checkOutTime: 'Before 11:00',
    amenities: ['High-Speed Wi-Fi', 'Study Desk & Chair', 'Central Heating', 'Washing Machine', 'Equipped Kitchen'],
    houseRules: {
      smokingAllowed: false,
      petsAllowed: false,
      couplesAllowed: false,
      overnightGuests: true,
      landlordLivesIn: false,
    },
    requiredDocs: ['University acceptance letter', 'Student enrollment confirmation'],
    cancellationPolicy: 'Standard Academic — Free cancellation before landlord acceptance.',
    landlordName: 'Marek Zieliński',
    landlordEmail: 'landlord@demo.kwartier.eu',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    status: 'SUBMITTED',
    createdAt: '2026-09-14T08:30:00.000Z',
  },
];

export const DEFAULT_SITE_CONFIG: DemoSiteConfig = {
  holdDurationHours: 48,
  sandboxPaymentEnabled: true,
  defaultLanguage: 'pl',
  defaultCurrency: 'PLN',
  maxPendingRequestsPerStudent: 5,
  requireAdminModeration: true,
  hidePrivateAddressUntilConfirmed: true,
  allowInstantLandlordOnboarding: true,
  activeDistricts: ['Śródmieście', 'Mokotów', 'Wola', 'Ochota', 'Praga-Północ', 'Żoliborz'],
  enabledPropertyTypes: ['PRIVATE_ROOM', 'STUDIO', 'APARTMENT', 'STUDENT_RESIDENCE', 'SHARED_ROOM'],
  pagesEnabled: {
    homepage: true,
    accommodation: true,
    howItWorks: true,
    landlords: true,
    guarantee: true,
    blog: true,
    faq: true,
    contact: true,
    legalDraftBanner: true,
  },
  portalAnnouncement: 'Warsaw Winter Semester 2026/27 bookings are open with verified 48h holds.',
};

function notify() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(STORE_EVENT));
  }
}

export function subscribeDemoStore(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

export function getSavedSlugs(): string[] {
  if (typeof window === 'undefined') return DEFAULT_SAVED_SLUGS;
  try {
    const raw = window.localStorage.getItem(SAVED_KEY);
    if (!raw) return DEFAULT_SAVED_SLUGS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_SAVED_SLUGS;
  } catch {
    return DEFAULT_SAVED_SLUGS;
  }
}

export function toggleSavedSlug(slug: string): string[] {
  const current = getSavedSlugs();
  const next = current.includes(slug) ? current.filter((s) => s !== slug) : [slug, ...current];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    notify();
  }
  return next;
}

export function getDemoRequests(): DemoBookingRequest[] {
  if (typeof window === 'undefined') return DEFAULT_REQUESTS;
  try {
    const raw = window.localStorage.getItem(REQUESTS_KEY);
    if (!raw) return DEFAULT_REQUESTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_REQUESTS;
  } catch {
    return DEFAULT_REQUESTS;
  }
}

export function addDemoRequest(
  input: Omit<DemoBookingRequest, 'id' | 'status' | 'createdAt' | 'landlordEmail' | 'landlordName'> & {
    landlordEmail?: string;
    landlordName?: string;
  },
): DemoBookingRequest {
  const created: DemoBookingRequest = {
    ...input,
    landlordEmail: input.landlordEmail ?? 'landlord@demo.kwartier.eu',
    landlordName: input.landlordName ?? 'Marek Zieliński',
    id: `REQ-${Math.floor(5000 + Math.random() * 4900)}`,
    status: 'PENDING_HOST',
    createdAt: new Date().toISOString(),
  };
  const next = [created, ...getDemoRequests()];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
    notify();
  }
  return created;
}

export function updateDemoRequestStatus(id: string, status: DemoRequestStatus): DemoBookingRequest[] {
  const next = getDemoRequests().map((r) => (r.id === id ? { ...r, status } : r));
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
    notify();
  }
  return next;
}

export function getDemoLandlordListings(): DemoLandlordListing[] {
  if (typeof window === 'undefined') return DEFAULT_LANDLORD_LISTINGS;
  try {
    const raw = window.localStorage.getItem(LANDLORD_LISTINGS_KEY);
    if (!raw) return DEFAULT_LANDLORD_LISTINGS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_LANDLORD_LISTINGS;
  } catch {
    return DEFAULT_LANDLORD_LISTINGS;
  }
}

export function addDemoLandlordListing(
  input: Omit<DemoLandlordListing, 'id' | 'slug' | 'status' | 'createdAt'>,
): DemoLandlordListing {
  const num = Math.floor(300 + Math.random() * 690);
  const slugBase = input.headline
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  const created: DemoLandlordListing = {
    ...input,
    id: `LST-${num}`,
    slug: `${slugBase || 'warsaw-stay'}-${num}`,
    status: 'SUBMITTED',
    createdAt: new Date().toISOString(),
  };
  const next = [created, ...getDemoLandlordListings()];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LANDLORD_LISTINGS_KEY, JSON.stringify(next));
    notify();
  }
  return created;
}

export function updateDemoLandlordListingStatus(
  id: string,
  status: DemoListingModStatus,
  moderationReason?: string,
): DemoLandlordListing[] {
  const next = getDemoLandlordListings().map((item) =>
    item.id === id ? { ...item, status, moderationReason: moderationReason ?? item.moderationReason } : item,
  );
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LANDLORD_LISTINGS_KEY, JSON.stringify(next));
    notify();
  }
  return next;
}

export function getDemoSiteConfig(): DemoSiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    return { ...DEFAULT_SITE_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveDemoSiteConfig(next: DemoSiteConfig): DemoSiteConfig {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(next));
    notify();
  }
  return next;
}
