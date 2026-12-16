import { randomBytes, scrypt, timingSafeEqual } from 'crypto';
import { promisify } from 'util';

const scryptAsync = promisify(scrypt);
const KEY_LENGTH = 64;

/**
 * Secure password hashing using Node native crypto.scrypt with per-user 16-byte salt
 * and constant-time verification (SRS NFR-010).
 */
export async function hashPassword(plainPassword: string): Promise<string> {
  if (plainPassword.length < 10) {
    throw new Error('Password must be at least 10 characters long');
  }
  const salt = randomBytes(16).toString('hex');
  const derived = (await scryptAsync(plainPassword, salt, KEY_LENGTH)) as Buffer;
  return `scrypt$${salt}$${derived.toString('hex')}`;
}

export async function verifyPassword(plainPassword: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) {
    return false;
  }
  const expected = Buffer.from(hashHex, 'hex');
  const derived = (await scryptAsync(plainPassword, salt, expected.length)) as Buffer;
  if (derived.length !== expected.length) {
    return false;
  }
  return timingSafeEqual(derived, expected);
}
