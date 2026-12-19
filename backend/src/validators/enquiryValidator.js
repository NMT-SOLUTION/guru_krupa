import { z } from 'zod';

export const publicEnquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(30)
    .regex(/^[+0-9()\s-]+$/, 'Phone number contains invalid characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(180)
    .optional()
    .or(z.literal('')),
  service: z.string().trim().min(2, 'Please select a service.').max(140),
  message: z.string().trim().max(2000).optional().default(''),
  consent: z.boolean().refine((v) => v === true, {
    message: 'You must agree to the privacy policy before submitting.',
  }),
  // Honeypot anti-bot field (must stay empty)
  website: z.string().max(120).optional().default(''),
});

export const adminEnquiryUpdateSchema = z.object({
  status: z.enum(['new', 'in_progress', 'replied', 'archived']).optional(),
  internalNotes: z.string().trim().max(2000).optional(),
});

export const privacySubjectSchema = z
  .object({
    email: z.string().trim().email().max(180).optional().or(z.literal('')),
    phone: z.string().trim().max(30).optional().or(z.literal('')),
  })
  .refine((d) => Boolean(d.email || d.phone), {
    message: 'Provide at least an email address or a phone number.',
  });
