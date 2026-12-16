'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface StudentNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  category: 'HOLD' | 'REQUEST' | 'SYSTEM';
  unread: boolean;
  href: string;
}

const INITIAL: StudentNotification[] = [
  {
    id: 'N-101',
    title: '48-Hour Exclusive Hold Active — EH-DEMO-01',
    body: 'Your landlord accepted your stay near Metro Pole Mokotowskie. Complete the sandbox confirmation before the hold expires.',
    time: '2 hours ago',
    category: 'HOLD',
    unread: true,
    href: '/student/bookings/EH-DEMO-01',
  },
  {
    id: 'N-102',
    title: 'Booking Request Received by Marek Zieliński',
    body: 'Your request for Mokotów Metro Racławicka (REQ-4812) was delivered. Average host response time is under 4 hours.',
    time: 'Yesterday',
    category: 'REQUEST',
    unread: true,
    href: '/student/requests',
  },
  {
    id: 'N-103',
    title: 'Welcome to Kwartier Warsaw',
    body: 'Your Student Portal is active. Explore Warsaw districts and shortlist verified rooms without sharing passport scans.',
    time: '3 days ago',
    category: 'SYSTEM',
    unread: false,
    href: '/student/discover',
  },
];

export default function StudentNotificationsPage() {
  const [items, setItems] = useState<StudentNotification[]>(INITIAL);
  const [onlyUnread, setOnlyUnread] = useState(false);

  const visible = onlyUnread ? items.filter((i) => i.unread) : items;

  function markAllRead() {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[28px] font-semibold text-on-surface">Notifications</h1>
          <p className="mt-1 text-[14px] text-secondary">
            Landlord decisions, 48-hour hold alerts, and arrival updates.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={onlyUnread ? 'primary' : 'secondary'}
            onClick={() => setOnlyUnread((v) => !v)}
            className="rounded-full"
          >
            {onlyUnread ? 'Showing Unread' : 'Unread Only'}
          </Button>
          <Button size="sm" variant="secondary" onClick={markAllRead} className="rounded-full">
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all read
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {visible.length === 0 ? (
          <Card className="p-8 text-center text-[14px] text-secondary">
            You’re all caught up — no unread notifications.
          </Card>
        ) : (
          visible.map((n) => (
            <Card
              key={n.id}
              className={`p-5 transition-colors ${n.unread ? 'border-obsidian/30 bg-neutral' : 'bg-canvas/70'}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-info text-obsidian">
                    <Bell className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[14px] font-semibold text-on-surface">{n.title}</p>
                      {n.unread ? <Badge variant="primary">New</Badge> : null}
                    </div>
                    <p className="mt-1 text-[13px] text-secondary">{n.body}</p>
                    <p className="mt-1.5 text-[11px] text-muted">{n.time}</p>
                  </div>
                </div>
                <Link
                  href={n.href}
                  onClick={() =>
                    setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))
                  }
                  className="text-[12px] font-semibold text-primary hover:underline"
                >
                  Open →
                </Link>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
