import { z } from 'zod';
import { PASSWORD_POLICY_MESSAGE, PASSWORD_REGEX } from '../config/security.js';
import { isSafeMediaOrLinkUrl } from '../helpers/sanitize.js';

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const safeUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine((val) => isSafeMediaOrLinkUrl(val), {
    message: 'URL must be a relative path or an http/https URL.',
  });

export const strongPasswordSchema = z
  .string()
  .regex(PASSWORD_REGEX, PASSWORD_POLICY_MESSAGE);

export const reorderSchema = z.object({
  ids: z.array(z.coerce.number().int().positive()).min(1).max(200),
});
