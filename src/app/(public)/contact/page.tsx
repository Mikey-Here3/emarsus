'use client';

import { useState, type FormEvent } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, Container } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Student' | 'Landlord' | 'University / Partner' | 'Other'>('Student');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role, subject, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error?.message ?? 'Please check your form details and try again.');
      } else {
        setSuccess(data.message ?? 'Your message has been sent.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setError('Network error while submitting your message.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-2xl">
        <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">Contact</p>
        <h1 className="mt-2 text-[36px] text-on-surface sm:text-[42px]">
          Contact the Warsaw operations team
        </h1>
        <p className="mt-2 text-[15px] text-secondary">
          Questions about student stays, landlord onboarding, or university partnerships? Send us a
          note below.
        </p>

        <Card className="mt-8 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error ? <Alert variant="danger">{error}</Alert> : null}
            {success ? <Alert variant="success">{success}</Alert> : null}

            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sofia Martinez"
              />
              <Input
                label="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sofia@university.edu"
              />
            </div>

            <div>
              <label htmlFor="contact-role" className="block text-[13px] font-medium text-on-surface">
                I am a...
              </label>
              <select
                id="contact-role"
                value={role}
                onChange={(e) => setRole(e.target.value as typeof role)}
                className="mt-1.5 h-[48px] w-full rounded-[12px] border border-outline bg-neutral px-4 text-[14px] text-on-surface"
              >
                <option value="Student">Student</option>
                <option value="Landlord">Landlord / Residence Provider</option>
                <option value="University / Partner">University / ESN Partner</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <Input
              label="Subject"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Question about Mokotów semester stays"
            />

            <div>
              <label htmlFor="contact-message" className="block text-[13px] font-medium text-on-surface">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                minLength={20}
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write at least 20 characters explaining how we can help..."
                className="mt-1.5 w-full rounded-[16px] border border-outline bg-neutral p-4 text-[14px] text-on-surface placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/80"
              />
            </div>

            <Button type="submit" size="lg" isLoading={loading} className="w-full rounded-full">
              Send message
            </Button>
          </form>
        </Card>
      </Container>
    </div>
  );
}
