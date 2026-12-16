import { AppError } from '@/lib/validation/errors';
import { getCurrentSessionUser, type AuthenticatedUser } from '@/lib/security/session';
import type { UserRole } from '@prisma/client';

export type StaffPermission =
  | 'admin:dashboard'
  | 'moderation:review'
  | 'verification:review'
  | 'support:manage'
  | 'bookings:inspect'
  | 'bookings:override'
  | 'users:manage'
  | 'roles:manage'
  | 'settings:manage'
  | 'audit:read'
  | 'finance:read';

const ROLE_PERMISSIONS: Record<UserRole, readonly StaffPermission[]> = {
  STUDENT: [],
  LANDLORD: [],
  MODERATOR: ['admin:dashboard', 'moderation:review', 'verification:review', 'bookings:inspect'],
  SUPPORT: ['admin:dashboard', 'support:manage', 'bookings:inspect', 'bookings:override'],
  FINANCE: ['admin:dashboard', 'finance:read', 'bookings:inspect'],
  SUPER_ADMIN: [
    'admin:dashboard',
    'moderation:review',
    'verification:review',
    'support:manage',
    'bookings:inspect',
    'bookings:override',
    'users:manage',
    'roles:manage',
    'settings:manage',
    'audit:read',
    'finance:read',
  ],
};

export function hasStaffPermission(role: UserRole, permission: StaffPermission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export async function requireSession(): Promise<AuthenticatedUser> {
  const user = await getCurrentSessionUser();
  if (!user) {
    throw new AppError('UNAUTHENTICATED', 401, 'Authentication is required.');
  }
  return user;
}

export function assertRole(user: AuthenticatedUser, allowedRoles: readonly UserRole[]): void {
  if (!allowedRoles.includes(user.role)) {
    throw new AppError('FORBIDDEN', 403, 'You do not have permission to access this resource.');
  }
}

export function assertStaffPermission(user: AuthenticatedUser, permission: StaffPermission): void {
  if (!hasStaffPermission(user.role, permission)) {
    throw new AppError('FORBIDDEN', 403, 'Insufficient staff permissions for this operation.');
  }
}

export function assertResourceOwnership(
  actor: AuthenticatedUser,
  ownerId: string,
  allowSuperAdmin = false,
): void {
  if (allowSuperAdmin && actor.role === 'SUPER_ADMIN') {
    return;
  }
  if (actor.id !== ownerId) {
    throw new AppError('FORBIDDEN', 403, 'You do not have access to this resource.');
  }
}

export function assertNotSelfModeration(reviewer: AuthenticatedUser, listingOwnerId: string): void {
  if (reviewer.id === listingOwnerId) {
    throw new AppError('FORBIDDEN', 403, 'Landlords cannot moderate or approve their own listings.');
  }
}
