'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Bath,
  BedDouble,
  CheckCircle2,
  Heart,
  MapPin,
  Maximize2,
  Users,
  Wifi,
} from 'lucide-react';
import { BlurCrossfadeIcon } from '@/components/motion/ux-interactions';
import { Card } from '@/components/ui/card';
import { useCurrency } from '@/modules/currency/currency-context';
import { useLanguage } from '@/modules/i18n/language-context';
import { PROPERTY_TYPE_LABELS, type PublicListingDTO } from '@/modules/listings/types';
import {
  getSavedSlugs,
  subscribeDemoStore,
  toggleSavedSlug,
} from '@/modules/portal/demo-portal-store';

export function ListingCard({
  listing,
  viewMode = 'grid',
}: {
  listing: PublicListingDTO;
  viewMode?: 'grid' | 'list';
}) {
  const { formatConverted } = useCurrency();
  const { vb } = useLanguage();
  const [saved, setSaved] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(getSavedSlugs().includes(listing.slug));
    sync();
    return subscribeDemoStore(sync);
  }, [listing.slug]);

  function handleSave(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    const next = toggleSavedSlug(listing.slug);
    setSaved(next.includes(listing.slug));
    setPulse(true);
    window.setTimeout(() => setPulse(false), 320);
  }

  const cover = listing.images[0];
  const primaryUnit = listing.units[0];
  const price = formatConverted(listing.startingPriceMinor, listing.startingCurrency);
  const spotsLeft = Math.max(1, listing.units.length);
  const priceSuffix =
    listing.startingPricingModel === 'PER_NIGHT'
      ? '/ night'
      : listing.startingPricingModel === 'PER_MONTH'
        ? '/ month'
        : 'fixed';

  if (viewMode === 'list') {
    return (
      <div className="transition-transform duration-200 hover:-translate-y-0.5">
        <Link
          href={`/accommodation/${listing.slug}`}
          className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3A82]"
        >
          <Card className="grid overflow-hidden rounded-2xl border-outline bg-neutral p-0 shadow-[0_6px_22px_rgba(23,43,77,0.05)] transition-all duration-200 group-hover:border-[#0A3A82]/35 group-hover:shadow-[0_14px_34px_rgba(23,43,77,0.09)] sm:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface sm:col-span-5 sm:aspect-auto sm:min-h-[220px]">
              {cover ? (
                <Image
                  src={cover.url}
                  alt={cover.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : null}

              <button
                type="button"
                aria-label={saved ? 'Remove from saved' : 'Save listing'}
                onClick={handleSave}
                className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#172B4D] shadow-sm transition-transform duration-150 hover:scale-105 cursor-pointer ${
                  pulse ? 'scale-115 ring-4 ring-[#286C59]/30' : ''
                }`}
              >
                <BlurCrossfadeIcon
                  active={saved}
                  inactiveIcon={<Heart className="h-4 w-4 text-[#172B4D]" />}
                  activeIcon={<Heart className="h-4 w-4 fill-[#E63946] text-[#E63946]" />}
                />
              </button>
            </div>

            <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#172B4D]">
                    <MapPin className="h-3.5 w-3.5 text-[#0A3A82]" aria-hidden="true" />
                    {listing.property.district}, {listing.property.city}
                  </p>
                  <span className="rounded-full bg-[#FFF7D6] px-2.5 py-0.5 text-[11px] font-semibold text-[#7A5900]">
                    {spotsLeft} {spotsLeft === 1 ? 'spot left' : 'spots left'}
                  </span>
                </div>

                <h3 className="mt-2 text-[18px] font-semibold leading-snug text-[#172B4D] transition-colors group-hover:text-[#0A3A82]">
                  {listing.headline}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-secondary">
                  {listing.summary}
                </p>

                {primaryUnit ? (
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-[12px] text-muted">
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                      {PROPERTY_TYPE_LABELS[listing.property.propertyType]}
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
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-outline/70 pt-4">
                <div>
                  <p className="tabular-nums text-[20px] font-bold text-[#172B4D]">
                    {price.primary}{' '}
                    <span className="text-[12px] font-normal text-secondary">{priceSuffix}</span>
                  </p>
                  <p className="font-mono text-[11px] text-muted">{price.secondary}</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-[#0A3A82] px-4 py-2 text-[12px] font-semibold text-white transition-colors group-hover:bg-[#082d66]">
                  {vb.viewDetails} →
                </span>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    );
  }

  return (
    <div className="h-full transition-transform duration-200 hover:-translate-y-1">
      <Link
        href={`/accommodation/${listing.slug}`}
        className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3A82]"
      >
        <Card className="flex h-full flex-col overflow-hidden rounded-2xl border-outline bg-neutral p-0 shadow-[0_6px_22px_rgba(23,43,77,0.05)] transition-all duration-200 group-hover:border-[#0A3A82]/35 group-hover:shadow-[0_16px_36px_rgba(23,43,77,0.1)]">
          {/* Clean Photo + Heart Save with Blur Crossfade & Pulse to Confirm */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
            {cover ? (
              <Image
                src={cover.url}
                alt={cover.altText}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 30vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : null}

            <button
              type="button"
              aria-label={saved ? 'Remove from saved' : 'Save listing'}
              onClick={handleSave}
              className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#172B4D] shadow-sm transition-transform duration-150 hover:scale-105 cursor-pointer ${
                pulse ? 'scale-115 ring-4 ring-[#286C59]/30' : ''
              }`}
            >
              <BlurCrossfadeIcon
                active={saved}
                inactiveIcon={<Heart className="h-4 w-4 text-[#172B4D]" />}
                activeIcon={<Heart className="h-4 w-4 fill-[#E63946] text-[#E63946]" />}
              />
            </button>
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5">
            {/* Location + Real Spots Left */}
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex min-w-0 items-center gap-1 truncate text-[12px] font-semibold text-[#172B4D]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0A3A82]" aria-hidden="true" />
                <span className="truncate">
                  {listing.property.district}, {listing.property.city}
                </span>
              </p>
              <span className="shrink-0 rounded-full bg-[#FFF7D6] px-2 py-0.5 text-[10px] font-semibold text-[#7A5900]">
                {spotsLeft} {spotsLeft === 1 ? 'spot left' : 'spots left'}
              </span>
            </div>

            {/* Bold Price */}
            <div className="mt-2 flex items-baseline gap-1.5 tabular-nums">
              <span className="font-heading text-[21px] font-bold text-[#172B4D]">
                {price.primary}
              </span>
              <span className="text-[12px] text-secondary">{priceSuffix}</span>
            </div>
            <p className="font-mono text-[11px] text-muted">{price.secondary}</p>

            {/* Compact Key Facts (Room type + Wi-Fi) */}
            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12px] text-secondary">
              <span className="inline-flex items-center gap-1">
                <BedDouble className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                {PROPERTY_TYPE_LABELS[listing.property.propertyType]}
              </span>
              <span className="inline-flex items-center gap-1">
                <Wifi className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                Wi-Fi
              </span>
            </div>

            {/* Bottom Verified Pill + View Details */}
            <div className="mt-auto flex items-center justify-between gap-2 pt-4">
              {listing.provider.verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EE] px-2.5 py-1 text-[11px] font-semibold text-[#286C59]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified
                </span>
              ) : (
                <span />
              )}
              <span className="text-[12px] font-semibold text-[#0A3A82] group-hover:underline">
                {vb.viewDetails} →
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </div>
  );
}
