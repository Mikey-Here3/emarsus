import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { PortalShell, type PortalNavItem } from '@/components/layout/portal-shell';
import { getCurrentSessionUser } from '@/lib/security/session';

const STAFF_ROLES = new Set(['MODERATOR', 'SUPPORT', 'FINANCE', 'SUPER_ADMIN']);

const ADMIN_NAV: readonly PortalNavItem[] = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/moderation', label: 'Moderation Queue', badge: '2' },
  { href: '/admin/landlords', label: 'Landlord Verification', badge: '1' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/properties', label: 'Properties' },
  { href: '/admin/listings', label: 'Listings' },
  { href: '/admin/bookings', label: 'Bookings' },
  { href: '/admin/support', label: 'Support Cases', badge: '1' },
  { href: '/admin/reports', label: 'Reports & Finance' },
  { href: '/admin/audit-logs', label: 'Audit Logs' },
  { href: '/admin/roles', label: 'Roles & Permissions' },
  { href: '/admin/settings', label: 'Platform Settings' },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentSessionUser();
  if (!user || !STAFF_ROLES.has(user.role)) {
    redirect('/login');
  }

  return (
    <PortalShell
      portalName="Admin & Operations"
      roleLabel={user.role.replace('_', ' ')}
      userName={user.fullName}
      userEmail={user.email}
      navItems={ADMIN_NAV}
    >
      {children}
    </PortalShell>
  );
}
