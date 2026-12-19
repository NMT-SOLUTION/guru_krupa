import { z } from 'zod';
import { strongPasswordSchema } from './common.js';

export const loginSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address.').max(180),
  password: z.string().min(1, 'Password is required.').max(128),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.').max(128),
  newPassword: strongPasswordSchema,
});
