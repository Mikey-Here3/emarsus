import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { PortalShell, type PortalNavItem } from '@/components/layout/portal-shell';
import { getCurrentSessionUser } from '@/lib/security/session';

const LANDLORD_NAV: readonly PortalNavItem[] = [
  { href: '/landlord', label: 'Overview' },
  { href: '/landlord/onboarding', label: 'Onboarding' },
  { href: '/landlord/verification', label: 'Verification', badge: 'Verified' },
  { href: '/landlord/properties', label: 'Properties' },
  { href: '/landlord/properties/new', label: '+ Publish Property' },
  { href: '/landlord/units', label: 'Units' },
  { href: '/landlord/listings', label: 'Listings' },
  { href: '/landlord/availability', label: 'Availability' },
  { href: '/landlord/pricing', label: 'Pricing & Bills' },
  { href: '/landlord/requests', label: 'Booking Requests', badge: '2' },
  { href: '/landlord/bookings', label: 'Bookings' },
  { href: '/landlord/calendar', label: 'Calendar' },
  { href: '/landlord/notifications', label: 'Notifications' },
  { href: '/landlord/profile', label: 'Profile' },
  { href: '/landlord/settings', label: 'Settings' },
  { href: '/landlord/support', label: 'Support' },
];

export default async function LandlordLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentSessionUser();
  if (!user || user.role !== 'LANDLORD') {
    redirect('/login');
  }

  return (
    <PortalShell
      portalName="Landlord Portal"
      roleLabel="Landlord"
      userName={user.fullName}
      userEmail={user.email}
      navItems={LANDLORD_NAV}
    >
      {children}
    </PortalShell>
  );
}
