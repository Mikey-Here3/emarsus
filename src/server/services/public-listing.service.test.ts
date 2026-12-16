import { describe, expect, it } from 'vitest';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';
import { PublicListingService } from '@/server/services/public-listing.service';

describe('Public Marketplace Listing Service & Privacy Redaction (AT-06, AT-07, AT-16)', () => {
  it('filters Warsaw listings by district, property type, guests, and currency', async () => {
    const mokotow = await PublicListingService.searchPublished({ district: 'Mokotów' });
    expect(mokotow.items.length).toBeGreaterThan(0);
    expect(mokotow.items.every((l) => l.property.district === 'Mokotów')).toBe(true);

    const eurOnly = await PublicListingService.searchPublished({ currency: 'EUR' });
    expect(eurOnly.items.length).toBeGreaterThan(0);
    expect(eurOnly.items.every((l) => l.startingCurrency === 'EUR')).toBe(true);

    const threeStudents = await PublicListingService.searchPublished({ guests: 3 });
    expect(threeStudents.items.every((l) => l.maxGuests >= 3)).toBe(true);
  });

  it('sorts listings accurately by price ascending and descending', async () => {
    const asc = await PublicListingService.searchPublished({ sort: 'price_asc', pageSize: 10 });
    for (let i = 1; i < asc.items.length; i++) {
      expect(asc.items[i]!.startingPriceMinor).toBeGreaterThanOrEqual(
        asc.items[i - 1]!.startingPriceMinor,
      );
    }

    const desc = await PublicListingService.searchPublished({ sort: 'price_desc', pageSize: 10 });
    for (let i = 1; i < desc.items.length; i++) {
      expect(desc.items[i]!.startingPriceMinor).toBeLessThanOrEqual(
        desc.items[i - 1]!.startingPriceMinor,
      );
    }
  });

  it('never exposes private street address or landlord contact PII in public DTOs (AT-07)', () => {
    for (const listing of DEMO_SEED_LISTINGS) {
      const serialized = JSON.stringify(listing);
      expect(serialized).not.toContain('streetAddressPrivate');
      expect(serialized).not.toContain('legalName');
      expect(serialized).not.toContain('passwordHash');
      expect(serialized).not.toContain('@');
    }
  });

  it('returns null for unknown or unpublished slugs', async () => {
    const { listing } = await PublicListingService.getPublishedBySlug('non-existent-draft-listing');
    expect(listing).toBeNull();
  });
});
