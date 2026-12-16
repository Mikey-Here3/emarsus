import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { PortalShell, type PortalNavItem } from '@/components/layout/portal-shell';
import { getCurrentSessionUser } from '@/lib/security/session';

const STUDENT_NAV: readonly PortalNavItem[] = [
  { href: '/student', label: 'Overview' },
  { href: '/student/discover', label: 'Discover Warsaw' },
  { href: '/student/saved', label: 'Saved Stays' },
  { href: '/student/requests', label: 'Booking Requests' },
  { href: '/student/bookings', label: 'My Bookings' },
  { href: '/student/checklist', label: 'Arrival Checklist' },
  { href: '/student/notifications', label: 'Notifications', badge: '2' },
  { href: '/student/profile', label: 'Profile' },
  { href: '/student/settings', label: 'Settings' },
  { href: '/student/support', label: 'Support' },
];

export default async function StudentLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentSessionUser();
  if (!user || user.role !== 'STUDENT') {
    redirect('/login');
  }

  return (
    <PortalShell
      portalName="Student Portal"
      roleLabel="Student"
      userName={user.fullName}
      userEmail={user.email}
      navItems={STUDENT_NAV}
    >
      {children}
    </PortalShell>
  );
}
