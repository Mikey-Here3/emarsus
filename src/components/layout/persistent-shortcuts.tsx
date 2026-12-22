'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { CheckCircle2, Home, Users, X } from 'lucide-react';

/**
 * Persistent Site-Wide Shortcuts (Visual Brief Page 3 & Page 8):
 * 1) "Find me a home" — opens compact enquiry panel requesting monthly budget + email -> POST /api/v1/enquiry
 * 2) "Meet your Erasmus people" — links directly to /community
 */
export function PersistentShortcuts() {
  const [open, setOpen] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState('500');
  const [currency, setCurrency] = useState<'EUR' | 'PLN'>('EUR');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch('/api/v1/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          monthlyBudget: Number(monthlyBudget),
          currency,
          email,
          city: 'Warsaw',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error?.message ?? 'Please check your budget and email address.');
      } else {
        setSuccessMsg(data.message ?? 'Your enquiry has been sent.');
        setEmail('');
      }
    } catch {
      setError('Unable to send enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed right-3 bottom-3 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-5">
      {/* Compact Enquiry Panel */}
      {open ? (
        <div
          role="dialog"
          aria-label="Find me a home enquiry"
          className="mb-1 w-[min(340px,calc(100vw-24px))] rounded-2xl border border-outline bg-neutral p-5 shadow-[0_20px_50px_rgba(23,43,77,0.18)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-heading text-[16px] font-semibold text-on-surface">
                Find me a home
              </p>
              <p className="mt-0.5 text-[12px] text-secondary">
                Share your monthly budget and email — our team will help you narrow down Warsaw options.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close enquiry panel"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-secondary hover:bg-surface cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {successMsg ? (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-[12px] text-emerald-900">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p>{successMsg}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSuccessMsg(null);
                  setOpen(false);
                }}
                className="mt-2.5 text-[12px] font-semibold text-primary underline cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              {error ? (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-[12px] text-error">{error}</p>
              ) : null}

              <div>
                <label
                  htmlFor="shortcut-budget"
                  className="block text-[12px] font-medium text-on-surface"
                >
                  Monthly budget
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    id="shortcut-budget"
                    type="number"
                    min={100}
                    max={25000}
                    required
                    value={monthlyBudget}
                    onChange={(e) => setMonthlyBudget(e.target.value)}
                    className="h-10 flex-1 rounded-xl border border-outline bg-canvas px-3 text-[13px] text-on-surface"
                  />
                  <select
                    aria-label="Budget currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as 'EUR' | 'PLN')}
                    className="h-10 rounded-xl border border-outline bg-canvas px-2.5 text-[13px] font-medium text-on-surface"
                  >
                    <option value="EUR">EUR</option>
                    <option value="PLN">PLN</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="shortcut-email"
                  className="block text-[12px] font-medium text-on-surface"
                >
                  Your email
                </label>
                <input
                  id="shortcut-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="mt-1 h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px] text-on-surface"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Sending…' : 'Send enquiry'}
              </button>
            </form>
          )}
        </div>
      ) : null}

      {/* Two Compact Floating Shortcut Pills */}
      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setError(null);
          }}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-[12px] font-semibold text-white shadow-[0_8px_22px_rgba(40,108,89,0.28)] transition-colors hover:bg-primary-hover sm:h-11 sm:px-4.5 sm:text-[13px] cursor-pointer"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Find me a home</span>
        </button>

        <Link
          href="/community"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-[#003399]/25 bg-[#003399] px-4 text-[12px] font-semibold text-white shadow-[0_8px_22px_rgba(0,51,153,0.25)] transition-colors hover:bg-[#002673] sm:h-11 sm:px-4.5 sm:text-[13px]"
        >
          <Users className="h-4 w-4 text-[#FFCC00]" aria-hidden="true" />
          <span className="hidden sm:inline">Meet your Erasmus people</span>
          <span className="sm:hidden">Community</span>
        </Link>
      </div>
    </div>
  );
}
