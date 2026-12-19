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
import { hasPermission } from '../../shared/utils/formatters';
import { resolveTeamPhoto } from '../../shared/utils/mediaPresets';
import {
  createCollectionItem,
  deleteCollectionItem,
  fetchCollection,
  reorderCollection,
  updateCollectionItem,
} from './cmsSlice';

const INITIAL_FORM = {
  name: '',
  role: '',
  qualification: '',
  bio: '',
  photoUrl: '',
  isActive: true,
};

export default function TeamPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { team, loading, saving } = useSelector((state) => state.cms);
  const canWrite = hasPermission(user, 'content:write');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    dispatch(fetchCollection('team'));
  }, [dispatch]);

  function openCreate() {
    setEditing(null);
    setForm(INITIAL_FORM);
    setModalOpen(true);
  }

  function openEdit(member) {
    setEditing(member);
    setForm({
      name: member.name || '',
      role: member.role || '',
      qualification: member.qualification || '',
      bio: member.bio || '',
      photoUrl: member.photoUrl || '',
      isActive: Boolean(member.isActive),
    });
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const action = editing
      ? updateCollectionItem({ resource: 'team', id: editing.id, payload: form })
      : createCollectionItem({ resource: 'team', payload: form });
    const res = await dispatch(action);
    if (!res.error) setModalOpen(false);
  }

  function moveMember(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= team.length) return;
    const next = [...team];
    [next[index], next[target]] = [next[target], next[index]];
    dispatch(reorderCollection({ resource: 'team', ids: next.map((m) => m.id) }));
  }

  const columns = [
    {
      key: 'photo',
      label: 'Portrait',
      width: '72px',
      render: (row, idx) => (
        <img
          src={resolveTeamPhoto(row, idx)}
          alt={row.name}
          className="adm-thumb adm-thumb--portrait"
        />
      ),
    },
    {
      key: 'name',
      label: 'Team Member',
      render: (row) => (
        <div>
          <strong>{row.name}</strong>
          <div className="adm-muted-sm">{row.qualification || row.bio?.slice(0, 60)}</div>
        </div>
      ),
    },
    { key: 'role', label: 'Role / Designation' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <StatusBadge
          value={row.isActive ? 'active' : 'inactive'}
          label={row.isActive ? 'Active' : 'Hidden'}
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
              onClick={() => moveMember(idx, -1)}
              title="Move up"
            >
              &uarr;
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={idx === team.length - 1}
              onClick={() => moveMember(idx, 1)}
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
                window.confirm(`Remove ${row.name} from leadership team?`) &&
                dispatch(deleteCollectionItem({ resource: 'team', id: row.id }))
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
        title="Our Leadership Team"
        description="Add, update, or hide leadership portraits, designations, and bios."
        actions={
          canWrite && (
            <Button variant="gold" size="sm" onClick={openCreate}>
              <Icon name="plus" className="adm-ico" /> Add Team Member
            </Button>
          )
        }
      />

      <Card noPadding>
        <DataTable columns={columns} rows={team} loading={loading} />
      </Card>

      <Modal
        isOpen={modalOpen}
        title={editing ? 'Edit Team Member' : 'Add Team Member'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="adm-form-stack">
          <div className="adm-form-row">
            <FormField
              label="Full Name"
              name="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <FormField
              label="Role / Title"
              name="role"
              required
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </div>
          <FormField
            label="Qualification"
            name="qualification"
            value={form.qualification}
            onChange={(e) =>
              setForm({ ...form, qualification: e.target.value })
            }
          />
          <FormField
            label="Short Bio"
            name="bio"
            type="textarea"
            rows={3}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
          <ImageUploader
            label="Portrait Photo"
            value={form.photoUrl}
            previewSrc={editing ? resolveTeamPhoto(editing) : ''}
            folder="team"
            onChange={(url) => setForm({ ...form, photoUrl: url })}
          />
          <FormField
            label="Show on Website"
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
              {editing ? 'Save Profile' : 'Add Member'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
