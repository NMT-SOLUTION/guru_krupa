import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ClientLogo, Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import DataTable from '../../shared/components/DataTable';
import FormField from '../../shared/components/FormField';
import ImageUploader from '../../shared/components/ImageUploader';
import Modal from '../../shared/components/Modal';
import PageHeader from '../../shared/components/PageHeader';
import StatusBadge from '../../shared/components/StatusBadge';
import {
  CLIENT_PRESET_OPTIONS,
  hasPermission,
} from '../../shared/utils/formatters';
import {
  createCollectionItem,
  deleteCollectionItem,
  fetchCollection,
  reorderCollection,
  updateCollectionItem,
} from './cmsSlice';

const INITIAL_FORM = {
  name: '',
  presetKey: '',
  logoUrl: '',
  websiteUrl: '',
  isActive: true,
};

export default function ClientsPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { clients, loading, saving } = useSelector((state) => state.cms);
  const canWrite = hasPermission(user, 'content:write');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    dispatch(fetchCollection('clients'));
  }, [dispatch]);

  function openCreate() {
    setEditing(null);
    setForm(INITIAL_FORM);
    setModalOpen(true);
  }

  function openEdit(client) {
    setEditing(client);
    setForm({
      name: client.name || '',
      presetKey: client.presetKey || '',
      logoUrl: client.logoUrl || '',
      websiteUrl: client.websiteUrl || '',
      isActive: Boolean(client.isActive),
    });
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const action = editing
      ? updateCollectionItem({ resource: 'clients', id: editing.id, payload: form })
      : createCollectionItem({ resource: 'clients', payload: form });
    const res = await dispatch(action);
    if (!res.error) setModalOpen(false);
  }

  function moveClient(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= clients.length) return;
    const next = [...clients];
    [next[index], next[target]] = [next[target], next[index]];
    dispatch(reorderCollection({ resource: 'clients', ids: next.map((c) => c.id) }));
  }

  const columns = [
    {
      key: 'logo',
      label: 'Logo Preview',
      width: '150px',
      render: (row) => (
        <div className="adm-client-logo-box">
          <ClientLogo id={row.presetKey} name={row.name} logoUrl={row.logoUrl} />
        </div>
      ),
    },
    { key: 'name', label: 'Client Organization' },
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
              onClick={() => moveClient(idx, -1)}
              title="Move up"
            >
              &uarr;
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={idx === clients.length - 1}
              onClick={() => moveClient(idx, 1)}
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
                window.confirm(`Delete client "${row.name}"?`) &&
                dispatch(deleteCollectionItem({ resource: 'clients', id: row.id }))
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
        title="Valued Clients"
        description="Manage client logos displayed in the Valued Clients showcase strip."
        actions={
          canWrite && (
            <Button variant="gold" size="sm" onClick={openCreate}>
              <Icon name="plus" className="adm-ico" /> Add Client
            </Button>
          )
        }
      />

      <Card noPadding>
        <DataTable columns={columns} rows={clients} loading={loading} />
      </Card>

      <Modal
        isOpen={modalOpen}
        title={editing ? 'Edit Valued Client' : 'Add Valued Client'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="adm-form-stack">
          <FormField
            label="Company Name"
            name="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <FormField
            label="Built-in Vector Preset (Optional)"
            name="presetKey"
            type="select"
            options={CLIENT_PRESET_OPTIONS}
            value={form.presetKey}
            onChange={(e) => setForm({ ...form, presetKey: e.target.value })}
          />
          <ImageUploader
            label="Or Upload Custom Client Logo"
            value={form.logoUrl}
            folder="clients"
            onChange={(url) => setForm({ ...form, logoUrl: url })}
          />
          <FormField
            label="Website URL (Optional)"
            name="websiteUrl"
            placeholder="https://example.com"
            value={form.websiteUrl}
            onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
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
              {editing ? 'Save Client' : 'Add Client'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
