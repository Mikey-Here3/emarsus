import { prisma } from '@/lib/database/prisma';
import { toUtcDateOnly } from '@/lib/utilities/dates';
import { logger } from '@/lib/utilities/logger';
import { INVENTORY_BLOCKING_STATUSES } from '@/modules/bookings/state-machine';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';
import type {
  ListingSearchParams,
  ListingSearchResult,
  PublicListingDTO,
  PublicUnitDTO,
} from '@/modules/listings/types';

function filterAndSortInMemory(
  sourceItems: PublicListingDTO[],
  params: ListingSearchParams,
): { items: PublicListingDTO[]; total: number; page: number; pageSize: number; totalPages: number } {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(24, Math.max(1, params.pageSize ?? 9));

  let filtered = [...sourceItems];

  if (params.city) {
    const cityTarget = params.city.trim().toLowerCase();
    filtered = filtered.filter((item) => item.property.city.toLowerCase().includes(cityTarget));
  }

  if (params.district) {
    const target = params.district.trim().toLowerCase();
    filtered = filtered.filter((item) => item.property.district.toLowerCase().includes(target));
  }

  if (params.amenity) {
    const code = params.amenity.trim().toLowerCase();
    filtered = filtered.filter((item) =>
      item.property.amenities.some((a) => a.code.toLowerCase() === code),
    );
  }

  if (params.verifiedOnly) {
    filtered = filtered.filter((item) => item.provider.verified);
  }

  if (params.q) {
    const query = params.q.trim().toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.headline.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.property.district.toLowerCase().includes(query) ||
        item.property.publicAreaSummary.toLowerCase().includes(query),
    );
  }

  if (params.propertyType) {
    filtered = filtered.filter((item) => item.property.propertyType === params.propertyType);
  }

  if (params.guests && params.guests > 0) {
    filtered = filtered.filter((item) => item.maxGuests >= params.guests!);
  }

  if (params.currency) {
    filtered = filtered.filter((item) => item.startingCurrency === params.currency);
  }

  if (params.minPrice !== undefined) {
    const minMinor = Math.round(params.minPrice * 100);
    filtered = filtered.filter((item) => item.startingPriceMinor >= minMinor);
  }

  if (params.maxPrice !== undefined) {
    const maxMinor = Math.round(params.maxPrice * 100);
    filtered = filtered.filter((item) => item.startingPriceMinor <= maxMinor);
  }

  switch (params.sort) {
    case 'price_asc':
      filtered.sort((a, b) => a.startingPriceMinor - b.startingPriceMinor);
      break;
    case 'price_desc':
      filtered.sort((a, b) => b.startingPriceMinor - a.startingPriceMinor);
      break;
    case 'newest':
      filtered.sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
      break;
    default:
      filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  return { items, total, page, pageSize, totalPages };
}

/**
 * Authoritative Public Marketplace Listing Service.
 * Strictly returns ONLY PUBLISHED listings and strips private address / landlord PII (FR-009, FR-019, AT-07).
 * Falls back to clearly tagged DEMO_SEED_LISTINGS only in non-production environments when DB is offline.
 */
export const PublicListingService = {
  async searchPublished(params: ListingSearchParams = {}): Promise<ListingSearchResult> {
    const page = Math.max(1, params.page ?? 1);
    const pageSize = Math.min(24, Math.max(1, params.pageSize ?? 9));

    if (!process.env.DATABASE_URL && process.env.NODE_ENV !== 'production') {
      const paged = filterAndSortInMemory(DEMO_SEED_LISTINGS, { ...params, page, pageSize });
      return { ...paged, source: 'demo-seed-fallback' };
    }

    try {
      const checkIn = params.checkIn ? toUtcDateOnly(params.checkIn) : undefined;
      const checkOut = params.checkOut ? toUtcDateOnly(params.checkOut) : undefined;
      const hasValidDates = Boolean(checkIn && checkOut && checkOut > checkIn);

      const rows = await prisma.listing.findMany({
        where: {
          status: 'PUBLISHED',
          property: {
            ...(params.district
              ? { district: { contains: params.district.trim(), mode: 'insensitive' } }
              : {}),
            ...(params.propertyType ? { propertyType: params.propertyType } : {}),
            units: {
              some: {
                isActive: true,
                ...(params.guests ? { maxGuests: { gte: params.guests } } : {}),
                ...(hasValidDates
                  ? {
                      availabilityBlocks: {
                        none: { startDate: { lt: checkOut! }, endDate: { gt: checkIn! } },
                      },
                      bookings: {
                        none: {
                          status: { in: [...INVENTORY_BLOCKING_STATUSES] },
                          checkIn: { lt: checkOut! },
                          checkOut: { gt: checkIn! },
                        },
                      },
                    }
                  : {}),
              },
            },
          },
        },
        include: {
          images: {
            where: { moderationStatus: 'APPROVED' },
            orderBy: [{ isPrimary: 'desc' }, { sortOrder: 'asc' }],
          },
          property: {
            select: {
              id: true,
              title: true,
              propertyType: true,
              description: true,
              city: true,
              district: true,
              timezone: true,
              publicAreaSummary: true,
              accessibilityInfo: true,
              checkInOutRules: true,
              houseRules: true,
              // NOTE: streetAddressPrivate is intentionally NOT selected
              amenities: { include: { amenity: true } },
              landlord: {
                select: {
                  landlordProfile: {
                    select: {
                      displayName: true,
                      providerType: true,
                      verificationStatus: true,
                      verifiedAt: true,
                      bio: true,
                      // NOTE: legalName and phone are intentionally NOT selected
                    },
                  },
                },
              },
              units: {
                where: { isActive: true },
                include: {
                  pricingRules: {
                    where: { isActive: true },
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                  },
                },
              },
            },
          },
        },
      });

      const mapped: PublicListingDTO[] = rows
        .map((row): PublicListingDTO | null => {
          const units: PublicUnitDTO[] = row.property.units
            .filter((u) => u.pricingRules.length > 0)
            .map((u) => {
              const rule = u.pricingRules[0]!;
              return {
                id: u.id,
                inventoryCode: u.inventoryCode,
                name: u.name,
                unitType: u.unitType,
                maxGuests: u.maxGuests,
                bedrooms: u.bedrooms,
                bathrooms: u.bathrooms,
                sizeSqm: u.sizeSqm,
                pricing: {
                  pricingModel: rule.pricingModel,
                  currency: rule.currency,
                  baseAmountMinor: rule.baseAmountMinor,
                  depositMinor: rule.depositMinor,
                  utilitiesMinor: rule.utilitiesMinor,
                  mandatoryChargesMinor: rule.mandatoryChargesMinor,
                  minStayDays: rule.minStayDays,
                  maxStayDays: rule.maxStayDays,
                },
              };
            });

          if (units.length === 0) return null;

          const cheapest = units.reduce((min, u) =>
            u.pricing.baseAmountMinor < min.pricing.baseAmountMinor ? u : min,
          );
          const maxGuests = units.reduce((max, u) => Math.max(max, u.maxGuests), 1);
          const lp = row.property.landlord.landlordProfile;

          return {
            id: row.id,
            slug: row.slug,
            headline: row.headline,
            summary: row.summary,
            featured: row.featured,
            publishedAt: row.publishedAt?.toISOString() ?? null,
            isDemoSeed: false,
            property: {
              id: row.property.id,
              title: row.property.title,
              propertyType: row.property.propertyType,
              description: row.property.description,
              city: row.property.city,
              district: row.property.district,
              timezone: row.property.timezone,
              publicAreaSummary: row.property.publicAreaSummary,
              accessibilityInfo: row.property.accessibilityInfo,
              checkInOutRules: row.property.checkInOutRules,
              houseRules: (row.property.houseRules ?? {}) as Record<string, unknown>,
              amenities: row.property.amenities.map((pa) => ({
                code: pa.amenity.code,
                label: pa.amenity.label,
                category: pa.amenity.category,
              })),
            },
            provider: {
              displayName: lp?.displayName ?? 'Verified Warsaw Host',
              providerType: lp?.providerType ?? 'INDIVIDUAL',
              verified: lp?.verificationStatus === 'APPROVED',
              verifiedAt: lp?.verifiedAt?.toISOString() ?? null,
              bio: lp?.bio ?? null,
            },
            images: row.images.map((img) => ({
              id: img.id,
              url: img.url,
              altText: img.altText,
              isPrimary: img.isPrimary,
            })),
            units,
            startingPriceMinor: cheapest.pricing.baseAmountMinor,
            startingCurrency: cheapest.pricing.currency,
            startingPricingModel: cheapest.pricing.pricingModel,
            maxGuests,
          };
        })
        .filter((x): x is PublicListingDTO => x !== null);

      const paged = filterAndSortInMemory(mapped, { ...params, page, pageSize });
      return { ...paged, source: 'database' };
    } catch (err) {
      if (process.env.NODE_ENV === 'production') {
        logger.error('Database query failed in production searchPublished', {
          error: err instanceof Error ? err.message : String(err),
        });
        throw err;
      }
      logger.warn('PostgreSQL unavailable in local dev; serving tagged DEMO_SEED_LISTINGS fallback');
      const paged = filterAndSortInMemory(DEMO_SEED_LISTINGS, { ...params, page, pageSize });
      return { ...paged, source: 'demo-seed-fallback' };
    }
  },

  async getFeaturedPublished(limit = 4): Promise<{ items: PublicListingDTO[]; source: 'database' | 'demo-seed-fallback' }> {
    const res = await this.searchPublished({ sort: 'recommended', page: 1, pageSize: limit });
    return { items: res.items, source: res.source };
  },

  async getPublishedBySlug(slug: string): Promise<{ listing: PublicListingDTO | null; related: PublicListingDTO[] }> {
    const all = await this.searchPublished({ page: 1, pageSize: 24 });
    const listing = all.items.find((item) => item.slug === slug) ?? null;
    if (!listing) {
      return { listing: null, related: [] };
    }
    const related = all.items
      .filter((item) => item.slug !== slug)
      .slice(0, 3);
    return { listing, related };
  },
};
