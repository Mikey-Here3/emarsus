'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

function ResetForm() {
  const sp = useSearchParams();
  const token = sp.get('token') ?? '';
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error?.message ?? 'Invalid or expired reset token.');
      } else {
        setDone(true);
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="p-7 sm:p-9">
      <h1 className="text-[28px] text-on-surface">Set a new password</h1>
      {done ? (
        <div className="mt-5 space-y-4">
          <Alert variant="success">
            Your password has been updated and previous sessions were revoked.
          </Alert>
          <Link href="/login" className="block">
            <Button size="lg" className="w-full rounded-full">
              Continue to Log in
            </Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error ? <Alert variant="danger">{error}</Alert> : null}
          <Input
            label="New password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            helperText="Minimum 10 characters with uppercase, lowercase, and a number."
          />
          <Button type="submit" size="lg" isLoading={loading} className="w-full rounded-full">
            Update password
          </Button>
        </form>
      )}
    </Card>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<Card className="p-8 text-center text-sm text-muted">Loading…</Card>}>
      <ResetForm />
    </Suspense>
  );
}
