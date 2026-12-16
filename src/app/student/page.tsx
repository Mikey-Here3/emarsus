'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bookmark,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  MapPin,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatMoney } from '@/lib/utilities/currency';
import { DEMO_SEED_LISTINGS } from '@/modules/listings/demo-seed-listings';
import {
  DEFAULT_SITE_CONFIG,
  getDemoRequests,
  getDemoSiteConfig,
  getSavedSlugs,
  subscribeDemoStore,
  updateDemoRequestStatus,
  type DemoBookingRequest,
  type DemoSiteConfig,
} from '@/modules/portal/demo-portal-store';

export default function StudentOverviewPage() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [requests, setRequests] = useState<DemoBookingRequest[]>([]);
  const [siteConfig, setSiteConfig] = useState<DemoSiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    const sync = () => {
      setSavedSlugs(getSavedSlugs());
      setRequests(
        getDemoRequests().filter((r) => r.studentEmail === 'student@demo.kwartier.eu'),
      );
      setSiteConfig(getDemoSiteConfig());
    };
    sync();
    return subscribeDemoStore(sync);
  }, []);

  const pendingCount = requests.filter((r) => r.status === 'PENDING_HOST').length;
  const heldRequests = requests.filter((r) => r.status === 'RESERVED_PENDING_PAYMENT');
  const confirmedCount = requests.filter((r) => r.status === 'CONFIRMED').length;
  const savedListings = DEMO_SEED_LISTINGS.filter((l) => savedSlugs.includes(l.slug)).slice(0, 3);

  const journeySteps = [
    {
      step: '01',
      title: 'Student Profile Ready',
      desc: 'University & semester dates set',
      done: true,
      href: '/student/profile',
    },
    {
      step: '02',
      title: 'Discover & Shortlist',
      desc: `${savedSlugs.length} verified stays saved`,
      done: savedSlugs.length > 0,
      href: '/student/discover',
    },
    {
      step: '03',
      title: 'Request & Host Hold',
      desc:
        heldRequests.length > 0
          ? `${heldRequests.length} active ${siteConfig.holdDurationHours}h hold`
          : `${pendingCount} awaiting host`,
      done: requests.length > 0,
      href: '/student/requests',
    },
    {
      step: '04',
      title: 'Confirmed Move-In',
      desc: confirmedCount > 0 ? `${confirmedCount} stay confirmed` : 'Sandbox confirm on hold',
      done: confirmedCount > 0,
      href: '/student/bookings',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Admin-Configurable Announcement Strip */}
      {siteConfig.portalAnnouncement ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-outline bg-info/60 px-5 py-3 text-[13px] text-obsidian">
          <span className="inline-flex items-center gap-2 font-medium">
            <Sparkles className="h-4 w-4 text-primary" />
            {siteConfig.portalAnnouncement}
          </span>
          <Link href="/student/discover" className="text-[12px] font-semibold underline">
            Explore Warsaw
          </Link>
        </div>
      ) : null}

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[32px] font-semibold tracking-tight text-on-surface">
            Welcome back, Anna
          </h1>
          <p className="mt-1 text-[14px] text-secondary">
            Track your Warsaw housing shortlist, live landlord responses, and move-in readiness in one place.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/student/discover">
            <Button className="rounded-full">
              <Compass className="h-4 w-4" />
              Deep Search Warsaw
            </Button>
          </Link>
          <Link href="/accommodation/search">
            <Button variant="secondary" className="rounded-full">
              Public Marketplace
            </Button>
          </Link>
        </div>
      </div>

      {/* Connected 4-Step Student Journey */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-[18px] font-semibold text-on-surface">
            Your Accommodation Journey
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Connected End-to-End
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map((s) => (
            <Link
              key={s.step}
              href={s.href}
              className={`group rounded-2xl border p-4 transition-all ${
                s.done
                  ? 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-300'
                  : 'border-outline bg-canvas hover:border-obsidian/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold text-muted">{s.step}</span>
                {s.done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5" />
                )}
              </div>
              <p className="mt-2.5 text-[14px] font-semibold text-on-surface">{s.title}</p>
              <p className="mt-0.5 text-[12px] text-secondary">{s.desc}</p>
            </Link>
          ))}
        </div>
      </Card>

      {/* Priority Action Alert if Landlord Accepted a Request */}
      {heldRequests.length > 0 ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <p className="text-[14px] font-semibold text-amber-950">
                  Action Needed: {heldRequests[0]!.listingHeadline} is held exclusively for you (
                  {siteConfig.holdDurationHours}h Hold)
                </p>
                <p className="mt-0.5 text-[13px] text-amber-900">
                  {heldRequests[0]!.landlordName} accepted your request ({heldRequests[0]!.id}). Complete the sandbox confirmation before the hold expires.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                onClick={() => updateDemoRequestStatus(heldRequests[0]!.id, 'CONFIRMED')}
                className="rounded-full"
              >
                Confirm via Sandbox Demo
              </Button>
              <Link href="/student/requests">
                <Button size="sm" variant="secondary" className="rounded-full">
                  View Request
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Live KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Saved Shortlist',
            value: String(savedSlugs.length),
            sub: 'Synced with public site',
            icon: Bookmark,
            href: '/student/saved',
          },
          {
            label: 'Pending Requests',
            value: String(pendingCount),
            sub: `Limit: ${siteConfig.maxPendingRequestsPerStudent} active`,
            icon: Clock,
            href: '/student/requests',
          },
          {
            label: `${siteConfig.holdDurationHours}h Active Holds`,
            value: String(heldRequests.length),
            sub: 'Ready for sandbox confirm',
            icon: FileCheck2,
            href: '/student/requests',
          },
          {
            label: 'Confirmed Stays',
            value: String(confirmedCount + 1),
            sub: 'Includes immutable snapshot',
            icon: CalendarCheck2,
            href: '/student/bookings',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              href={kpi.href}
              className="rounded-2xl border border-outline bg-neutral p-5 transition-colors hover:border-obsidian/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-secondary">{kpi.label}</span>
                <Icon className="h-4 w-4 text-muted" />
              </div>
              <p className="mt-3 font-heading text-[32px] font-semibold text-on-surface">
                {kpi.value}
              </p>
              <p className="mt-1 text-[12px] text-muted">{kpi.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Two-Column Connected Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Live Requests Feed */}
        <section className="rounded-2xl border border-outline bg-neutral p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-semibold text-on-surface">
              Your Booking Requests
            </h2>
            <Link href="/student/requests" className="text-[13px] font-medium text-primary hover:underline">
              Manage all ({requests.length})
            </Link>
          </div>
          <div className="mt-4 divide-y divide-outline">
            {requests.length === 0 ? (
              <p className="py-6 text-[13px] text-secondary">
                No requests submitted yet. Use Deep Search Warsaw to apply to a verified property.
              </p>
            ) : (
              requests.slice(0, 4).map((req) => (
                <div key={req.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-muted">{req.id}</span>
                      {req.status === 'PENDING_HOST' && <Badge variant="info">Awaiting Host</Badge>}
                      {req.status === 'RESERVED_PENDING_PAYMENT' && (
                        <Badge variant="warning">48h Hold Active</Badge>
                      )}
                      {req.status === 'CONFIRMED' && <Badge variant="success">Confirmed</Badge>}
                      {req.status === 'REJECTED' && <Badge variant="danger">Rejected</Badge>}
                      {req.status === 'CANCELLED' && <Badge variant="neutral">Cancelled</Badge>}
                    </div>
                    <p className="mt-1 truncate text-[14px] font-semibold text-on-surface">
                      {req.listingHeadline}
                    </p>
                    <p className="text-[12px] text-secondary">
                      Host: {req.landlordName} · {req.checkIn} → {req.checkOut}
                    </p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="text-[14px] font-semibold text-on-surface">
                      {formatMoney(req.estimatedTotalMinor, req.currency)}
                    </p>
                    <Link
                      href="/student/requests"
                      className="text-[12px] font-medium text-primary hover:underline"
                    >
                      Open
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Saved Shortlist & Profile Readiness */}
        <section className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-outline bg-neutral p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-[20px] font-semibold text-on-surface">
                Saved Shortlist
              </h2>
              <Link href="/student/saved" className="text-[13px] font-medium text-primary hover:underline">
                View all ({savedSlugs.length})
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {savedListings.map((item) => (
                <Link
                  key={item.id}
                  href={`/accommodation/${item.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-outline bg-canvas p-3.5 transition-colors hover:border-obsidian/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-on-surface">
                      {item.headline}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[12px] text-muted">
                      <MapPin className="h-3 w-3" />
                      {item.property.district} ·{' '}
                      {Math.round(item.startingPriceMinor / 100).toLocaleString('pl-PL')}{' '}
                      {item.startingCurrency}/mo
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-outline bg-neutral p-5">
            <div className="flex items-start gap-3">
              <UserCheck className="mt-0.5 h-5 w-5 text-emerald-700" />
              <div>
                <p className="text-[14px] font-semibold text-on-surface">
                  Student Application Profile Complete
                </p>
                <p className="mt-0.5 text-[12px] text-secondary">
                  University of Warsaw · Erasmus+ Winter 2026/27. Ready to apply in 1 click without passport/PESEL uploads.
                </p>
                <Link
                  href="/student/profile"
                  className="mt-2 inline-block text-[12px] font-semibold text-primary hover:underline"
                >
                  Edit student profile →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
