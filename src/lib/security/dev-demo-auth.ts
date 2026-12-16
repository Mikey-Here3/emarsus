import type { AuthenticatedUser } from '@/lib/security/session';

export interface DevDemoAccount {
  email: string;
  password: string;
  user: AuthenticatedUser;
  redirectTo: string;
  label: string;
}

/**
 * Strictly non-production dev test accounts used ONLY when DATABASE_URL is not configured
 * so the Product Owner can preview and test Student, Landlord, and Admin portals before DB wiring.
 */
export const DEV_DEMO_ACCOUNTS: readonly DevDemoAccount[] = [
  {
    label: 'Student',
    email: 'student@demo.kwartier.eu',
    password: 'KwartierDemo!2026',
    redirectTo: '/student',
    user: {
      id: 'demo-student-1',
      email: 'student@demo.kwartier.eu',
      fullName: 'Sofia Martinez',
      role: 'STUDENT',
      status: 'ACTIVE',
      emailVerifiedAt: new Date('2026-10-01T10:00:00.000Z'),
    },
  },
  {
    label: 'Landlord',
    email: 'landlord@demo.kwartier.eu',
    password: 'KwartierDemo!2026',
    redirectTo: '/landlord',
    user: {
      id: 'demo-landlord-1',
      email: 'landlord@demo.kwartier.eu',
      fullName: 'Marek Kowalski',
      role: 'LANDLORD',
      status: 'ACTIVE',
      emailVerifiedAt: new Date('2026-10-01T10:00:00.000Z'),
    },
  },
  {
    label: 'Admin',
    email: 'admin@demo.kwartier.eu',
    password: 'KwartierDemo!2026',
    redirectTo: '/admin',
    user: {
      id: 'demo-admin-1',
      email: 'admin@demo.kwartier.eu',
      fullName: 'Kwartier Operations Admin',
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      emailVerifiedAt: new Date('2026-10-01T10:00:00.000Z'),
    },
  },
];

export function isDevDemoAuthActive(): boolean {
  return process.env.NODE_ENV !== 'production' && !process.env.DATABASE_URL;
}

export function matchDevDemoCredentials(email: string, password: string): DevDemoAccount | null {
  if (!isDevDemoAuthActive()) return null;
  const normalized = email.trim().toLowerCase();
  return (
    DEV_DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === normalized && acc.password === password,
    ) ?? null
  );
}

export function getDevDemoUserByCookieToken(token: string): AuthenticatedUser | null {
  if (!isDevDemoAuthActive()) return null;
  if (!token.startsWith('devdemo:')) return null;
  const userId = token.slice('devdemo:'.length);
  return DEV_DEMO_ACCOUNTS.find((acc) => acc.user.id === userId)?.user ?? null;
}
