'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { ListingCard } from '@/components/marketplace/listing-card';
import { Button } from '@/components/ui/button';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';
import {
  getSavedSlugs,
  subscribeDemoStore,
  toggleSavedSlug,
} from '@/modules/portal/demo-portal-store';

export default function StudentSavedPage() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setSavedSlugs(getSavedSlugs());
    sync();
    return subscribeDemoStore(sync);
  }, []);

  const savedListings = DEMO_SEED_LISTINGS.filter((l) => savedSlugs.includes(l.slug));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-semibold text-on-surface">
            Saved Stays ({savedListings.length})
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Every stay you save while browsing the public marketplace appears here automatically.
          </p>
        </div>
        <Link href="/accommodation/search">
          <Button variant="secondary" size="sm" className="rounded-full">
            Explore More Warsaw Homes
          </Button>
        </Link>
      </div>

      {savedListings.length === 0 ? (
        <div className="rounded-2xl border border-outline bg-neutral p-10 text-center space-y-3">
          <p className="text-[16px] font-semibold text-on-surface">No saved homes yet</p>
          <p className="text-[13px] text-secondary">
            Explore Warsaw listings and click “Save to Shortlist” on any property detail page.
          </p>
          <Link href="/accommodation" className="inline-block">
            <Button className="rounded-full">Browse Accommodation</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {savedListings.map((l) => (
            <div key={l.id} className="space-y-2">
              <ListingCard listing={l} />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => toggleSavedSlug(l.slug)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-neutral px-3 py-1 text-[12px] font-medium text-secondary hover:border-error/40 hover:text-error cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove from saved
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
