'use client';

import { useEffect, useState } from 'react';
import { Building2, CheckCircle2, Globe, Sliders } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  DEFAULT_SITE_CONFIG,
  getDemoSiteConfig,
  saveDemoSiteConfig,
  type DemoSiteConfig,
} from '@/modules/portal/demo-portal-store';

const ALL_DISTRICTS = ['Śródmieście', 'Mokotów', 'Wola', 'Ochota', 'Praga-Północ', 'Żoliborz', 'Ursynów', 'Bielany'];
const ALL_PROPERTY_TYPES = [
  { id: 'PRIVATE_ROOM', label: 'Private Room' },
  { id: 'STUDIO', label: 'Studio' },
  { id: 'APARTMENT', label: 'Entire Apartment' },
  { id: 'STUDENT_RESIDENCE', label: 'Student Residence' },
  { id: 'SHARED_ROOM', label: 'Shared Room' },
];

export default function AdminSettingsPage() {
  const [tab, setTab] = useState<'booking' | 'accommodations' | 'pages'>('booking');
  const [config, setConfig] = useState<DemoSiteConfig>(DEFAULT_SITE_CONFIG);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setConfig(getDemoSiteConfig());
  }, []);

  function updateConfig(patch: Partial<DemoSiteConfig>) {
    setConfig((prev) => ({ ...prev, ...patch }));
    setSaved(false);
  }

  function toggleDistrict(d: string) {
    const next = config.activeDistricts.includes(d)
      ? config.activeDistricts.filter((x) => x !== d)
      : [...config.activeDistricts, d];
    updateConfig({ activeDistricts: next });
  }

  function togglePropertyType(t: string) {
    const next = config.enabledPropertyTypes.includes(t)
      ? config.enabledPropertyTypes.filter((x) => x !== t)
      : [...config.enabledPropertyTypes, t];
    updateConfig({ enabledPropertyTypes: next });
  }

  function togglePage(key: keyof DemoSiteConfig['pagesEnabled']) {
    updateConfig({
      pagesEnabled: { ...config.pagesEnabled, [key]: !config.pagesEnabled[key] },
    });
  }

  function handleSave() {
    saveDemoSiteConfig(config);
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Platform, Pages &amp; Accommodations Configuration
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Centralized Admin controls for booking holds, accommodation moderation rules, Warsaw districts, and public pages. Changes sync immediately across portals.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'booking', label: 'Booking & Hold Rules', icon: Sliders },
          { id: 'accommodations', label: 'Accommodations & Districts', icon: Building2 },
          { id: 'pages', label: 'Public Pages & Banners', icon: Globe },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-obsidian text-white'
                  : 'border border-outline bg-neutral text-secondary hover:text-on-surface'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-outline bg-neutral p-6 sm:p-8 space-y-6 max-w-3xl">
        {tab === 'booking' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Temporary Reservation Hold (Hours)
                </span>
                <input
                  type="number"
                  min={12}
                  max={168}
                  value={config.holdDurationHours}
                  onChange={(e) => updateConfig({ holdDurationHours: Number(e.target.value) || 48 })}
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2 text-[14px]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Max Active Requests per Student
                </span>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={config.maxPendingRequestsPerStudent}
                  onChange={(e) =>
                    updateConfig({ maxPendingRequestsPerStudent: Number(e.target.value) || 5 })
                  }
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2 text-[14px]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[13px] font-semibold text-on-surface">Default Language</span>
                <select
                  value={config.defaultLanguage}
                  onChange={(e) =>
                    updateConfig({
                      defaultLanguage: e.target.value as DemoSiteConfig['defaultLanguage'],
                    })
                  }
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2 text-[14px]"
                >
                  <option value="pl">Polski (PL)</option>
                  <option value="en">English (EN)</option>
                  <option value="de">Deutsch (DE)</option>
                  <option value="es">Español (ES)</option>
                  <option value="fr">Français (FR)</option>
                  <option value="it">Italiano (IT)</option>
                  <option value="pt">Português (PT)</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-[13px] font-semibold text-on-surface">Default Currency</span>
                <select
                  value={config.defaultCurrency}
                  onChange={(e) =>
                    updateConfig({
                      defaultCurrency: e.target.value as DemoSiteConfig['defaultCurrency'],
                    })
                  }
                  className="w-full rounded-xl border border-outline bg-canvas px-4 py-2 text-[14px]"
                >
                  <option value="PLN">PLN (Polish Złoty)</option>
                  <option value="EUR">EUR (Euro)</option>
                </select>
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-outline pt-5">
              <div>
                <p className="text-[13px] font-semibold text-on-surface">
                  Payment Sandbox Demonstration
                </p>
                <p className="text-[12px] text-muted">
                  Allows students to complete test confirmation on held bookings (no real money charged).
                </p>
              </div>
              <input
                type="checkbox"
                checked={config.sandboxPaymentEnabled}
                onChange={(e) => updateConfig({ sandboxPaymentEnabled: e.target.checked })}
                className="h-5 w-5 accent-obsidian cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between border-t border-outline pt-5 opacity-70">
              <div>
                <p className="text-[13px] font-semibold text-on-surface">
                  Live Payment Collection &amp; Payouts
                </p>
                <p className="text-[12px] text-muted">
                  Permanently disabled in MVP until legal, accounting, and PSP decisions are approved.
                </p>
              </div>
              <Badge variant="danger">Locked OFF</Badge>
            </div>
          </div>
        )}

        {tab === 'accommodations' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[13px] font-semibold text-on-surface">
                  Mandatory Admin Moderation Before Publishing
                </p>
                <p className="text-[12px] text-muted">
                  Landlords cannot self-publish; every new listing requires moderator approval.
                </p>
              </div>
              <input
                type="checkbox"
                checked={config.requireAdminModeration}
                onChange={(e) => updateConfig({ requireAdminModeration: e.target.checked })}
                className="h-5 w-5 accent-obsidian cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between border-t border-outline pt-4">
              <div>
                <p className="text-[13px] font-semibold text-on-surface">
                  Hide Private Street Address Until Confirmed
                </p>
                <p className="text-[12px] text-muted">
                  Protects landlord privacy on public marketplace listings (SRS NFR-020).
                </p>
              </div>
              <input
                type="checkbox"
                checked={config.hidePrivateAddressUntilConfirmed}
                onChange={(e) =>
                  updateConfig({ hidePrivateAddressUntilConfirmed: e.target.checked })
                }
                className="h-5 w-5 accent-obsidian cursor-pointer"
              />
            </div>

            <div className="border-t border-outline pt-4">
              <p className="text-[13px] font-semibold text-on-surface">
                Active Warsaw Districts ({config.activeDistricts.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ALL_DISTRICTS.map((d) => {
                  const on = config.activeDistricts.includes(d);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggleDistrict(d)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold cursor-pointer ${
                        on
                          ? 'bg-obsidian text-white'
                          : 'border border-outline bg-canvas text-secondary'
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-outline pt-4">
              <p className="text-[13px] font-semibold text-on-surface">
                Enabled Accommodation Types
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ALL_PROPERTY_TYPES.map((t) => {
                  const on = config.enabledPropertyTypes.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => togglePropertyType(t.id)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold cursor-pointer ${
                        on
                          ? 'bg-primary text-white'
                          : 'border border-outline bg-canvas text-secondary'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'pages' && (
          <div className="space-y-5">
            <label className="block space-y-1.5">
              <span className="text-[13px] font-semibold text-on-surface">
                Live Portal Announcement Banner (Shown in Student Dashboard)
              </span>
              <input
                value={config.portalAnnouncement}
                onChange={(e) => updateConfig({ portalAnnouncement: e.target.value })}
                className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[13px]"
              />
            </label>

            <div className="border-t border-outline pt-4 space-y-2.5">
              <p className="text-[13px] font-semibold text-on-surface">
                Public Marketplace Pages &amp; Sections
              </p>
              {(
                [
                  ['homepage', 'Homepage (/)'],
                  ['accommodation', 'Accommodation Discovery & Search (/accommodation)'],
                  ['howItWorks', 'How It Works (/how-it-works)'],
                  ['landlords', 'For Landlords (/landlords)'],
                  ['guarantee', 'Kwartier Guarantee (/guarantee)'],
                  ['blog', 'Student Guides & Blog (/blog)'],
                  ['faq', 'Help Center & FAQ (/help, /faq)'],
                  ['contact', 'Contact Support (/contact)'],
                  ['legalDraftBanner', 'Legal Draft Notice Banner (/legal/*)'],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center justify-between rounded-xl border border-outline bg-canvas px-4 py-3 text-[13px] cursor-pointer"
                >
                  <span className="font-medium text-on-surface">{label}</span>
                  <input
                    type="checkbox"
                    checked={config.pagesEnabled[key]}
                    onChange={() => togglePage(key)}
                    className="h-4 w-4 accent-obsidian"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-outline pt-5">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full bg-obsidian px-6 py-2.5 text-[13px] font-semibold text-white cursor-pointer"
          >
            Save All Configurations
          </button>
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Configuration saved and synced across Student &amp; Landlord portals
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
