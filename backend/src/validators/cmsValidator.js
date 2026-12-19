import { z } from 'zod';
import { safeUrlSchema } from './common.js';

export const brandingSchema = z.object({
  brandName: z.string().trim().min(2).max(120),
  brandSub: z.string().trim().min(2).max(120),
  fullName: z.string().trim().min(2).max(180),
  tagline: z.string().trim().min(2).max(160),
  motto: z.string().trim().min(2).max(200),
  logoUrl: safeUrlSchema.optional().default(''),
  heroEyebrow: z.string().trim().min(2).max(120),
  heroTitleLine1: z.string().trim().min(2).max(120),
  heroTitleLine2: z.string().trim().min(2).max(120),
  heroSubtitle: z.string().trim().min(5).max(300),
  heroImageUrl: safeUrlSchema.optional().default(''),
});

export const aboutSchema = z.object({
  eyebrow: z.string().trim().min(2).max(100),
  headingLine1: z.string().trim().min(2).max(160),
  headingLine2: z.string().trim().min(2).max(160),
  description: z.string().trim().min(10).max(2500),
  mission: z.string().trim().max(1500).optional().default(''),
  vision: z.string().trim().max(1500).optional().default(''),
  promise: z.string().trim().min(2).max(200),
  imageUrl: safeUrlSchema.optional().default(''),
  imageAlt: z.string().trim().max(200).optional().default(''),
});

export const contactSchema = z.object({
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(180),
  location: z.string().trim().min(2).max(160),
  address: z.string().trim().max(500).optional().default(''),
  mapEmbedUrl: safeUrlSchema.optional().default(''),
  socialLinks: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(60),
        href: safeUrlSchema.optional(),
        url: safeUrlSchema.optional(),
        icon: z.string().trim().max(20).optional(),
      })
    )
    .max(10)
    .optional()
    .default([]),
});

const ICON_ENUM = z.enum([
  'truck',
  'box',
  'plane',
  'gear',
  'ship',
  'cube',
  'hand',
  'globe',
  'package',
  'wheat',
  'building',
  'factory',
]);

export const serviceCreateSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]*$/, 'Slug may only contain lowercase letters, numbers, and hyphens.')
    .max(80)
    .optional(),
  description: z.string().trim().min(5).max(1000),
  icon: ICON_ENUM.optional().default('truck'),
  imageUrl: safeUrlSchema.optional().default(''),
  imageAlt: z.string().trim().max(180).optional().default(''),
  imagePosition: z.string().trim().max(40).optional().default('center center'),
  sortOrder: z.coerce.number().int().min(0).max(500).optional(),
  isActive: z.boolean().optional().default(true),
});

export const serviceUpdateSchema = serviceCreateSchema.partial();

export const teamCreateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().min(2).max(140),
  qualification: z.string().trim().max(160).optional().default(''),
  bio: z.string().trim().max(1000).optional().default(''),
  photoUrl: safeUrlSchema.optional().default(''),
  sortOrder: z.coerce.number().int().min(0).max(500).optional(),
  isActive: z.boolean().optional().default(true),
});

export const teamUpdateSchema = teamCreateSchema.partial();

export const galleryCreateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  altText: z.string().trim().max(200).optional().default(''),
  category: z.string().trim().min(2).max(60).optional().default('Operations'),
  imageUrl: safeUrlSchema.refine((v) => v.length > 0, {
    message: 'Image URL is required.',
  }),
  sortOrder: z.coerce.number().int().min(0).max(500).optional(),
  isActive: z.boolean().optional().default(true),
});

export const galleryUpdateSchema = galleryCreateSchema.partial();

export const clientCreateSchema = z.object({
  name: z.string().trim().min(2).max(140),
  presetKey: z
    .enum([
      '',
      'tata',
      'reliance',
      'mahindra',
      'godrej',
      'tesco',
      'amazon',
      'flipkart',
    ])
    .optional()
    .default(''),
  logoUrl: safeUrlSchema.optional().default(''),
  websiteUrl: safeUrlSchema.optional().default(''),
  sortOrder: z.coerce.number().int().min(0).max(500).optional(),
  isActive: z.boolean().optional().default(true),
});

export const clientUpdateSchema = clientCreateSchema.partial();
