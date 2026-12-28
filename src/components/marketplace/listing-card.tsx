'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bath, BedDouble, CheckCircle2, MapPin, Maximize2, Users } from 'lucide-react';
import { SplineCard } from '@/components/motion/spline-transition';
import { Card } from '@/components/ui/card';
import { useCurrency } from '@/modules/currency/currency-context';
import { useLanguage } from '@/modules/i18n/language-context';
import { PROPERTY_TYPE_LABELS, type PublicListingDTO } from '@/modules/listings/types';

export function ListingCard({
  listing,
  viewMode = 'grid',
}: {
  listing: PublicListingDTO;
  viewMode?: 'grid' | 'list';
}) {
  const { formatConverted } = useCurrency();
  const { vb } = useLanguage();
  const cover = listing.images[0];
  const primaryUnit = listing.units[0];
  const price = formatConverted(listing.startingPriceMinor, listing.startingCurrency);
  const priceSuffix =
    listing.startingPricingModel === 'PER_NIGHT'
      ? '/ night'
      : listing.startingPricingModel === 'PER_MONTH'
        ? '/ mo'
        : 'fixed';

  if (viewMode === 'list') {
    return (
      <SplineCard data-scroll-item>
        <Link
          href={`/accommodation/${listing.slug}`}
          className="group block rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Card className="grid overflow-hidden rounded-[20px] border-outline bg-neutral p-0 shadow-[0_6px_24px_rgba(11,15,20,0.04)] transition-all duration-300 group-hover:border-on-surface/40 group-hover:shadow-[0_18px_40px_rgba(11,15,20,0.08)] sm:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface sm:col-span-5 sm:aspect-auto sm:min-h-[220px]">
              {cover ? (
                <Image
                  src={cover.url}
                  alt={cover.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : null}

              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="inline-flex items-center rounded-full bg-neutral/92 px-3 py-1 text-[11px] font-medium text-on-surface shadow-xs backdrop-blur-md">
                  {PROPERTY_TYPE_LABELS[listing.property.propertyType]}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1 text-[12px] font-medium text-secondary">
                    <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {listing.property.district}, {listing.property.city}
                  </p>
                  {listing.provider.verified ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-success">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified host
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-2 text-[19px] font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary">
                  {listing.headline}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-secondary">
                  {listing.summary}
                </p>

                {primaryUnit ? (
                  <div className="mt-3.5 flex flex-wrap items-center gap-4 text-[12px] text-muted">
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                      {primaryUnit.bedrooms} bed
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bath className="h-3.5 w-3.5" aria-hidden="true" />
                      {primaryUnit.bathrooms} bath
                    </span>
                    {primaryUnit.sizeSqm ? (
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {primaryUnit.sizeSqm} m²
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      Up to {listing.maxGuests}
                    </span>
                  </div>
                ) : null}

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {listing.property.amenities.slice(0, 4).map((a) => (
                    <span
                      key={a.code}
                      className="rounded-full bg-canvas px-2.5 py-0.5 text-[11px] text-secondary"
                    >
                      {a.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-outline/70 pt-4">
                <div>
                  <p className="tabular-nums text-[22px] font-semibold text-on-surface">
                    {price.primary}{' '}
                    <span className="text-[13px] font-normal text-secondary">{priceSuffix}</span>
                  </p>
                  <p className="font-mono text-[11px] text-muted">{price.secondary}</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-obsidian px-4 py-2 text-[12px] font-medium text-white transition-colors group-hover:bg-primary">
                  {vb.viewDetails} →
                </span>
              </div>
            </div>
          </Card>
        </Link>
      </SplineCard>
    );
  }

  return (
    <SplineCard data-scroll-item className="h-full">
      <Link
        href={`/accommodation/${listing.slug}`}
        className="group block h-full rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Card className="flex h-full flex-col overflow-hidden rounded-[20px] border-outline bg-neutral p-0 shadow-[0_6px_24px_rgba(11,15,20,0.04)] transition-all duration-300 group-hover:border-on-surface/40 group-hover:shadow-[0_18px_40px_rgba(11,15,20,0.09)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
            {cover ? (
              <Image
                src={cover.url}
                alt={cover.altText}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : null}

            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center rounded-full bg-neutral/92 px-3 py-1 text-[11px] font-medium text-on-surface shadow-xs backdrop-blur-md">
                {PROPERTY_TYPE_LABELS[listing.property.propertyType]}
              </span>
            </div>

            {listing.provider.verified ? (
              <div className="absolute top-3 right-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral/92 px-2.5 py-1 text-[11px] font-medium text-success shadow-xs backdrop-blur-md">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified
                </span>
              </div>
            ) : null}
          </div>

          <div className="flex flex-1 flex-col p-5">
            <p className="inline-flex items-center gap-1 text-[12px] font-medium text-secondary">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {listing.property.district}, {listing.property.city}
            </p>

            <h3 className="mt-2 line-clamp-2 text-[17px] font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary">
              {listing.headline}
            </h3>

            {primaryUnit ? (
              <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-muted">
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                  {primaryUnit.bedrooms} bed
                </span>
                <span className="inline-flex items-center gap-1">
                  <Bath className="h-3.5 w-3.5" aria-hidden="true" />
                  {primaryUnit.bathrooms} bath
                </span>
                {primaryUnit.sizeSqm ? (
                  <span className="inline-flex items-center gap-1">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {primaryUnit.sizeSqm} m²
                  </span>
                ) : null}
              </div>
            ) : null}

            <div className="mt-auto pt-4 flex items-end justify-between border-t border-outline/70">
              <div>
                <p className="tabular-nums text-[20px] font-semibold text-on-surface leading-tight">
                  {price.primary}{' '}
                  <span className="text-[12px] font-normal text-secondary">{priceSuffix}</span>
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">{price.secondary}</p>
              </div>
              <span className="inline-flex items-center rounded-lg bg-[#EAF0F8] px-3 py-1.5 text-[12px] font-semibold text-[#003399] transition-colors group-hover:bg-[#003399] group-hover:text-white">
                {vb.viewDetails}
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </SplineCard>
  );
}
