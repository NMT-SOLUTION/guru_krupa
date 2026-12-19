import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import DataTable from '../../shared/components/DataTable';
import FormField from '../../shared/components/FormField';
import Modal from '../../shared/components/Modal';
import PageHeader from '../../shared/components/PageHeader';
import StatusBadge from '../../shared/components/StatusBadge';
import {
  ENQUIRY_STATUS_LABELS,
  formatDateTime,
  hasPermission,
} from '../../shared/utils/formatters';
import {
  deleteEnquiry,
  fetchEnquiries,
  updateEnquiry,
} from './enquiriesSlice';

const STATUS_TABS = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'replied', label: 'Replied' },
  { id: 'archived', label: 'Archived' },
];

export default function EnquiriesPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, meta, loading, saving } = useSelector(
    (state) => state.enquiries
  );

  const canWrite = hasPermission(user, 'enquiries:write');
  const canDelete = hasPermission(user, 'enquiries:delete');

  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [noteForm, setNoteForm] = useState({ status: 'new', internalNotes: '' });

  useEffect(() => {
    dispatch(fetchEnquiries({ status, search, page }));
  }, [dispatch, status, search, page]);

  function openDetail(item) {
    setSelected(item);
    setNoteForm({
      status: item.status || 'new',
      internalNotes: item.internalNotes || '',
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();
    if (!selected) return;
    const res = await dispatch(
      updateEnquiry({ id: selected.id, payload: noteForm })
    );
    if (!res.error) setSelected(null);
  }

  const columns = [
    {
      key: 'fullName',
      label: 'Contact',
      render: (row) => (
        <div>
          <strong>{row.fullName}</strong>
          <div className="adm-muted-sm">
            {row.phone} {row.email ? `• ${row.email}` : ''}
          </div>
        </div>
      ),
    },
    { key: 'serviceName', label: 'Service Line' },
    {
      key: 'message',
      label: 'Requirement',
      render: (row) => (
        <span className="adm-clamp-2">{row.message || '—'}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <StatusBadge
          value={row.status}
          label={ENQUIRY_STATUS_LABELS[row.status] || row.status}
        />
      ),
    },
    {
      key: 'createdAt',
      label: 'Submitted',
      render: (row) => formatDateTime(row.createdAt),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="adm-row-actions">
          <Button variant="secondary" size="sm" onClick={() => openDetail(row)}>
            Manage
          </Button>
          {canDelete && (
            <Button
              variant="danger"
              size="sm"
              onClick={() =>
                window.confirm(`Permanently delete enquiry from ${row.fullName}?`) &&
                dispatch(deleteEnquiry(row.id))
              }
            >
              <Icon name="trash" className="adm-ico" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="Lead Management"
        title="Customer Enquiries"
        description="All phone numbers, emails, and messages are stored with AES-256-GCM encryption at rest."
      />

      {user?.role === 'viewer' && (
        <div className="adm-alert adm-alert--info">
          Viewer RBAC Policy active: customer phone numbers and email addresses
          are automatically masked for data privacy.
        </div>
      )}

      <Card>
        <div className="adm-toolbar">
          <div className="adm-filter-pills">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`adm-pill ${status === tab.id ? 'is-active' : ''}`}
                onClick={() => {
                  setStatus(tab.id);
                  setPage(1);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="adm-input adm-search-input"
            placeholder="Search by customer or service..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <DataTable
          columns={columns}
          rows={items}
          loading={loading}
          emptyMessage="No enquiries match this filter."
        />

        {meta.totalPages > 1 && (
          <div className="adm-pagination">
            <Button
              variant="ghost"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              &larr; Prev
            </Button>
            <span className="adm-muted-sm">
              Page {meta.page} of {meta.totalPages} ({meta.total} total)
            </span>
            <Button
              variant="ghost"
              size="sm"
              disabled={page >= meta.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next &rarr;
            </Button>
          </div>
        )}
      </Card>

      <Modal
        isOpen={Boolean(selected)}
        title={selected ? `Enquiry — ${selected.fullName}` : 'Enquiry'}
        subtitle={selected ? `Service: ${selected.serviceName}` : ''}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <form onSubmit={handleUpdate} className="adm-form-stack">
            <dl className="adm-detail-grid">
              <div>
                <dt>Phone</dt>
                <dd>{selected.phone || '—'}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{selected.email || '—'}</dd>
              </div>
              <div>
                <dt>Consent Recorded</dt>
                <dd>{selected.consentGiven ? 'Yes (Explicit)' : 'No'}</dd>
              </div>
              <div>
                <dt>Retention Until</dt>
                <dd>{formatDateTime(selected.retentionUntil)}</dd>
              </div>
            </dl>

            <div className="adm-message-box">
              <strong>Customer Message:</strong>
              <p>{selected.message || 'No additional message provided.'}</p>
            </div>

            <FormField
              label="Workflow Status"
              name="status"
              type="select"
              disabled={!canWrite}
              value={noteForm.status}
              onChange={(e) =>
                setNoteForm({ ...noteForm, status: e.target.value })
              }
              options={[
                { value: 'new', label: 'New' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'replied', label: 'Replied' },
                { value: 'archived', label: 'Archived' },
              ]}
            />

            <FormField
              label="Internal Team Notes"
              name="internalNotes"
              type="textarea"
              rows={3}
              disabled={!canWrite}
              placeholder="Record quote reference, callback details, or assigned manager..."
              value={noteForm.internalNotes}
              onChange={(e) =>
                setNoteForm({ ...noteForm, internalNotes: e.target.value })
              }
            />

            <div className="adm-form-actions">
              <Button variant="ghost" onClick={() => setSelected(null)}>
                Close
              </Button>
              {canWrite && (
                <Button type="submit" variant="gold" loading={saving}>
                  Save Enquiry Update
                </Button>
              )}
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
