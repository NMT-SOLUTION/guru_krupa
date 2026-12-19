import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import FormField from '../../shared/components/FormField';
import ImageUploader from '../../shared/components/ImageUploader';
import PageHeader from '../../shared/components/PageHeader';
import { hasPermission } from '../../shared/utils/formatters';
import { HERO_FALLBACK_IMAGE } from '../../shared/utils/mediaPresets';
import { fetchSingletonSection, saveSingletonSection } from './cmsSlice';

const EMPTY_FORM = {
  brandName: '',
  brandSub: '',
  fullName: '',
  tagline: '',
  motto: '',
  logoUrl: '',
  heroEyebrow: '',
  heroTitleLine1: '',
  heroTitleLine2: '',
  heroSubtitle: '',
  heroImageUrl: '',
};

export default function BrandingPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { branding, saving } = useSelector((state) => state.cms);
  const [form, setForm] = useState(EMPTY_FORM);

  const canWrite = hasPermission(user, 'content:write');

  useEffect(() => {
    dispatch(fetchSingletonSection('branding'));
  }, [dispatch]);

  useEffect(() => {
    if (branding) {
      setForm({
        brandName: branding.brandName || '',
        brandSub: branding.brandSub || '',
        fullName: branding.fullName || '',
        tagline: branding.tagline || '',
        motto: branding.motto || '',
        logoUrl: branding.logoUrl || '',
        heroEyebrow: branding.heroEyebrow || '',
        heroTitleLine1: branding.heroTitleLine1 || '',
        heroTitleLine2: branding.heroTitleLine2 || '',
        heroSubtitle: branding.heroSubtitle || '',
        heroImageUrl: branding.heroImageUrl || '',
      });
    }
  }, [branding]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(saveSingletonSection({ section: 'branding', payload: form }));
  }

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="CMS Module"
        title="Company & Branding"
        description="Update company name, tagline, logo, and the main Home hero banner."
      />

      <form onSubmit={handleSubmit} className="adm-form-stack">
        <div className="adm-grid-2">
          <Card title="Brand Identity" subtitle="Displayed in Header, Footer & Metadata">
            <div className="adm-form-stack">
              <div className="adm-form-row">
                <FormField
                  label="Brand Main Name"
                  name="brandName"
                  required
                  disabled={!canWrite}
                  value={form.brandName}
                  onChange={handleChange}
                />
                <FormField
                  label="Brand Sub-title"
                  name="brandSub"
                  required
                  disabled={!canWrite}
                  value={form.brandSub}
                  onChange={handleChange}
                />
              </div>
              <FormField
                label="Legal / Full Company Name"
                name="fullName"
                required
                disabled={!canWrite}
                value={form.fullName}
                onChange={handleChange}
              />
              <FormField
                label="Header Tagline"
                name="tagline"
                required
                disabled={!canWrite}
                value={form.tagline}
                onChange={handleChange}
              />
              <FormField
                label="Footer Motto"
                name="motto"
                required
                disabled={!canWrite}
                value={form.motto}
                onChange={handleChange}
              />
              <ImageUploader
                label="Header Logo (Seeded Official Horizontal Lockup PNG)"
                value={form.logoUrl}
                previewSrc="/brand-logo.png"
                folder="branding"
                disabled={!canWrite}
                onChange={(url) => setForm((prev) => ({ ...prev, logoUrl: url }))}
              />
            </div>
          </Card>

          <Card title="Home Hero Section" subtitle="Main above-the-fold banner & headlines">
            <div className="adm-form-stack">
              <FormField
                label="Hero Eyebrow"
                name="heroEyebrow"
                required
                disabled={!canWrite}
                value={form.heroEyebrow}
                onChange={handleChange}
              />
              <FormField
                label="Headline Line 1"
                name="heroTitleLine1"
                required
                disabled={!canWrite}
                value={form.heroTitleLine1}
                onChange={handleChange}
              />
              <FormField
                label="Headline Line 2 (Gold Highlight)"
                name="heroTitleLine2"
                required
                disabled={!canWrite}
                value={form.heroTitleLine2}
                onChange={handleChange}
              />
              <FormField
                label="Hero Subtitle"
                name="heroSubtitle"
                type="textarea"
                rows={2}
                required
                disabled={!canWrite}
                value={form.heroSubtitle}
                onChange={handleChange}
              />
              <ImageUploader
                label="Hero Banner Visual"
                value={form.heroImageUrl}
                previewSrc={HERO_FALLBACK_IMAGE}
                folder="branding"
                disabled={!canWrite}
                onChange={(url) =>
                  setForm((prev) => ({ ...prev, heroImageUrl: url }))
                }
              />
            </div>
          </Card>
        </div>

        {canWrite && (
          <div className="adm-form-actions">
            <Button type="submit" variant="gold" loading={saving}>
              Save Branding &amp; Hero Changes
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
