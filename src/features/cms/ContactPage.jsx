import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import FormField from '../../shared/components/FormField';
import PageHeader from '../../shared/components/PageHeader';
import { hasPermission } from '../../shared/utils/formatters';
import { fetchSingletonSection, saveSingletonSection } from './cmsSlice';

export default function ContactPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { contact, saving } = useSelector((state) => state.cms);
  const canWrite = hasPermission(user, 'content:write');

  const [form, setForm] = useState({
    phone: '',
    email: '',
    location: '',
    address: '',
    mapEmbedUrl: '',
    socialLinks: [
      { label: 'Facebook', href: '#', icon: 'fb' },
      { label: 'LinkedIn', href: '#', icon: 'in' },
      { label: 'YouTube', href: '#', icon: 'yt' },
    ],
  });

  useEffect(() => {
    dispatch(fetchSingletonSection('contact'));
  }, [dispatch]);

  useEffect(() => {
    if (contact) {
      setForm({
        phone: contact.phone || '',
        email: contact.email || '',
        location: contact.location || '',
        address: contact.address || '',
        mapEmbedUrl: contact.mapEmbedUrl || '',
        socialLinks: contact.socialLinks?.length
          ? contact.socialLinks
          : form.socialLinks,
      });
    }
  }, [contact]);

  function updateSocial(index, href) {
    setForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((item, idx) =>
        idx === index ? { ...item, href } : item
      ),
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(saveSingletonSection({ section: 'contact', payload: form }));
  }

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="CMS Module"
        title="Contact & Customer Care"
        description="Update the visible customer care phone number, business email, office address, and social links."
      />

      <form onSubmit={handleSubmit}>
        <Card title="Public Contact Information">
          <div className="adm-form-stack">
            <div className="adm-form-row">
              <FormField
                label="Customer Care Number"
                name="phone"
                required
                disabled={!canWrite}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                helpText="Shown in Topbar, Call Now CTA, Touch Strip & Floating Dialer"
              />
              <FormField
                label="Official Business Email"
                name="email"
                type="email"
                required
                disabled={!canWrite}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="adm-form-row">
              <FormField
                label="City / Region Label"
                name="location"
                required
                disabled={!canWrite}
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
              <FormField
                label="Google Maps Link"
                name="mapEmbedUrl"
                disabled={!canWrite}
                value={form.mapEmbedUrl}
                onChange={(e) =>
                  setForm({ ...form, mapEmbedUrl: e.target.value })
                }
              />
            </div>

            <FormField
              label="Full Registered Office Address"
              name="address"
              type="textarea"
              rows={2}
              disabled={!canWrite}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />

            <div className="adm-divider" />
            <h4 className="adm-section-subhead">Social Media Profiles</h4>
            <div className="adm-form-row-3">
              {form.socialLinks.map((soc, idx) => (
                <FormField
                  key={soc.label}
                  label={soc.label}
                  name={`social-${soc.label}`}
                  disabled={!canWrite}
                  value={soc.href || soc.url || ''}
                  onChange={(e) => updateSocial(idx, e.target.value)}
                />
              ))}
            </div>

            {canWrite && (
              <div className="adm-form-actions">
                <Button type="submit" variant="gold" loading={saving}>
                  Save Contact &amp; Support Info
                </Button>
              </div>
            )}
          </div>
        </Card>
      </form>
    </div>
  );
}
