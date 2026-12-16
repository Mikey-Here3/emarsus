/**
 * [DEMO SEED] Development seed script for ErasmusHousing.org (Warsaw MVP).
 * Clearly tagged as test/demonstration data — never run automatically in production.
 */
import { PrismaClient, UserRole, PropertyType, ListingStatus, PricingModel, Currency, VerificationStatus, ImageModerationStatus, PropertyStatus } from '@prisma/client';
import { hashPassword } from '../src/lib/security/password';

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to run demo seed in production.');
  }

  // 1. Default Platform Settings (OD-02: configurable hold duration, never hardcoded)
  await prisma.platformSetting.upsert({
    where: { key: 'booking_hold_duration_hours' },
    update: {},
    create: {
      key: 'booking_hold_duration_hours',
      valueJson: { hours: 48, note: 'Editable in Admin Settings (OD-02)' },
    },
  });

  await prisma.platformSetting.upsert({
    where: { key: 'sandbox_payments_enabled' },
    update: {},
    create: {
      key: 'sandbox_payments_enabled',
      valueJson: { enabled: true, mode: 'SANDBOX_DEMO_ONLY' },
    },
  });

  // 2. Core Amenities Catalog
  const amenities = [
    { code: 'wifi', label: 'High-Speed Wi-Fi', category: 'Connectivity' },
    { code: 'desk', label: 'Study Desk & Chair', category: 'Study' },
    { code: 'washer', label: 'Washing Machine', category: 'Appliances' },
    { code: 'kitchen', label: 'Equipped Kitchen', category: 'Kitchen' },
    { code: 'heating', label: 'Central Heating', category: 'Comfort' },
    { code: 'elevator', label: 'Elevator', category: 'Accessibility' },
    { code: 'transit', label: 'Near Metro / Tram', category: 'Location' },
    { code: 'bills_included', label: 'Bills Summary Disclosed', category: 'Utilities' },
  ];

  for (const a of amenities) {
    await prisma.amenity.upsert({
      where: { code: a.code },
      update: { label: a.label, category: a.category },
      create: a,
    });
  }

  // 3. Demo Users (clearly marked demo accounts)
  const demoPass = await hashPassword('ErasmusDemo!2026');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@demo.erasmushousing.org' },
    update: {},
    create: {
      email: 'admin@demo.erasmushousing.org',
      passwordHash: demoPass,
      fullName: 'Warsaw Operations Admin [DEMO]',
      role: UserRole.SUPER_ADMIN,
      emailVerifiedAt: new Date(),
    },
  });

  const landlord = await prisma.user.upsert({
    where: { email: 'landlord@demo.erasmushousing.org' },
    update: {},
    create: {
      email: 'landlord@demo.erasmushousing.org',
      passwordHash: demoPass,
      fullName: 'Marek Kowalski [DEMO]',
      role: UserRole.LANDLORD,
      emailVerifiedAt: new Date(),
      landlordProfile: {
        create: {
          displayName: 'Mokotów Student Living [DEMO]',
          legalName: 'Mokotow Student Living Sp. z o.o. (Demo)',
          operatingCity: 'Warsaw',
          bio: 'Verified Warsaw student accommodation host near Metro Pole Mokotowskie.',
          verificationStatus: VerificationStatus.APPROVED,
          verifiedAt: new Date(),
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: 'student@demo.erasmushousing.org' },
    update: {},
    create: {
      email: 'student@demo.erasmushousing.org',
      passwordHash: demoPass,
      fullName: 'Sofia Martinez [DEMO]',
      role: UserRole.STUDENT,
      emailVerifiedAt: new Date(),
      studentProfile: {
        create: {
          university: 'University of Warsaw',
          exchangeProgram: 'Erasmus+ Autumn Semester',
          nationality: 'Spain',
        },
      },
    },
  });

  // 4. Demo Published Warsaw Listing (clearly tagged test seed)
  const existingListing = await prisma.listing.findUnique({
    where: { slug: 'mokotow-bright-student-studio-demo' },
  });

  if (!existingListing) {
    const property = await prisma.property.create({
      data: {
        landlordId: landlord.id,
        title: 'Bright Student Studio near Pole Mokotowskie [DEMO SEED]',
        propertyType: PropertyType.STUDIO,
        description:
          'Quiet, sunlit studio apartment tailored for Erasmus and exchange students. Within walking distance of SGH Warsaw School of Economics and Metro Pole Mokotowskie.',
        city: 'Warsaw',
        district: 'Mokotów',
        timezone: 'Europe/Warsaw',
        streetAddressPrivate: 'ul. Rakowiecka 41/12, 02-521 Warszawa (PRIVATE)',
        postalCode: '02-521',
        publicAreaSummary: 'Mokotów — 6 min walk to Metro Pole Mokotowskie & SGH',
        accessibilityInfo: 'Elevator access from ground floor; step-free lobby.',
        checkInOutRules: 'Check-in from 14:00, check-out by 11:00 (Europe/Warsaw).',
        houseRules: { smoking: false, pets: false, quietHours: '22:00–07:00' },
        status: PropertyStatus.ACTIVE,
      },
    });

    const unit = await prisma.unit.create({
      data: {
        propertyId: property.id,
        inventoryCode: 'MOK-STUDIO-01',
        name: 'Studio Unit 01 (3rd Floor)',
        unitType: 'STUDIO',
        maxGuests: 2,
        bedrooms: 1,
        bathrooms: 1,
        sizeSqm: 28,
      },
    });

    await prisma.pricingRule.create({
      data: {
        unitId: unit.id,
        pricingModel: PricingModel.PER_MONTH,
        currency: Currency.PLN,
        baseAmountMinor: 320000, // 3,200.00 PLN
        depositMinor: 320000,
        utilitiesMinor: 45000, // 450.00 PLN
        mandatoryChargesMinor: 15000, // 150.00 PLN
        minStayDays: 30,
        maxStayDays: 365,
      },
    });

    const listing = await prisma.listing.create({
      data: {
        propertyId: property.id,
        unitId: unit.id,
        slug: 'mokotow-bright-student-studio-demo',
        headline: 'Bright Student Studio near Metro Pole Mokotowskie',
        summary: 'Furnished 28 m² studio with study desk, fiber Wi-Fi, and full kitchen in Mokotów.',
        status: ListingStatus.PUBLISHED,
        featured: true,
        publishedAt: new Date(),
        images: {
          create: [
            {
              storageKey: 'demo/mokotow-studio-1.jpg',
              url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
              altText: 'Sunlit Warsaw student studio living and study space',
              sortOrder: 0,
              isPrimary: true,
              moderationStatus: ImageModerationStatus.APPROVED,
            },
          ],
        },
      },
    });

    await prisma.auditLog.create({
      data: {
        actorId: admin.id,
        actorRole: UserRole.SUPER_ADMIN,
        action: 'SEED_LISTING_PUBLISHED',
        entityType: 'Listing',
        entityId: listing.id,
        reason: 'Development demo seed',
      },
    });
  }

  console.log('[DEMO SEED] ErasmusHousing.org Warsaw seed completed.');
}

main()
  .catch((err) => {
    console.error('[DEMO SEED] Failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
