import { randomUUID } from 'crypto';
import { AppError } from '@/lib/validation/errors';

export type StorageVisibility = 'public-media' | 'private-evidence';

const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_EVIDENCE_MIME = new Set(['application/pdf', 'image/jpeg', 'image/png']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_EVIDENCE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateUploadMetadata(params: {
  visibility: StorageVisibility;
  mimeType: string;
  sizeBytes: number;
}): { extension: string; storageKey: string } {
  const { visibility, mimeType, sizeBytes } = params;

  if (visibility === 'public-media') {
    if (!ALLOWED_IMAGE_MIME.has(mimeType)) {
      throw new AppError('VALIDATION_ERROR', 400, 'Only JPEG, PNG, and WebP images are allowed.');
    }
    if (sizeBytes <= 0 || sizeBytes > MAX_IMAGE_BYTES) {
      throw new AppError('VALIDATION_ERROR', 400, 'Image size must be between 1 byte and 5 MB.');
    }
  } else {
    if (!ALLOWED_EVIDENCE_MIME.has(mimeType)) {
      throw new AppError('VALIDATION_ERROR', 400, 'Unsupported verification file format.');
    }
    if (sizeBytes <= 0 || sizeBytes > MAX_EVIDENCE_BYTES) {
      throw new AppError('VALIDATION_ERROR', 400, 'File size must be between 1 byte and 10 MB.');
    }
  }

  const extension = mimeType === 'image/jpeg' ? 'jpg' : mimeType === 'image/png' ? 'png' : mimeType === 'image/webp' ? 'webp' : 'pdf';
  const prefix = visibility === 'public-media' ? 'listings' : 'private-evidence';
  // Randomized storage key prevents path traversal and filename enumeration (NFR-014)
  const storageKey = `${prefix}/${randomUUID()}.${extension}`;

  return { extension, storageKey };
}
