import { z } from 'zod';

/**
 * Public registration schema strictly permits ONLY STUDENT or LANDLORD.
 * Public users can never self-assign administrative or staff roles (Master Prompt Section 9.12).
 */
export const publicRegisterSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z
    .string()
    .min(10, 'Password must be at least 10 characters')
    .max(128)
    .regex(/[A-Z]/, 'Password must include an uppercase letter')
    .regex(/[a-z]/, 'Password must include a lowercase letter')
    .regex(/[0-9]/, 'Password must include a number'),
  role: z.enum(['STUDENT', 'LANDLORD'], {
    errorMap: () => ({ message: 'Public registration is limited to Student or Landlord accounts.' }),
  }),
  acceptedLegalPlaceholders: z.literal(true, {
    errorMap: () => ({ message: 'You must acknowledge the terms and privacy notice.' }),
  }),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(16, 'Invalid reset token'),
  password: publicRegisterSchema.shape.password,
});

export type PublicRegisterInput = z.infer<typeof publicRegisterSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
