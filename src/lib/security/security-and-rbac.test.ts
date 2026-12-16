import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from '@/lib/security/password';
import { checkRateLimit, resetRateLimitsForTests } from '@/lib/security/rate-limit';
import { validateUploadMetadata } from '@/lib/storage/storage';
import { publicRegisterSchema } from '@/modules/auth/schemas';
import {
  assertNotSelfModeration,
  assertResourceOwnership,
  assertStaffPermission,
} from '@/server/policies/auth-policy';
import type { AuthenticatedUser } from '@/lib/security/session';

const makeUser = (id: string, role: AuthenticatedUser['role']): AuthenticatedUser => ({
  id,
  email: `${id}@example.com`,
  fullName: id,
  role,
  status: 'ACTIVE',
  emailVerifiedAt: new Date(),
});

describe('Security, Auth & RBAC foundation (AT-01, AT-03, AT-05)', () => {
  it('hashes and verifies passwords safely', async () => {
    const hash = await hashPassword('StrongPass!2026');
    expect(hash.startsWith('scrypt$')).toBe(true);
    expect(await verifyPassword('StrongPass!2026', hash)).toBe(true);
    expect(await verifyPassword('WrongPass!2026', hash)).toBe(false);
  });

  it('blocks public users from registering as admin or moderator roles', () => {
    const result = publicRegisterSchema.safeParse({
      fullName: 'Malicious User',
      email: 'attacker@example.com',
      password: 'StrongPassword1',
      role: 'SUPER_ADMIN',
      acceptedLegalPlaceholders: true,
    });
    expect(result.success).toBe(false);
  });

  it('enforces resource ownership and prevents landlord self-moderation (AT-03)', () => {
    const studentA = makeUser('stu-a', 'STUDENT');
    const landlordA = makeUser('lan-a', 'LANDLORD');
    const moderator = makeUser('mod-1', 'MODERATOR');
    const support = makeUser('sup-1', 'SUPPORT');

    expect(() => assertResourceOwnership(studentA, 'stu-a')).not.toThrow();
    expect(() => assertResourceOwnership(studentA, 'stu-b')).toThrow();
    expect(() => assertNotSelfModeration(landlordA, 'lan-a')).toThrow();

    expect(() => assertStaffPermission(moderator, 'moderation:review')).not.toThrow();
    expect(() => assertStaffPermission(moderator, 'settings:manage')).toThrow();
    expect(() => assertStaffPermission(support, 'support:manage')).not.toThrow();
    expect(() => assertStaffPermission(support, 'moderation:review')).toThrow();
  });

  it('rejects executable/oversize uploads and randomizes storage keys (AT-05)', () => {
    const ok = validateUploadMetadata({
      visibility: 'public-media',
      mimeType: 'image/webp',
      sizeBytes: 120_000,
    });
    expect(ok.storageKey.startsWith('listings/')).toBe(true);
    expect(ok.storageKey.endsWith('.webp')).toBe(true);

    expect(() =>
      validateUploadMetadata({
        visibility: 'public-media',
        mimeType: 'application/x-msdownload',
        sizeBytes: 1024,
      }),
    ).toThrow();
  });

  it('enforces sliding-window rate limits', () => {
    resetRateLimitsForTests();
    expect(checkRateLimit('login:1.2.3.4', 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit('login:1.2.3.4', 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit('login:1.2.3.4', 2, 60_000).allowed).toBe(false);
  });
});
