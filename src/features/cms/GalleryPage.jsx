import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import FormField from '../../shared/components/FormField';
import ImageUploader from '../../shared/components/ImageUploader';
import Modal from '../../shared/components/Modal';
import PageHeader from '../../shared/components/PageHeader';
import StatusBadge from '../../shared/components/StatusBadge';
import { hasPermission } from '../../shared/utils/formatters';
import { resolveGalleryImage } from '../../shared/utils/mediaPresets';
import {
  createCollectionItem,
  deleteCollectionItem,
  fetchCollection,
  reorderCollection,
  updateCollectionItem,
} from './cmsSlice';

const MAX_PHOTOS = 100;
const INITIAL_FORM = {
  title: '',
  altText: '',
  category: 'Operations',
  imageUrl: '',
  isActive: true,
};

export default function GalleryPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { gallery, saving } = useSelector((state) => state.cms);
  const canWrite = hasPermission(user, 'content:write');

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    dispatch(fetchCollection('gallery'));
  }, [dispatch]);

  const categories = [
    'All',
    ...Array.from(new Set(gallery.map((g) => g.category).filter(Boolean))),
  ];

  const visiblePhotos =
    categoryFilter === 'All'
      ? gallery
      : gallery.filter((g) => g.category === categoryFilter);

  const pctUsed = Math.min(100, Math.round((gallery.length / MAX_PHOTOS) * 100));

  function openCreate() {
    setEditing(null);
    setForm(INITIAL_FORM);
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditing(item);
    setForm({
      title: item.title || '',
      altText: item.altText || '',
      category: item.category || 'Operations',
      imageUrl: item.imageUrl || '',
      isActive: Boolean(item.isActive),
    });
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const action = editing
      ? updateCollectionItem({ resource: 'gallery', id: editing.id, payload: form })
      : createCollectionItem({ resource: 'gallery', payload: form });
    const res = await dispatch(action);
    if (!res.error) setModalOpen(false);
  }

  function movePhoto(itemId, delta) {
    const idx = gallery.findIndex((g) => g.id === itemId);
    const target = idx + delta;
    if (idx === -1 || target < 0 || target >= gallery.length) return;
    const next = [...gallery];
    [next[idx], next[target]] = [next[target], next[idx]];
    dispatch(
      reorderCollection({
        resource: 'gallery',
        ids: next.map((g) => g.id),
      })
    );
  }

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="CMS Module"
        title="Photo Gallery"
        description="Upload and organize up to 100 high-resolution operations photos with automatic magic-byte validation."
        actions={
          canWrite && (
            <Button
              variant="gold"
              size="sm"
              disabled={gallery.length >= MAX_PHOTOS}
              onClick={openCreate}
            >
              <Icon name="plus" className="adm-ico" /> Add Photo
            </Button>
          )
        }
      />

      <Card>
        <div className="adm-quota-bar">
          <div>
            <strong>
              Gallery Capacity: {gallery.length} / {MAX_PHOTOS} photos
            </strong>
            <span className="adm-muted-sm">
              {' '}
              ({MAX_PHOTOS - gallery.length} slots remaining)
            </span>
          </div>
          <div className="adm-progress">
            <div className="adm-progress__fill" style={{ width: `${pctUsed}%` }} />
          </div>
        </div>

        <div className="adm-filter-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`adm-pill ${categoryFilter === cat ? 'is-active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="adm-gallery-grid">
          {visiblePhotos.map((item, idx) => (
            <div key={item.id} className="adm-gallery-card">
              <div className="adm-gallery-card__img">
                <img src={resolveGalleryImage(item, idx)} alt={item.altText} />
                <div className="adm-gallery-card__badge">
                  <StatusBadge
                    value={item.isActive ? 'active' : 'inactive'}
                    label={item.category}
                  />
                </div>
              </div>
              <div className="adm-gallery-card__body">
                <strong>{item.title}</strong>
                {canWrite && (
                  <div className="adm-row-actions">
                    {categoryFilter === 'All' && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={idx === 0}
                          onClick={() => movePhoto(item.id, -1)}
                          title="Move left"
                        >
                          &larr;
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={idx === gallery.length - 1}
                          onClick={() => movePhoto(item.id, 1)}
                          title="Move right"
                        >
                          &rarr;
                        </Button>
                      </>
                    )}
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => openEdit(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() =>
                        window.confirm(`Delete "${item.title}" from gallery?`) &&
                        dispatch(
                          deleteCollectionItem({
                            resource: 'gallery',
                            id: item.id,
                          })
                        )
                      }
                    >
                      <Icon name="trash" className="adm-ico" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal
        isOpen={modalOpen}
        title={editing ? 'Edit Gallery Photo' : 'Add Gallery Photo'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="adm-form-stack">
          <div className="adm-form-row">
            <FormField
              label="Photo Title"
              name="title"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <FormField
              label="Category"
              name="category"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <FormField
            label="Alt Description"
            name="altText"
            value={form.altText}
            onChange={(e) => setForm({ ...form, altText: e.target.value })}
          />
          <ImageUploader
            label="Gallery Image"
            value={form.imageUrl}
            previewSrc={editing ? resolveGalleryImage(editing) : ''}
            folder="gallery"
            onChange={(url) => setForm({ ...form, imageUrl: url })}
          />
          <FormField
            label="Visible in Public Gallery"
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
              {editing ? 'Update Photo' : 'Add to Gallery'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
