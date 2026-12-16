'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch('/api/v1/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error?.message ?? 'Could not process request.');
      } else {
        setMessage(data.message);
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="p-7 sm:p-9">
      <h1 className="text-[28px] text-on-surface">Reset your password</h1>
      <p className="mt-1.5 text-[14px] text-secondary">
        Enter your account email and we will send a time-limited reset link.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {error ? <Alert variant="danger">{error}</Alert> : null}
        {message ? <Alert variant="success">{message}</Alert> : null}
        <Input
          label="Email address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@university.edu"
        />
        <Button type="submit" size="lg" isLoading={loading} className="w-full rounded-full">
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-secondary">
        <Link href="/login" className="font-medium text-on-surface underline">
          Return to log in
        </Link>
      </p>
    </Card>
  );
}
