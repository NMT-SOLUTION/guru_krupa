import { BaseModel } from './BaseModel.js';

export class SiteContentModel extends BaseModel {
  static toSettingsDTO(row) {
    if (!row) return null;
    return {
      brandName: row.brand_name,
      brandSub: row.brand_sub,
      fullName: row.full_name,
      tagline: row.tagline,
      motto: row.motto,
      logoUrl: row.logo_url || '',
      heroEyebrow: row.hero_eyebrow,
      heroTitleLine1: row.hero_title_line1,
      heroTitleLine2: row.hero_title_line2,
      heroSubtitle: row.hero_subtitle,
      heroImageUrl: row.hero_image_url || '',
      lastPublishedAt: this.toIso(row.last_published_at),
      updatedAt: this.toIso(row.updated_at),
    };
  }

  static toAboutDTO(row) {
    if (!row) return null;
    return {
      eyebrow: row.eyebrow,
      headingLine1: row.heading_line1,
      headingLine2: row.heading_line2,
      description: row.description,
      mission: row.mission || '',
      vision: row.vision || '',
      promise: row.promise,
      imageUrl: row.image_url || '',
      imageAlt: row.image_alt || '',
      updatedAt: this.toIso(row.updated_at),
    };
  }

  static toContactDTO(row) {
    if (!row) return null;
    const socials =
      typeof row.social_links === 'string'
        ? JSON.parse(row.social_links)
        : Array.isArray(row.social_links)
          ? row.social_links
          : [];
    const digitsOnly = String(row.phone || '').replace(/[^0-9+]/g, '');
    return {
      phone: row.phone,
      phoneHref: digitsOnly ? `tel:${digitsOnly}` : '#',
      email: row.email,
      emailHref: row.email ? `mailto:${row.email}` : '#',
      location: row.location,
      address: row.address || '',
      mapEmbedUrl: row.map_embed_url || '',
      socialLinks: socials,
      updatedAt: this.toIso(row.updated_at),
    };
  }
}
