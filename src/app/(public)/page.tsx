import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Euro,
  FileCheck2,
  Globe,
  Headphones,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { VBT } from '@/components/i18n/vbt';
import { CommunityPreview } from '@/components/marketplace/community-preview';
import { ErasmusHero } from '@/components/marketplace/erasmus-hero';
import { ListingCard } from '@/components/marketplace/listing-card';
import {
  MarkerHighlight,
  SpotlightSurface,
  SquiggleUnderline,
} from '@/components/motion/text-effects';
import { Container } from '@/components/ui/card';
import { PublicListingService } from '@/server/services/public-listing.service';

export const dynamic = 'force-dynamic';

const TENANT_PROTECTION_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Manual host & listing review',
    body: 'Every landlord and property is reviewed before publication so unverified listings never appear publicly.',
    accent: 'text-[#003399] bg-[#EAF0F8]',
  },
  {
    icon: Clock,
    title: 'Exclusive reservation hold',
    body: 'Once a landlord accepts your request, the room is held exclusively for you so no one else can double-book your dates.',
    accent: 'text-[#286C59] bg-[#E6F2EE]',
  },
  {
    icon: FileCheck2,
    title: 'Locked price breakdown',
    body: 'Rent, utilities, and security deposit are itemized upfront and saved as an immutable snapshot on confirmation.',
    accent: 'text-[#003399] bg-[#EAF0F8]',
  },
  {
    icon: Lock,
    title: 'Privacy-first documentation',
    body: 'No passport scans or PESEL uploads required on-platform, and private street addresses remain protected until confirmed.',
    accent: 'text-[#286C59] bg-[#E6F2EE]',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    codeKey: 'howStep1Code' as const,
    titleKey: 'howStep1Title' as const,
    bodyKey: 'howStep1Body' as const,
    image:
      'https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=900&q=80',
    alt: 'Warsaw historic cityscape awaiting arriving students',
  },
  {
    codeKey: 'howStep2Code' as const,
    titleKey: 'howStep2Title' as const,
    bodyKey: 'howStep2Body' as const,
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    alt: 'Bright cosy student studio room in Warsaw',
  },
  {
    codeKey: 'howStep3Code' as const,
    titleKey: 'howStep3Title' as const,
    bodyKey: 'howStep3Body' as const,
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    alt: 'International students smiling together outdoors',
  },
];

const TRUST_ITEMS = [
  {
    icon: Headphones,
    titleKey: 'trust1Title' as const,
    bodyKey: 'trust1Body' as const,
    accent: 'text-[#003399] bg-[#EAF0F8]',
  },
  {
    icon: CheckCircle2,
    titleKey: 'trust2Title' as const,
    bodyKey: 'trust2Body' as const,
    accent: 'text-[#286C59] bg-[#E6F2EE]',
  },
  {
    icon: Euro,
    titleKey: 'trust3Title' as const,
    bodyKey: 'trust3Body' as const,
    accent: 'text-[#003399] bg-[#EAF0F8]',
  },
  {
    icon: Globe,
    titleKey: 'trust4Title' as const,
    bodyKey: 'trust4Body' as const,
    accent: 'text-[#286C59] bg-[#E6F2EE]',
  },
];

export default async function HomePage() {
  const { items: featuredListings, source } = await PublicListingService.getFeaturedPublished(3);

  return (
    <div className="bg-neutral">
      {/* 01 · Hero Section */}
      <ErasmusHero />

      {/* 02 · Tenant Protection (Directly below Hero) */}
      <section className="bg-neutral py-14 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-heading text-[28px] font-bold tracking-tight text-[#172B4D] sm:text-[38px]">
                <MarkerHighlight>Tenant Protection</MarkerHighlight> built into every stay
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-secondary">
                Practical safeguards that protect international students from unverified listings,
                double-booked rooms, and unexpected charges.
              </p>
            </div>
            <Link
              href="/guarantee"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-outline bg-white px-4 py-2 text-[13px] font-semibold text-[#003399] transition-colors hover:border-[#003399] hover:bg-[#003399] hover:text-white"
            >
              <span>Learn about protection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TENANT_PROTECTION_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightSurface
                  key={item.title}
                  className="rounded-2xl border border-outline bg-[#F6F4EC]/55 p-6 transition-all hover:border-[#003399]/35"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-[17px] font-semibold text-[#172B4D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-secondary">{item.body}</p>
                </SpotlightSurface>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 03 · How ErasmusHousing Works — Shifted up directly below Tenant Protection */}
      <section className="border-t border-outline bg-[#F6F4EC] py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-heading text-[28px] font-bold tracking-tight text-[#172B4D] sm:text-[38px]">
              <VBT k="howTitlePrefix" />{' '}
              <MarkerHighlight>
                <VBT k="howTitleAccent" />
              </MarkerHighlight>
            </h2>
            <p className="mt-2 text-[15px] text-secondary">
              <VBT k="howSub" />
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <SpotlightSurface
                key={step.codeKey}
                className="flex flex-col rounded-2xl border border-outline bg-neutral transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(23,43,77,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#003399]">
                    <VBT k={step.codeKey} />
                  </p>
                  <h3 className="mt-2 font-heading text-[20px] font-semibold text-[#172B4D]">
                    <VBT k={step.titleKey} />
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-secondary">
                    <VBT k={step.bodyKey} />
                  </p>
                </div>
              </SpotlightSurface>
            ))}
          </div>

          <p className="mt-7 font-heading text-[15px] font-semibold text-[#286C59]">
            <VBT k="howClosing" />
          </p>
        </Container>
      </section>

      {/* 04 · Featured Listings ("Find a safe student place to call home") */}
      <section className="border-t border-outline bg-neutral py-14 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-[28px] font-bold tracking-tight text-[#172B4D] sm:text-[38px]">
                <VBT k="featuredTitlePrefix" />{' '}
                <SquiggleUnderline color="#286C59">
                  <VBT k="featuredTitleAccent" />
                </SquiggleUnderline>
              </h2>
              <p className="mt-1.5 text-[15px] text-secondary">
                <VBT k="featuredSub" />
              </p>
            </div>
            <Link
              href="/accommodation"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-outline bg-white px-4 py-2 text-[13px] font-semibold text-[#003399] transition-colors hover:border-[#003399] hover:bg-[#003399] hover:text-white"
            >
              <span>
                <VBT k="featuredBrowseAll" />
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {source === 'demo-seed-fallback' ? (
            <p className="mt-5 text-[12px] text-muted">
              <VBT k="sampleListingsNote" />
            </p>
          ) : null}
        </Container>
      </section>

      {/* 05 · Erasmus Student Community */}
      <section className="border-t border-outline bg-[#F6F4EC] py-14 sm:py-20">
        <Container>
          <CommunityPreview />
        </Container>
      </section>

      {/* 06 · Trust and Benefits (Final Homepage Section) */}
      <section className="border-t border-outline bg-neutral py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-heading text-[28px] font-bold tracking-tight text-[#172B4D] sm:text-[38px]">
              <VBT k="trustTitle" />
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-secondary">
              <span className="inline-flex flex-wrap items-baseline gap-2">
                <span className="text-muted line-through decoration-[#003399]/60 decoration-2">
                  <VBT k="trustStrikeOld" />
                </span>
                <span className="font-semibold text-[#286C59]">
                  <VBT k="trustStrikeNew" />
                </span>
              </span>{' '}
              <VBT k="trustSub" />
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightSurface
                  key={item.titleKey}
                  className="rounded-2xl border border-outline bg-[#F6F4EC]/55 p-6 shadow-[0_4px_16px_rgba(23,43,77,0.03)] transition-colors hover:border-[#003399]/30"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[17px] font-semibold text-[#172B4D]">
                        <VBT k={item.titleKey} />
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-secondary">
                        <VBT k={item.bodyKey} />
                      </p>
                    </div>
                  </div>
                </SpotlightSurface>
              );
            })}
          </div>

          {/* Closing Trust Element */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#286C59]/25 bg-[#E6F2EE] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#286C59]" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-[16px] font-semibold text-[#172B4D]">
                  <VBT k="trustBannerTitle" />
                </h3>
                <p className="mt-0.5 text-[14px] text-[#172B4D]/85">
                  <VBT k="trustBannerBody" />
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
