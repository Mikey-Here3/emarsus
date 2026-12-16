import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  KeyRound,
} from 'lucide-react';
import { T } from '@/components/i18n/t';
import { HeroFrameSequence } from '@/components/marketplace/hero-frame-sequence';
import { HeroSearchBar } from '@/components/marketplace/hero-search-bar';
import { HomeFaqAccordion } from '@/components/marketplace/home-faq-accordion';
import { InteractiveBookingShowcase } from '@/components/marketplace/interactive-booking-showcase';
import { InteractiveBudgetPlanner } from '@/components/marketplace/interactive-budget-planner';
import { InteractiveCampusCommute } from '@/components/marketplace/interactive-campus-commute';
import { InteractiveCategoryShowcase } from '@/components/marketplace/interactive-category-showcase';
import { InteractiveCityShowcase } from '@/components/marketplace/interactive-city-showcase';
import { InteractiveLandlordShowcase } from '@/components/marketplace/interactive-landlord-showcase';
import { InteractiveTrustComparison } from '@/components/marketplace/interactive-trust-comparison';
import { ListingCard } from '@/components/marketplace/listing-card';
import { InteractiveCanvasGrid } from '@/components/motion/interactive-canvas-grid';
import {
  ClipPathReveal,
  InfiniteMarquee,
  MagneticWrap,
  SpotlightCard,
  type MarqueeItem,
} from '@/components/motion/interactive-effects';
import {
  ScrollMaskedHeading,
  ScrollTriggerSection,
} from '@/components/motion/scroll-trigger-section';
import { SplineEntrance } from '@/components/motion/spline-transition';
import { Container } from '@/components/ui/card';
import { FUTURE_EUROPEAN_MARKETS } from '@/modules/locations/catalog';
import { PublicListingService } from '@/server/services/public-listing.service';

export const dynamic = 'force-dynamic';

const CAMPUS_MARQUEE_ITEMS: readonly MarqueeItem[] = [
  { label: 'University of Warsaw', kind: 'university' },
  { label: 'SGH Warsaw School of Economics', kind: 'university' },
  { label: 'Warsaw University of Technology', kind: 'university' },
  { label: 'Kozminski University', kind: 'university' },
  { label: 'Medical University of Warsaw', kind: 'university' },
  { label: 'Metro M1 & M2 Corridors', kind: 'transit' },
  { label: 'Mokotów · Śródmieście · Wola', kind: 'district' },
  { label: 'Jagiellonian University Kraków', kind: 'university' },
  { label: 'University of Wrocław', kind: 'city' },
  { label: 'Gdańsk University of Technology', kind: 'university' },
];

export default async function HomePage() {
  const { items: featuredListings } = await PublicListingService.getFeaturedPublished(4);

  return (
    <div className="-mt-[96px]">
      {/* 1. Full-Bleed Scroll-Activated 120-Frame Hero */}
      <HeroFrameSequence />

      {/* 1B. Seamless Transition into Wide Architectural Search Explorer */}
      <section className="relative z-20 bg-gradient-to-b from-[#1C1916] via-[#1C1916]/12 to-canvas px-4 pt-10 pb-14 sm:px-8">
        <SplineEntrance>
          <HeroSearchBar showLocationOptions />
        </SplineEntrance>
      </section>

      {/* 1C. Clean University & Transit Marquee */}
      <InfiniteMarquee items={CAMPUS_MARQUEE_ITEMS} />

      {/* 2. Two-Role Public Showcase: Students & Landlords ONLY (No Admin shown publicly) */}
      <ScrollTriggerSection className="bg-neutral py-20 sm:py-28">
        <Container>
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ScrollMaskedHeading>
                <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                  <T k="designedFor" />{' '}
                  <span className="font-editorial font-normal italic text-primary">
                    <T k="studentsAndLandlords" />
                  </span>
                </h2>
              </ScrollMaskedHeading>
            </div>
            <p className="text-[15px] leading-[24px] text-secondary lg:col-span-4">
              <T k="designedSub" />
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                icon: GraduationCap,
                roleKey: 'forStudentsTitle' as const,
                image:
                  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80',
                bodyKey: 'forStudentsBody' as const,
                ctaKey: 'forStudentsCta' as const,
                ctaHref: '/student-housing',
              },
              {
                icon: KeyRound,
                roleKey: 'forLandlordsTitle' as const,
                image:
                  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
                bodyKey: 'forLandlordsBody' as const,
                ctaKey: 'forLandlordsCta' as const,
                ctaHref: '/landlords',
              },
            ].map((item) => (
              <SpotlightCard key={item.roleKey} className="overflow-hidden rounded-[22px] p-0">
                <div className="flex h-full flex-col">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
                    <Image
                      src={item.image}
                      alt={item.roleKey}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-info text-obsidian">
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-[22px] font-semibold text-on-surface">
                        <T k={item.roleKey} />
                      </h3>
                    </div>
                    <p className="mt-3.5 flex-1 text-[15px] leading-[24px] text-secondary">
                      <T k={item.bodyKey} />
                    </p>
                    <div className="mt-6 border-t border-outline pt-4">
                      <Link
                        href={item.ctaHref}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-on-surface transition-colors hover:text-primary"
                      >
                        <T k={item.ctaKey} />
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Container>
      </ScrollTriggerSection>

      {/* 3. Verified Places in Warsaw — Interactive Canvas Boxes + Liquid Cursor Particles */}
      <ScrollTriggerSection className="relative overflow-hidden border-t border-outline bg-canvas py-20 sm:py-28">
        <InteractiveCanvasGrid />
        <Container className="relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <ScrollMaskedHeading>
              <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                <T k="verifiedPlacesIn" />{' '}
                <span className="font-editorial font-normal italic text-primary">Warsaw</span>
              </h2>
            </ScrollMaskedHeading>
            <MagneticWrap>
              <Link
                href="/accommodation"
                className="light-sweep inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-primary"
              >
                <span>
                  <T k="viewAllListings" />
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticWrap>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredListings.map((listing, idx) => (
              <ClipPathReveal key={listing.id} delay={idx * 0.06}>
                <ListingCard listing={listing} />
              </ClipPathReveal>
            ))}
          </div>
        </Container>
      </ScrollTriggerSection>

      {/* 3B. Interactive Warsaw Campus & Metro M1/M2 Commute Explorer */}
      <ScrollTriggerSection className="border-t border-outline bg-neutral py-20 sm:py-28">
        <Container>
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ScrollMaskedHeading>
                <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                  Live minutes from your{' '}
                  <span className="font-editorial font-normal italic text-primary">
                    Warsaw campus
                  </span>
                </h2>
              </ScrollMaskedHeading>
            </div>
            <p className="text-[15px] leading-[24px] text-secondary lg:col-span-4">
              Select your university to inspect Metro M1 &amp; M2 commute windows, top student neighborhoods, and typical monthly budgets.
            </p>
          </div>

          <InteractiveCampusCommute />
        </Container>
      </ScrollTriggerSection>

      {/* 4. Explore Polish Cities — Clean Alabaster / White Background */}
      <ScrollTriggerSection className="border-y border-outline bg-[#F4F5F7] py-20 sm:py-28">
        <Container>
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ScrollMaskedHeading>
                <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                  <T k="exploreCitiesAcross" />{' '}
                  <span className="font-editorial font-normal italic text-primary">
                    <T k="polandWord" />
                  </span>
                </h2>
              </ScrollMaskedHeading>
            </div>
            <p className="text-[15px] leading-[24px] text-secondary lg:col-span-4">
              <T k="exploreCitiesSub" />
            </p>
          </div>

          <InteractiveCityShowcase />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-outline bg-neutral px-6 py-4 text-[13px] text-secondary">
            <span>
              <strong className="font-medium text-on-surface">
                <T k="expandingEurope" />
              </strong>{' '}
              {FUTURE_EUROPEAN_MARKETS.map((m) => `${m.country} (${m.cities.join(', ')})`).join(' · ')}
            </span>
            <Link
              href="/institutions"
              className="font-medium text-on-surface underline underline-offset-4 hover:text-primary"
            >
              <T k="universityPartnerships" />
            </Link>
          </div>
        </Container>
      </ScrollTriggerSection>

      {/* 5. Accommodation Formats — Clean Interactive Gallery */}
      <ScrollTriggerSection className="bg-neutral py-20 sm:py-28">
        <Container>
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ScrollMaskedHeading>
                <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                  <T k="browseBy" />{' '}
                  <span className="font-editorial font-normal italic text-primary">
                    <T k="accommodationType" />
                  </span>
                </h2>
              </ScrollMaskedHeading>
            </div>
            <p className="text-[15px] leading-[24px] text-secondary lg:col-span-4">
              <T k="accommodationTypeSub" />
            </p>
          </div>

          <InteractiveCategoryShowcase />
        </Container>
      </ScrollTriggerSection>

      {/* 5B. Interactive Warsaw Semester Budget & Bills Calculator */}
      <ScrollTriggerSection className="border-t border-outline bg-[#F4F6F9] py-20 sm:py-28">
        <Container>
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ScrollMaskedHeading>
                <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                  Plan your semester budget with{' '}
                  <span className="font-editorial font-normal italic text-primary">
                    full clarity
                  </span>
                </h2>
              </ScrollMaskedHeading>
            </div>
            <p className="text-[15px] leading-[24px] text-secondary lg:col-span-4">
              Estimate monthly rent, utilities, and refundable deposit across Warsaw districts in PLN or EUR before sending a single request.
            </p>
          </div>

          <InteractiveBudgetPlanner />
        </Container>
      </ScrollTriggerSection>

      {/* 6. High-Class Booking Flow Showcase with Interactive Canvas Background */}
      <ScrollTriggerSection className="relative overflow-hidden border-t border-outline bg-canvas py-20 sm:py-28">
        <InteractiveCanvasGrid />
        <Container className="relative z-10">
          <div className="mb-12 max-w-3xl">
            <ScrollMaskedHeading>
              <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                <T k="bookingTitle" />{' '}
                <span className="font-editorial font-normal italic text-primary">
                  <T k="zeroDoubleBookings" />
                </span>
              </h2>
            </ScrollMaskedHeading>
          </div>

          <InteractiveBookingShowcase />
        </Container>
      </ScrollTriggerSection>

      {/* 6B. Interactive Trust Architecture Comparison */}
      <ScrollTriggerSection className="border-t border-outline bg-neutral py-20 sm:py-28">
        <Container>
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ScrollMaskedHeading>
                <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
                  Engineered for trust,{' '}
                  <span className="font-editorial font-normal italic text-primary">
                    not classifieds
                  </span>
                </h2>
              </ScrollMaskedHeading>
            </div>
            <p className="text-[15px] leading-[24px] text-secondary lg:col-span-4">
              Compare how Kwartier protects international students and Warsaw landlords against scams, double-bookings, and hidden bills.
            </p>
          </div>

          <InteractiveTrustComparison />
        </Container>
      </ScrollTriggerSection>

      {/* 7. Next-Level Light-Theme Interactive Landlord Studio Showcase */}
      <ScrollTriggerSection className="border-y border-outline bg-[#F4F6F9] py-20 sm:py-28">
        <Container>
          <InteractiveLandlordShowcase />
        </Container>
      </ScrollTriggerSection>

      {/* 8. Expanded Interactive FAQ Accordion */}
      <ScrollTriggerSection className="bg-neutral py-20 sm:py-28">
        <Container className="max-w-4xl">
          <div className="text-center">
            <ScrollMaskedHeading>
              <h2 className="text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[48px]">
                <T k="faqTitle" />
              </h2>
            </ScrollMaskedHeading>
          </div>

          <div className="mt-9" data-scroll-item>
            <HomeFaqAccordion />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-primary"
            >
              <T k="faqFullLink" />
            </Link>
          </div>
        </Container>
      </ScrollTriggerSection>
    </div>
  );
}
