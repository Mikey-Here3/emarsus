'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Check, Eye, EyeOff, GraduationCap, KeyRound } from 'lucide-react';
import { SplineEntrance } from '@/components/motion/spline-transition';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/modules/i18n/language-context';

function RegisterForm() {
  const router = useRouter();
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get('role') === 'landlord' ? 'LANDLORD' : 'STUDENT';

  const [role, setRole] = useState<'STUDENT' | 'LANDLORD'>(initialRole);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checks = [
    { label: 'At least 10 characters', ok: password.length >= 10 },
    { label: 'One uppercase letter', ok: /[A-Z]/.test(password) },
    { label: 'One lowercase letter', ok: /[a-z]/.test(password) },
    { label: 'One number', ok: /[0-9]/.test(password) },
  ];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          password,
          role,
          acceptedLegalPlaceholders: accepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error?.message ?? 'Registration failed. Please review your details.');
      } else {
        router.push(data.redirectTo ?? '/');
        router.refresh();
      }
    } catch {
      setError('Unable to reach registration server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SplineEntrance>
      <Card className="p-7 sm:p-9">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0A3A82]">
          Join ErasmusHousing
        </p>
        <h1 className="mt-1.5 text-[28px] font-semibold text-on-surface">{t.registerTitle}</h1>
        <p className="mt-1.5 text-[14px] text-secondary">{t.registerSub}</p>

        {/* Role Selector — strictly STUDENT or LANDLORD only (never Admin) */}
        <div className="mt-6 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account role">
          {(
            [
              {
                value: 'STUDENT',
                label: 'Student',
                sub: 'Search & request stays',
                icon: GraduationCap,
              },
              {
                value: 'LANDLORD',
                label: 'Landlord',
                sub: 'Publish & manage units',
                icon: KeyRound,
              },
            ] as const
          ).map((opt) => {
            const active = role === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setRole(opt.value)}
                className={`flex flex-col items-start rounded-[16px] border p-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-on-surface bg-info/60 text-on-surface'
                    : 'border-outline bg-neutral text-on-surface hover:bg-surface'
                }`}
              >
                <opt.icon className={`h-4 w-4 ${active ? 'text-primary' : 'text-secondary'}`} />
                <span className="mt-2 text-[14px] font-medium">{opt.label}</span>
                <span className="text-[11px] text-secondary">{opt.sub}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error ? <Alert variant="danger">{error}</Alert> : null}

          <Input
            label="Full name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Sofia Martinez"
          />

          <Input
            label="Email address"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="sofia@university.edu"
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              className="pr-11"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute top-[34px] right-3 rounded-full p-1.5 text-secondary hover:text-on-surface cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {/* Live Password Checklist */}
          <ul className="grid grid-cols-2 gap-1.5 rounded-[14px] bg-surface px-3.5 py-2.5 text-[11px]">
            {checks.map((c) => (
              <li
                key={c.label}
                className={`inline-flex items-center gap-1.5 ${
                  c.ok ? 'font-medium text-success' : 'text-muted'
                }`}
              >
                <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{c.label}</span>
              </li>
            ))}
          </ul>

          <label className="flex items-start gap-2.5 text-[12px] text-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              required
              className="mt-0.5 h-4 w-4 rounded border-outline accent-primary"
            />
            <span>
              I agree to the{' '}
              <Link href="/legal/terms" className="text-on-surface underline">
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link href="/legal/privacy" className="text-on-surface underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <Button type="submit" size="lg" isLoading={loading} className="w-full rounded-full">
            Create {role === 'LANDLORD' ? 'Landlord' : 'Student'} Account
          </Button>
        </form>

        <div className="mt-6 border-t border-outline pt-5 text-center text-[13px] text-secondary">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-on-surface underline">
            Log in
          </Link>
        </div>
      </Card>
    </SplineEntrance>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<Card className="p-8 text-center text-sm text-muted">Loading form…</Card>}>
      <RegisterForm />
    </Suspense>
  );
}
