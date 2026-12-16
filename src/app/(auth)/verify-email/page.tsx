'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

function VerifyContent() {
  const sp = useSearchParams();
  const token = sp.get('token') ?? '';
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    token ? 'loading' : 'error',
  );
  const [message, setMessage] = useState(
    token ? 'Verifying your email address…' : 'Missing verification token.',
  );

  useEffect(() => {
    if (!token) return;
    fetch('/api/v1/auth/verify-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok) {
          setStatus('success');
          setMessage('Your email address has been verified.');
        } else {
          setStatus('error');
          setMessage(data?.error?.message ?? 'Verification link is invalid or expired.');
        }
      })
      .catch(() => {
        setStatus('error');
        setMessage('Could not verify email right now.');
      });
  }, [token]);

  return (
    <Card className="p-7 sm:p-9 space-y-5">
      <h1 className="text-[28px] text-on-surface">Email Verification</h1>
      <Alert variant={status === 'success' ? 'success' : status === 'error' ? 'danger' : 'info'}>
        {message}
      </Alert>
      <Link href="/login" className="block">
        <Button size="lg" className="w-full rounded-full">
          Go to Log in
        </Button>
      </Link>
    </Card>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<Card className="p-8 text-center text-sm text-muted">Verifying…</Card>}>
      <VerifyContent />
    </Suspense>
  );
}
