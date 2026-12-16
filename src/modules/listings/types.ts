import type { Currency, PricingModel, PropertyType } from '@prisma/client';

/**
 * Public-safe listing DTO (SRS FR-009 / FR-019 / NFR-020 / AT-07).
 * Strictly omits streetAddressPrivate, landlord legalName, email, phone, and private evidence keys.
 */
export interface PublicUnitDTO {
  id: string;
  inventoryCode: string;
  name: string;
  unitType: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  sizeSqm: number | null;
  pricing: {
    pricingModel: PricingModel;
    currency: Currency;
    baseAmountMinor: number;
    depositMinor: number;
    utilitiesMinor: number;
    mandatoryChargesMinor: number;
    minStayDays: number;
    maxStayDays: number | null;
  };
}

export interface PublicListingDTO {
  id: string;
  slug: string;
  headline: string;
  summary: string;
  featured: boolean;
  publishedAt: string | null;
  isDemoSeed: boolean;
  property: {
    id: string;
    title: string;
    propertyType: PropertyType;
    description: string;
    city: string;
    district: string;
    timezone: string;
    publicAreaSummary: string;
    accessibilityInfo: string | null;
    checkInOutRules: string | null;
    houseRules: Record<string, unknown>;
    amenities: { code: string; label: string; category: string }[];
  };
  provider: {
    displayName: string;
    providerType: 'INDIVIDUAL' | 'COMPANY';
    verified: boolean;
    verifiedAt: string | null;
    bio: string | null;
    avgResponseTime?: string;
    responseRate?: string;
    memberSince?: string;
  };
  images: {
    id: string;
    url: string;
    altText: string;
    isPrimary: boolean;
  }[];
  units: PublicUnitDTO[];
  startingPriceMinor: number;
  startingCurrency: Currency;
  startingPricingModel: PricingModel;
  maxGuests: number;
}

export interface ListingSearchParams {
  city?: string;
  district?: string;
  q?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  propertyType?: PropertyType;
  amenity?: string;
  verifiedOnly?: boolean;
  minPrice?: number; // major units
  maxPrice?: number; // major units
  currency?: Currency;
  sort?: 'recommended' | 'price_asc' | 'price_desc' | 'newest';
  page?: number;
  pageSize?: number;
}

export interface ListingSearchResult {
  items: PublicListingDTO[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  source: 'database' | 'demo-seed-fallback';
}

export const WARSAW_DISTRICTS = [
  'Śródmieście',
  'Mokotów',
  'Wola',
  'Ochota',
  'Praga-Północ',
  'Żoliborz',
  'Powiśle',
  'Ursynów',
] as const;

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  PRIVATE_ROOM: 'Private Room',
  SHARED_ROOM: 'Shared Room',
  STUDIO: 'Studio',
  APARTMENT: 'Apartment',
  STUDENT_RESIDENCE: 'Student Residence',
};
