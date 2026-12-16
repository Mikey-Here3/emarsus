'use client';

import { useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function StudentSettingsPage() {
  const [holdAlerts, setHoldAlerts] = useState(true);
  const [priceDrops, setPriceDrops] = useState(true);
  const [currency, setCurrency] = useState<'PLN' | 'EUR'>('PLN');
  const [language, setLanguage] = useState('pl');
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">Account Settings</h1>
        <p className="mt-1 text-[14px] text-secondary">
          Configure display currency, notification preferences, and session security.
        </p>
      </div>

      <Card className="p-6 sm:p-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Preferred Currency</span>
            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value as 'PLN' | 'EUR');
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            >
              <option value="PLN">PLN (Polish Złoty)</option>
              <option value="EUR">EUR (Euro)</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Portal Language</span>
            <select
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            >
              <option value="pl">Polski</option>
              <option value="en">English</option>
              <option value="de">Deutsch</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="it">Italiano</option>
              <option value="pt">Português</option>
            </select>
          </label>
        </div>

        <div className="space-y-3 border-t border-outline pt-4">
          <label className="flex items-center justify-between rounded-xl border border-outline bg-canvas px-4 py-3 text-[13px] cursor-pointer">
            <div>
              <p className="font-semibold text-on-surface">48-Hour Hold Expiry Reminders</p>
              <p className="text-[12px] text-muted">Email reminders 24h and 4h before an exclusive hold expires.</p>
            </div>
            <input
              type="checkbox"
              checked={holdAlerts}
              onChange={(e) => {
                setHoldAlerts(e.target.checked);
                setSaved(false);
              }}
              className="h-4 w-4 accent-obsidian"
            />
          </label>

          <label className="flex items-center justify-between rounded-xl border border-outline bg-canvas px-4 py-3 text-[13px] cursor-pointer">
            <div>
              <p className="font-semibold text-on-surface">Saved Stay Availability Updates</p>
              <p className="text-[12px] text-muted">Notify when a shortlisted Warsaw room opens for your semester.</p>
            </div>
            <input
              type="checkbox"
              checked={priceDrops}
              onChange={(e) => {
                setPriceDrops(e.target.checked);
                setSaved(false);
              }}
              className="h-4 w-4 accent-obsidian"
            />
          </label>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-outline bg-surface p-4 text-[13px]">
          <Lock className="h-4 w-4 text-obsidian" />
          <span className="text-secondary">
            Session protected by HttpOnly cookie &amp; server-side Student role guard.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button onClick={() => setSaved(true)} className="rounded-full">
            Save Preferences
          </Button>
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Settings saved
            </span>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
