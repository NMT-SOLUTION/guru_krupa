import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import DataTable from '../../shared/components/DataTable';
import FormField from '../../shared/components/FormField';
import ImageUploader from '../../shared/components/ImageUploader';
import Modal from '../../shared/components/Modal';
import PageHeader from '../../shared/components/PageHeader';
import StatusBadge from '../../shared/components/StatusBadge';
import {
  hasPermission,
  SERVICE_ICON_OPTIONS,
} from '../../shared/utils/formatters';
import { resolveServiceImage } from '../../shared/utils/mediaPresets';
import {
  createCollectionItem,
  deleteCollectionItem,
  fetchCollection,
  reorderCollection,
  updateCollectionItem,
} from './cmsSlice';

const INITIAL_FORM = {
  title: '',
  slug: '',
  description: '',
  icon: 'truck',
  imageUrl: '',
  imageAlt: '',
  imagePosition: 'center center',
  isActive: true,
};

export default function ServicesPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { services, loading, saving } = useSelector((state) => state.cms);
  const canWrite = hasPermission(user, 'content:write');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    dispatch(fetchCollection('services'));
  }, [dispatch]);

  function openCreate() {
    setEditing(null);
    setForm(INITIAL_FORM);
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditing(item);
    setForm({
      title: item.title || '',
      slug: item.slug || '',
      description: item.description || '',
      icon: item.icon || 'truck',
      imageUrl: item.imageUrl || '',
      imageAlt: item.imageAlt || '',
      imagePosition: item.imagePosition || 'center center',
      isActive: Boolean(item.isActive),
    });
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const action = editing
      ? updateCollectionItem({ resource: 'services', id: editing.id, payload: form })
      : createCollectionItem({ resource: 'services', payload: form });
    const res = await dispatch(action);
    if (!res.error) setModalOpen(false);
  }

  function moveService(index, delta) {
    const next = [...services];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    dispatch(
      reorderCollection({
        resource: 'services',
        ids: next.map((s) => s.id),
      })
    );
  }

  const columns = [
    {
      key: 'image',
      label: 'Photo',
      width: '84px',
      render: (row, idx) => (
        <img
          src={resolveServiceImage(row, idx)}
          alt={row.title}
          className="adm-thumb"
        />
      ),
    },
    {
      key: 'title',
      label: 'Service Line',
      render: (row) => (
        <div>
          <strong>{row.title}</strong>
          <div className="adm-muted-sm">{row.description?.slice(0, 90)}</div>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Visibility',
      render: (row) => (
        <StatusBadge
          value={row.isActive ? 'active' : 'inactive'}
          label={row.isActive ? 'Live' : 'Hidden'}
        />
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row, idx) =>
        canWrite ? (
          <div className="adm-row-actions">
            <Button
              variant="ghost"
              size="sm"
              disabled={idx === 0}
              onClick={() => moveService(idx, -1)}
              title="Move up"
            >
              &uarr;
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={idx === services.length - 1}
              onClick={() => moveService(idx, 1)}
              title="Move down"
            >
              &darr;
            </Button>
            <Button variant="secondary" size="sm" onClick={() => openEdit(row)}>
              <Icon name="edit" className="adm-ico" /> Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() =>
                window.confirm(`Delete service "${row.title}"?`) &&
                dispatch(deleteCollectionItem({ resource: 'services', id: row.id }))
              }
            >
              <Icon name="trash" className="adm-ico" />
            </Button>
          </div>
        ) : (
          <span className="adm-muted-sm">Read-only</span>
        ),
    },
  ];

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="CMS Module"
        title="Services Catalog"
        description="Manage Gurukrupa's 7+ business lines, icons, card photos, and display order."
        actions={
          canWrite && (
            <Button variant="gold" size="sm" onClick={openCreate}>
              <Icon name="plus" className="adm-ico" /> Add New Service
            </Button>
          )
        }
      />

      <Card noPadding>
        <DataTable
          columns={columns}
          rows={services}
          loading={loading}
          emptyMessage="No services configured."
        />
      </Card>

      <Modal
        isOpen={modalOpen}
        title={editing ? 'Edit Service' : 'Add New Service'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="adm-form-stack">
          <FormField
            label="Service Title"
            name="title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <div className="adm-form-row">
            <FormField
              label="Icon"
              name="icon"
              type="select"
              options={SERVICE_ICON_OPTIONS}
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
            />
            <FormField
              label="Image Focal Point"
              name="imagePosition"
              placeholder="center center"
              value={form.imagePosition}
              onChange={(e) =>
                setForm({ ...form, imagePosition: e.target.value })
              }
            />
          </div>
          <FormField
            label="Description"
            name="description"
            type="textarea"
            rows={3}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <ImageUploader
            label="Service Card Photo"
            value={form.imageUrl}
            previewSrc={editing ? resolveServiceImage(editing) : ''}
            folder="services"
            onChange={(url) => setForm({ ...form, imageUrl: url })}
          />
          <FormField
            label="Visible on Public Website"
            name="isActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
          />
          <div className="adm-form-actions">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" loading={saving}>
              {editing ? 'Save Changes' : 'Create Service'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
