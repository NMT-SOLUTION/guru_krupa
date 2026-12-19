import { query } from '../config/database.js';

export class SiteContentRepository {
  async getSettings() {
    const { rows } = await query('SELECT * FROM site_settings WHERE id = 1');
    return rows[0] || null;
  }

  async updateSettings(data, userId) {
    const { rows } = await query(
      `UPDATE site_settings
       SET brand_name = $1,
           brand_sub = $2,
           full_name = $3,
           tagline = $4,
           motto = $5,
           logo_url = $6,
           hero_eyebrow = $7,
           hero_title_line1 = $8,
           hero_title_line2 = $9,
           hero_subtitle = $10,
           hero_image_url = $11,
           updated_by = $12,
           updated_at = NOW()
       WHERE id = 1
       RETURNING *`,
      [
        data.brandName,
        data.brandSub,
        data.fullName,
        data.tagline,
        data.motto,
        data.logoUrl ?? '',
        data.heroEyebrow,
        data.heroTitleLine1,
        data.heroTitleLine2,
        data.heroSubtitle,
        data.heroImageUrl ?? '',
        userId || null,
      ]
    );
    return rows[0];
  }

  async markPublished(userId) {
    const { rows } = await query(
      `UPDATE site_settings
       SET last_published_at = NOW(), updated_by = $1, updated_at = NOW()
       WHERE id = 1
       RETURNING *`,
      [userId || null]
    );
    return rows[0];
  }

  async getAbout() {
    const { rows } = await query('SELECT * FROM about_content WHERE id = 1');
    return rows[0] || null;
  }

  async updateAbout(data, userId) {
    const { rows } = await query(
      `UPDATE about_content
       SET eyebrow = $1,
           heading_line1 = $2,
           heading_line2 = $3,
           description = $4,
           mission = $5,
           vision = $6,
           promise = $7,
           image_url = $8,
           image_alt = $9,
           updated_by = $10,
           updated_at = NOW()
       WHERE id = 1
       RETURNING *`,
      [
        data.eyebrow,
        data.headingLine1,
        data.headingLine2,
        data.description,
        data.mission ?? '',
        data.vision ?? '',
        data.promise,
        data.imageUrl ?? '',
        data.imageAlt ?? '',
        userId || null,
      ]
    );
    return rows[0];
  }

  async getContact() {
    const { rows } = await query('SELECT * FROM contact_info WHERE id = 1');
    return rows[0] || null;
  }

  async updateContact(data, userId) {
    const { rows } = await query(
      `UPDATE contact_info
       SET phone = $1,
           email = $2,
           location = $3,
           address = $4,
           map_embed_url = $5,
           social_links = $6::jsonb,
           updated_by = $7,
           updated_at = NOW()
       WHERE id = 1
       RETURNING *`,
      [
        data.phone,
        data.email,
        data.location,
        data.address ?? '',
        data.mapEmbedUrl ?? '',
        JSON.stringify(data.socialLinks || []),
        userId || null,
      ]
    );
    return rows[0];
  }
}

export const siteContentRepository = new SiteContentRepository();
