import { z } from 'zod';
import { ROLES } from '../config/security.js';
import { strongPasswordSchema } from './common.js';

const roleEnum = z.enum([
  ROLES.SUPER_ADMIN,
  ROLES.ADMIN,
  ROLES.EDITOR,
  ROLES.VIEWER,
]);

export const createUserSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  password: strongPasswordSchema,
  role: roleEnum,
});

export const updateUserSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  role: roleEnum.optional(),
  isActive: z.boolean().optional(),
  unlock: z.boolean().optional(),
});
