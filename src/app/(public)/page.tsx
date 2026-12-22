import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Euro,
  Globe,
  Headphones,
  Heart,
  Home,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { VBT } from '@/components/i18n/vbt';
import { CommunityPreview } from '@/components/marketplace/community-preview';
import { ErasmusHero } from '@/components/marketplace/erasmus-hero';
import { ListingCard } from '@/components/marketplace/listing-card';
import {
  CornerDetails,
  ErasmusLogoMark,
  ScrollMaskReveal,
} from '@/components/motion/ux-interactions';
import { Container } from '@/components/ui/card';
import { PublicListingService } from '@/server/services/public-listing.service';

export const dynamic = 'force-dynamic';

const HOW_STEPS = [
  {
    num: '1.',
    icon: Search,
    titleKey: 'howStep1Title' as const,
    bodyKey: 'howStep1Body' as const,
    iconColor: 'text-[#0A3A82]',
  },
  {
    num: '2.',
    icon: Home,
    titleKey: 'howStep2Title' as const,
    bodyKey: 'howStep2Body' as const,
    iconColor: 'text-[#286C59]',
  },
  {
    num: '3.',
    icon: Heart,
    titleKey: 'howStep3Title' as const,
    bodyKey: 'howStep3Body' as const,
    iconColor: 'text-[#0A3A82]',
  },
];

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    titleKey: 'trust2Title' as const,
    bodyKey: 'trust2Body' as const,
  },
  {
    icon: Euro,
    titleKey: 'trust3Title' as const,
    bodyKey: 'trust3Body' as const,
  },
  {
    icon: Globe,
    titleKey: 'trust4Title' as const,
    bodyKey: 'trust4Body' as const,
  },
  {
    icon: Headphones,
    titleKey: 'trust1Title' as const,
    bodyKey: 'trust1Body' as const,
  },
];

export default async function HomePage() {
  const { items: featuredListings, source } = await PublicListingService.getFeaturedPublished(3);

  return (
    <div className="bg-[#FAF8F3]">
      {/* 01 · Full-Bleed Real Photo Hero */}
      <ErasmusHero />

      {/* 02 · Featured Listings — Asymmetric Split Matching Client Reference */}
      <section className="py-14 sm:py-18">
        <Container>
          <ScrollMaskReveal>
            <div className="grid items-start gap-8 lg:grid-cols-12">
              {/* Left Intro + ONE Primary Button */}
              <div className="lg:col-span-3">
                <span className="inline-flex rounded-full bg-[#DCE9FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A3A82]">
                  <VBT k="featuredSub" />
                </span>
                <h2 className="mt-3 font-heading text-[28px] font-bold leading-[1.12] tracking-tight text-[#172B4D] text-balance sm:text-[32px]">
                  <VBT k="featuredTitlePrefix" /> <VBT k="featuredTitleAccent" />
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-secondary text-balance">
                  <VBT k="heroRotate1" /> <VBT k="heroRotate2" />
                </p>
                <div className="mt-6">
                  <Link
                    href="/accommodation"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A3A82] px-5 text-[13.5px] font-semibold text-white transition-all duration-150 hover:bg-[#082d66] active:scale-[0.98]"
                  >
                    <span>
                      <VBT k="featuredBrowseAll" />
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right 3-Card Grid (Rubber-band smooth horizontal snap on narrow phones, 3-col on desktop) */}
              <div className="lg:col-span-9">
                <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
                  {featuredListings.map((listing) => (
                    <div key={listing.id} className="w-[82vw] shrink-0 snap-center sm:w-auto">
                      <ListingCard listing={listing} />
                    </div>
                  ))}
                </div>

                {source === 'demo-seed-fallback' ? (
                  <p className="mt-4 text-[12px] text-muted">
                    <VBT k="sampleListingsNote" />
                  </p>
                ) : null}
              </div>
            </div>
          </ScrollMaskReveal>
        </Container>
      </section>

      {/* 03 · Student Community — 3-Part Sky-Blue Showcase */}
      <section className="py-4 sm:py-6">
        <Container>
          <ScrollMaskReveal delayMs={40}>
            <CommunityPreview />
          </ScrollMaskReveal>
        </Container>
      </section>

      {/* 04 · How ErasmusHousing Works — Horizontal 3-Step Flow + Real City Photo */}
      <section className="py-12 sm:py-16">
        <Container>
          <ScrollMaskReveal delayMs={60}>
            <div className="grid items-center gap-8 rounded-[26px] border border-outline bg-[#F6F4EC] p-6 sm:p-8 lg:grid-cols-12">
              {/* Left Intro + ONE Button */}
              <div className="lg:col-span-3">
                <span className="inline-flex rounded-full bg-[#DCE9FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A3A82]">
                  <VBT k="subHowTitle" />
                </span>
                <h2 className="mt-3 font-heading text-[26px] font-bold leading-[1.12] tracking-tight text-[#172B4D] text-balance">
                  <VBT k="howTitlePrefix" /> <VBT k="howTitleAccent" />
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-secondary text-balance">
                  <VBT k="howSub" />
                </p>
                <div className="mt-5">
                  <Link
                    href="/how-it-works"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0A3A82] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#082d66]"
                  >
                    <span>
                      <VBT k="viewDetails" />
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Center: 3 Clean Outline-Icon Steps with Connecting Arrows (Zero Emoji Cards) */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-6">
                {HOW_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.num}
                      className="relative flex flex-col items-center text-center"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-outline bg-white shadow-xs">
                        <Icon className={`h-6 w-6 ${step.iconColor}`} aria-hidden="true" />
                      </span>
                      {idx < HOW_STEPS.length - 1 ? (
                        <ArrowRight
                          className="pointer-events-none absolute top-5 -right-4 hidden h-4 w-4 text-muted sm:block"
                          aria-hidden="true"
                        />
                      ) : null}
                      <h3 className="mt-3 font-heading text-[15px] font-bold text-[#172B4D]">
                        {step.num} <VBT k={step.titleKey} />
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-snug text-secondary text-balance">
                        <VBT k={step.bodyKey} />
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Right: Real Warsaw Cityscape Photography */}
              <div className="lg:col-span-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white bg-white shadow-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=900&q=80"
                    alt="Warsaw historic old town architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </ScrollMaskReveal>
        </Container>
      </section>

      {/* 05 · Trust & Protection — Warm Sage/Ivory Card with Corner Registration Details */}
      <section className="pb-10 sm:pb-14">
        <Container>
          <ScrollMaskReveal delayMs={80}>
            <div className="relative overflow-hidden rounded-[26px] border border-[#DCE5DC] bg-[#F1F5F0] p-6 sm:p-10">
              <CornerDetails />
              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
                {/* Left Headline + Yellow Accent Line */}
                <div className="lg:col-span-4">
                  <span className="inline-flex rounded-full bg-[#286C59] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white">
                    <VBT k="trustBannerTitle" />
                  </span>
                  <h2 className="mt-3 font-heading text-[28px] font-bold leading-[1.12] tracking-tight text-[#172B4D] text-balance sm:text-[32px]">
                    <VBT k="trustTitle" />
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-secondary text-balance">
                    <VBT k="trustSub" />
                  </p>
                  <div className="mt-4 h-1 w-24 rounded-full bg-[#FFCC00]" aria-hidden="true" />
                </div>

                {/* Right 2x2 Grid with Clean Outline Icons */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
                  {TRUST_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.titleKey} className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#286C59]/20 bg-white text-[#286C59]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-heading text-[15px] font-bold text-[#172B4D]">
                            <VBT k={item.titleKey} />
                          </h3>
                          <p className="mt-1 text-[13px] leading-relaxed text-secondary">
                            <VBT k={item.bodyKey} />
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollMaskReveal>
        </Container>
      </section>

      {/* 06 · Closing Deep Blue Skyline CTA Banner (ONE Yellow Button) */}
      <section className="pb-14 sm:pb-18">
        <Container>
          <ScrollMaskReveal delayMs={100}>
            <div className="flex flex-col items-start justify-between gap-5 rounded-[22px] bg-[#0A3A82] px-6 py-6 text-white shadow-[0_14px_34px_rgba(10,58,130,0.2)] sm:flex-row sm:items-center sm:px-9 sm:py-7">
              <div className="flex items-center gap-4">
                <ErasmusLogoMark className="h-9 w-9 shrink-0 text-white" />
                <div>
                  <p className="font-heading text-[18px] font-bold leading-snug text-white sm:text-[21px]">
                    <VBT k="trustBannerTitle" /> · <VBT k="howClosing" />
                  </p>
                  <p className="mt-0.5 text-[13px] text-white/80">
                    <VBT k="trustBannerBody" />
                  </p>
                </div>
              </div>

              <Link
                href="/accommodation"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#FFCC00] px-6 text-[14px] font-bold text-[#172B4D] transition-all duration-150 hover:bg-[#ffd633] active:scale-[0.98]"
              >
                <span>
                  <VBT k="ctaFindMyHome" />
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollMaskReveal>
        </Container>
      </section>
    </div>
  );
}
