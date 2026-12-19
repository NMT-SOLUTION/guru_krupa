import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import FormField from '../../shared/components/FormField';
import ImageUploader from '../../shared/components/ImageUploader';
import PageHeader from '../../shared/components/PageHeader';
import { hasPermission } from '../../shared/utils/formatters';
import { ABOUT_FALLBACK_IMAGE } from '../../shared/utils/mediaPresets';
import { fetchSingletonSection, saveSingletonSection } from './cmsSlice';

export default function AboutPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { about, saving } = useSelector((state) => state.cms);
  const canWrite = hasPermission(user, 'content:write');

  const [form, setForm] = useState({
    eyebrow: '',
    headingLine1: '',
    headingLine2: '',
    description: '',
    mission: '',
    vision: '',
    promise: '',
    imageUrl: '',
    imageAlt: '',
  });

  useEffect(() => {
    dispatch(fetchSingletonSection('about'));
  }, [dispatch]);

  useEffect(() => {
    if (about) {
      setForm({
        eyebrow: about.eyebrow || '',
        headingLine1: about.headingLine1 || '',
        headingLine2: about.headingLine2 || '',
        description: about.description || '',
        mission: about.mission || '',
        vision: about.vision || '',
        promise: about.promise || '',
        imageUrl: about.imageUrl || '',
        imageAlt: about.imageAlt || '',
      });
    }
  }, [about]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(saveSingletonSection({ section: 'about', payload: form }));
  }

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="CMS Module"
        title="About Us"
        description="Edit company story, mission, vision, core promise, and section imagery."
      />

      <form onSubmit={handleSubmit}>
        <Card title="About Gurukrupa Content">
          <div className="adm-form-stack">
            <div className="adm-form-row">
              <FormField
                label="Section Eyebrow"
                name="eyebrow"
                required
                disabled={!canWrite}
                value={form.eyebrow}
                onChange={handleChange}
              />
              <FormField
                label="Promise Highlight"
                name="promise"
                required
                disabled={!canWrite}
                value={form.promise}
                onChange={handleChange}
              />
            </div>

            <div className="adm-form-row">
              <FormField
                label="Heading Line 1"
                name="headingLine1"
                required
                disabled={!canWrite}
                value={form.headingLine1}
                onChange={handleChange}
              />
              <FormField
                label="Heading Line 2"
                name="headingLine2"
                required
                disabled={!canWrite}
                value={form.headingLine2}
                onChange={handleChange}
              />
            </div>

            <FormField
              label="Company Overview Description"
              name="description"
              type="textarea"
              rows={4}
              required
              disabled={!canWrite}
              value={form.description}
              onChange={handleChange}
            />

            <div className="adm-form-row">
              <FormField
                label="Mission Statement"
                name="mission"
                type="textarea"
                rows={3}
                disabled={!canWrite}
                value={form.mission}
                onChange={handleChange}
              />
              <FormField
                label="Vision Statement"
                name="vision"
                type="textarea"
                rows={3}
                disabled={!canWrite}
                value={form.vision}
                onChange={handleChange}
              />
            </div>

            <ImageUploader
              label="About Section Photo"
              value={form.imageUrl}
              previewSrc={ABOUT_FALLBACK_IMAGE}
              folder="about"
              disabled={!canWrite}
              onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
            />

            <FormField
              label="Image Alt Text (Accessibility & SEO)"
              name="imageAlt"
              disabled={!canWrite}
              value={form.imageAlt}
              onChange={handleChange}
            />

            {canWrite && (
              <div className="adm-form-actions">
                <Button type="submit" variant="gold" loading={saving}>
                  Save About Us Section
                </Button>
              </div>
            )}
          </div>
        </Card>
      </form>
    </div>
  );
}
