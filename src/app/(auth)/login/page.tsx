'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { SplineEntrance } from '@/components/motion/spline-transition';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/modules/i18n/language-context';

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error?.message ?? 'Invalid email or password.');
      } else {
        router.push(data.redirectTo ?? '/');
        router.refresh();
      }
    } catch {
      setError('Unable to reach authentication server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SplineEntrance>
      <Card className="p-7 sm:p-9">
        <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">
          Welcome back
        </p>
        <h1 className="mt-1.5 text-[28px] font-semibold text-on-surface">{t.loginTitle}</h1>
        <p className="mt-1.5 text-[14px] text-secondary">{t.loginSub}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error ? <Alert variant="danger">{error}</Alert> : null}

          <Input
            label="Email address"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@university.edu"
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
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

          <div className="flex items-center justify-between text-[13px]">
            <span className="inline-flex items-center gap-1.5 text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              HTTP-only session
            </span>
            <Link
              href="/forgot-password"
              className="font-medium text-secondary hover:text-on-surface"
            >
              Forgot password?
            </Link>
          </div>

          <Button type="submit" size="lg" isLoading={loading} className="w-full rounded-full">
            Log in
          </Button>
        </form>

        <div className="mt-6 border-t border-outline pt-5 text-center text-[13px] text-secondary">
          New to Kwartier?{' '}
          <Link href="/register" className="font-medium text-on-surface underline">
            Create a Student or Landlord account
          </Link>
        </div>
      </Card>
    </SplineEntrance>
  );
}
