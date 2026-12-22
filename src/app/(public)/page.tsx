import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Euro,
  Globe,
  Headphones,
  ShieldCheck,
} from 'lucide-react';
import { CommunityPreview } from '@/components/marketplace/community-preview';
import { ErasmusHero } from '@/components/marketplace/erasmus-hero';
import { ListingCard } from '@/components/marketplace/listing-card';
import {
  MarkerHighlight,
  SpotlightSurface,
  SquiggleUnderline,
  StrikeAndReplace,
} from '@/components/motion/text-effects';
import { Container } from '@/components/ui/card';
import { PublicListingService } from '@/server/services/public-listing.service';

export const dynamic = 'force-dynamic';

const HOW_IT_WORKS_STEPS = [
  {
    code: '01 · THE EXCITEMENT',
    title: 'A new city awaits!',
    body: "Got your acceptance letter? Now it's time to find the place you'll call home.",
    image:
      'https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=900&q=80',
    alt: 'Warsaw historic cityscape awaiting arriving students',
  },
  {
    code: '02 · THE HOME',
    title: 'Find your little corner.',
    body: 'Discover affordable spaces that fit your budget, lifestyle and student plans.',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    alt: 'Bright cosy student studio room in Warsaw',
  },
  {
    code: '03 · THE MEMORIES',
    title: 'Make this chapter yours.',
    body: 'Meet new people, explore new places and enjoy every moment abroad.',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    alt: 'International students smiling together outdoors',
  },
];

const TRUST_ITEMS = [
  {
    icon: Headphones,
    title: 'Personal assistance',
    body: 'Get guidance from our support team in your preferred available language, from your first enquiry to your booking.',
    accent: 'text-[#003399] bg-[#EAF0F8]',
  },
  {
    icon: CheckCircle2,
    title: 'Safer accommodation choices',
    body: 'Verified listings are clearly identified, with property and provider information available for review.',
    accent: 'text-[#286C59] bg-[#E6F2EE]',
  },
  {
    icon: Euro,
    title: 'Transparent pricing',
    body: 'Compare student-friendly prices, deposits and additional charges before making your decision.',
    accent: 'text-[#003399] bg-[#EAF0F8]',
  },
  {
    icon: Globe,
    title: '100% online discovery',
    body: 'Explore accommodation from anywhere, review the details and contact providers before travelling.',
    accent: 'text-[#286C59] bg-[#E6F2EE]',
  },
];

/**
 * ErasmusHousing.org Homepage — Exact 6-section Developer Visual Brief scope:
 * 01 Brand Header (rendered in PublicLayout)
 * 02 Hero (ErasmusHero)
 * 03 Featured Listings (3-column desktop, 2-column tablet, 1-column mobile)
 * 04 Student Community
 * 05 How ErasmusHousing Works (3 equal photo columns)
 * 06 Trust and Benefits (Warm Ivory #F6F4EC — final homepage section)
 */
export default async function HomePage() {
  const { items: featuredListings, source } = await PublicListingService.getFeaturedPublished(3);

  return (
    <div className="bg-neutral">
      {/* 02 · Hero Section */}
      <ErasmusHero />

      {/* 03 · Featured Listings */}
      <section className="bg-neutral py-16 sm:py-22">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-[30px] font-bold tracking-tight text-[#172B4D] sm:text-[38px]">
                Find a place to{' '}
                <SquiggleUnderline color="#286C59">call home</SquiggleUnderline>
              </h2>
              <p className="mt-1.5 text-[15px] text-secondary">Featured student accommodation</p>
            </div>
            <Link
              href="/accommodation"
              className="inline-flex items-center gap-1.5 rounded-xl border border-outline bg-white px-4 py-2.5 text-[13px] font-semibold text-[#003399] transition-colors hover:border-[#003399] hover:bg-[#003399] hover:text-white"
            >
              <span>Browse all accommodation</span>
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
              Sample listings shown for development preview — live landlord inventory connects once
              the database is enabled.
            </p>
          ) : null}
        </Container>
      </section>

      {/* 04 · Student Community */}
      <section className="border-t border-outline bg-[#F6F4EC] py-16 sm:py-22">
        <Container>
          <CommunityPreview />
        </Container>
      </section>

      {/* 05 · How ErasmusHousing Works */}
      <section className="border-t border-outline bg-neutral py-16 sm:py-22">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-heading text-[30px] font-bold tracking-tight text-[#172B4D] sm:text-[38px]">
              From &lsquo;Where to?&rsquo; to{' '}
              <MarkerHighlight>&lsquo;I&apos;m home!&rsquo;</MarkerHighlight>
            </h2>
            <p className="mt-2 text-[15px] text-secondary">
              Your journey has a beginning. Let&apos;s make it a good one.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <SpotlightSurface
                key={step.code}
                className="flex flex-col rounded-2xl border border-outline bg-[#F6F4EC]/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(23,43,77,0.08)]"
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
                    {step.code}
                  </p>
                  <h3 className="mt-2 font-heading text-[20px] font-semibold text-[#172B4D]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-secondary">{step.body}</p>
                </div>
              </SpotlightSurface>
            ))}
          </div>

          <p className="mt-7 font-heading text-[15px] font-semibold text-[#286C59]">
            Your adventure deserves a happy beginning.
          </p>
        </Container>
      </section>

      {/* 06 · Trust and Benefits (FINAL Homepage Section — Warm Ivory #F6F4EC) */}
      <section className="border-t border-outline bg-[#F6F4EC] py-16 sm:py-22">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-heading text-[30px] font-bold tracking-tight text-[#172B4D] sm:text-[38px]">
              Your Erasmus journey, supported at every step.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-secondary">
              <StrikeAndReplace
                oldWord="Guesswork and hidden fees"
                newWord="Simple, transparent and secure discovery."
              />{' '}
              We&apos;re here to help you make informed decisions with confidence.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightSurface
                  key={item.title}
                  className="rounded-2xl border border-outline bg-neutral p-6 shadow-[0_4px_16px_rgba(23,43,77,0.03)] transition-colors hover:border-[#003399]/30"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[17px] font-semibold text-[#172B4D]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-secondary">
                        {item.body}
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
                  Your confidence matters
                </h3>
                <p className="mt-0.5 text-[14px] text-[#172B4D]/85">
                  Clear information. Transparent costs. Support when you need it. Every step should
                  help you feel more confident about finding your new home.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
