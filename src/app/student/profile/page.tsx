'use client';

import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function StudentProfilePage() {
  const [fullName, setFullName] = useState('Anna Kowalska');
  const [university, setUniversity] = useState('University of Warsaw');
  const [program, setProgram] = useState('Erasmus+ Exchange · Architecture');
  const [arrivalDate, setArrivalDate] = useState('2026-10-01');
  const [departureDate, setDepartureDate] = useState('2027-02-28');
  const [preferredDistrict, setPreferredDistrict] = useState('Mokotów');
  const [currency, setCurrency] = useState<'PLN' | 'EUR'>('PLN');
  const [bio, setBio] = useState(
    'Quiet, tidy architecture student arriving for the Winter 2026/27 semester. Non-smoker, no pets.',
  );
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-[28px] font-semibold text-on-surface">Student Profile</h1>
          <p className="mt-1 text-[14px] text-secondary">
            Landlords see your academic summary when you submit a booking request.
          </p>
        </div>
        <Badge variant="success">Profile Complete</Badge>
      </div>

      <Card className="p-6 sm:p-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Full Name</span>
            <input
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Host University in Poland</span>
            <input
              value={university}
              onChange={(e) => {
                setUniversity(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-[13px] font-medium text-on-surface">Study Program / Faculty</span>
            <input
              value={program}
              onChange={(e) => {
                setProgram(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Planned Arrival</span>
            <input
              type="date"
              value={arrivalDate}
              onChange={(e) => {
                setArrivalDate(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Planned Departure</span>
            <input
              type="date"
              value={departureDate}
              onChange={(e) => {
                setDepartureDate(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Preferred Warsaw District</span>
            <select
              value={preferredDistrict}
              onChange={(e) => {
                setPreferredDistrict(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas px-4 py-2.5 text-[14px]"
            >
              <option>Śródmieście</option>
              <option>Mokotów</option>
              <option>Wola</option>
              <option>Ochota</option>
              <option>Praga-Północ</option>
              <option>Żoliborz</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium text-on-surface">Preferred Display Currency</span>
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
          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-[13px] font-medium text-on-surface">Short Bio for Landlords</span>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => {
                setBio(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-outline bg-canvas p-3.5 text-[14px]"
            />
          </label>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-[12px] text-emerald-900">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <span>
            <strong>Privacy Guarantee:</strong> Kwartier never collects passport scans or PESEL
            numbers on-platform in MVP. Only your university enrollment confirmation is shared when
            needed.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button onClick={() => setSaved(true)} className="rounded-full">
            Save Student Profile
          </Button>
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Profile updated
            </span>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
