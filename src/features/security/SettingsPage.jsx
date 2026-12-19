import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import DataTable from '../../shared/components/DataTable';
import FormField from '../../shared/components/FormField';
import Modal from '../../shared/components/Modal';
import PageHeader from '../../shared/components/PageHeader';
import StatusBadge from '../../shared/components/StatusBadge';
import {
  formatBytes,
  formatDateTime,
  hasPermission,
  ROLE_LABELS,
} from '../../shared/utils/formatters';
import { changePassword } from '../auth/authSlice';
import { addToast } from '../ui/uiSlice';
import {
  createBackup,
  createUser,
  deleteUser,
  fetchAuditLogs,
  fetchBackups,
  fetchUsers,
  restoreBackup,
  runPrivacyAnonymize,
  runPrivacyExport,
  runRetentionPurge,
  updateUser,
} from './securitySlice';

const SECURITY_CONTROLS = [
  '1. Authentication (scrypt + JWT + Rotating HttpOnly Cookies + Reuse Detection + Lockout)',
  '2. Middleware Protection (Helmet CSP, HSTS, CORS Allowlist, Payload Caps)',
  '3. Role-Based Access Control (4 Roles / 16 Granular Permissions + Privilege Guards)',
  '4. Sensitive Data Handling (AES-256-GCM PII Encryption + Secret Redaction)',
  '5. Error Handling (Typed AppErrors + Opaque 500 Responses + Correlation IDs)',
  '6. Input Validation (Strict Zod v4 Schemas + XSS/Prototype Sanitization + Magic-Byte Uploads)',
  '7. Database Security (100% Parameterized PostgreSQL Queries + Allowlisted Repositories)',
  '8. Hosting Security (Unprivileged Docker/Nginx Containers + Vercel Security Headers)',
  '9. Secure Communications (HTTPS Proxy Enforcement + HSTS + TLS Pool)',
  '10. Logging & Monitoring (Structured Redacted JSON Logs + Audit Trail)',
  '11. Security Testing & Audits (10-Suite Automated Security Tests + GitHub Actions CI)',
  '12. Backup & Disaster Recovery (SHA-256 Checksummed Snapshots + Transactional Restore)',
  '13. Dependency Management (Lockfiles + Zero High/Critical npm audit Gate)',
  '14. Rate Limiting & Anti-Abuse (Sliding-Window Buckets + Bot Honeypot)',
  '15. Data Privacy Compliance (Consent Tracking + GDPR Export + Erasure + Retention Purge)',
  '16. Incident Response & Security Awareness (Playbook & Runbook in docs/SECURITY_AND_OPERATIONS.md)',
  '17. IaC Security (Isolated Internal DB Network, cap_drop ALL, no-new-privileges, Read-Only FS)',
];

export default function SettingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const {
    users,
    auditLogs,
    backups,
    privacyExportResult,
    loading,
    busy,
  } = useSelector((state) => state.security);

  const canUsers = hasPermission(user, 'users:read');
  const canManageUsers = hasPermission(user, 'users:manage');
  const canAudit = hasPermission(user, 'audit:read');
  const canBackups = hasPermission(user, 'backup:read');
  const canManageBackups = hasPermission(user, 'backup:manage');
  const canRestoreBackups = hasPermission(user, 'backup:restore');
  const canPrivacy = hasPermission(user, 'privacy:manage');

  const tabs = [
    ...(canUsers ? [{ id: 'users', label: 'Users & RBAC' }] : []),
    ...(canAudit ? [{ id: 'audit', label: 'Audit Logs' }] : []),
    ...(canBackups ? [{ id: 'backups', label: 'Backups & DR' }] : []),
    ...(canPrivacy ? [{ id: 'privacy', label: 'Data Privacy (GDPR)' }] : []),
    { id: 'account', label: 'Password & Posture' },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0]?.id || 'account');

  // Users modal state
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [newUserForm, setNewUserForm] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'editor',
  });

  // Audit filter
  const [severity, setSeverity] = useState('all');

  // Privacy form
  const [privacyForm, setPrivacyForm] = useState({ email: '', phone: '' });

  // Change password form
  const [pwForm, setPwForm] = useState({
    currentPassword: '',
    newPassword: '',
  });

  useEffect(() => {
    if (activeTab === 'users' && canUsers) dispatch(fetchUsers());
    if (activeTab === 'audit' && canAudit) {
      dispatch(fetchAuditLogs({ severity }));
    }
    if (activeTab === 'backups' && canBackups) dispatch(fetchBackups());
  }, [activeTab, severity, canUsers, canAudit, canBackups, dispatch]);

  async function handleCreateUser(e) {
    e.preventDefault();
    const res = await dispatch(createUser(newUserForm));
    if (!res.error) {
      setUserModalOpen(false);
      setNewUserForm({ fullName: '', email: '', password: '', role: 'editor' });
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    const res = await dispatch(changePassword(pwForm));
    if (changePassword.fulfilled.match(res)) {
      dispatch(
        addToast({
          type: 'success',
          message: 'Password rotated! Please sign in with your new password.',
        })
      );
      navigate('/admin/login', { replace: true });
    } else {
      dispatch(
        addToast({
          type: 'error',
          message: res.payload || 'Password change failed.',
        })
      );
    }
  }

  function downloadPrivacyJson() {
    if (!privacyExportResult) return;
    const blob = new Blob([JSON.stringify(privacyExportResult, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gurukrupa-subject-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const userColumns = [
    {
      key: 'fullName',
      label: 'User',
      render: (row) => (
        <div>
          <strong>{row.fullName}</strong>
          <div className="adm-muted-sm">{row.email}</div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'RBAC Role',
      render: (row) => (
        <StatusBadge
          value={row.role}
          label={ROLE_LABELS[row.role] || row.role}
        />
      ),
    },
    {
      key: 'status',
      label: 'Account State',
      render: (row) => {
        const isLocked =
          row.lockedUntil && new Date(row.lockedUntil) > new Date();
        if (isLocked) return <StatusBadge value="critical" label="Locked" />;
        return (
          <StatusBadge
            value={row.isActive ? 'active' : 'inactive'}
            label={row.isActive ? 'Active' : 'Disabled'}
          />
        );
      },
    },
    {
      key: 'lastLoginAt',
      label: 'Last Sign In',
      render: (row) => formatDateTime(row.lastLoginAt),
    },
    {
      key: 'actions',
      label: 'Manage',
      render: (row) => {
        if (!canManageUsers || row.id === user?.id) {
          return <span className="adm-muted-sm">Current / Read-only</span>;
        }
        const isLocked =
          row.lockedUntil && new Date(row.lockedUntil) > new Date();
        return (
          <div className="adm-row-actions">
            {isLocked && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  dispatch(updateUser({ id: row.id, payload: { unlock: true } }))
                }
              >
                Unlock
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                dispatch(
                  updateUser({
                    id: row.id,
                    payload: { isActive: !row.isActive },
                  })
                )
              }
            >
              {row.isActive ? 'Disable' : 'Activate'}
            </Button>
            {row.role !== 'super_admin' && (
              <Button
                variant="danger"
                size="sm"
                onClick={() =>
                  window.confirm(`Delete admin user ${row.email}?`) &&
                  dispatch(deleteUser(row.id))
                }
              >
                <Icon name="trash" className="adm-ico" />
              </Button>
            )}
          </div>
        );
      },
    },
  ];

  const auditColumns = [
    {
      key: 'createdAt',
      label: 'Time',
      render: (row) => formatDateTime(row.createdAt),
    },
    {
      key: 'severity',
      label: 'Severity',
      render: (row) => <StatusBadge value={row.severity} />,
    },
    { key: 'action', label: 'Event Action' },
    {
      key: 'actorEmail',
      label: 'Actor',
      render: (row) => (
        <div>
          <strong>{row.actorEmail}</strong>
          <div className="adm-muted-sm">{row.actorRole}</div>
        </div>
      ),
    },
    { key: 'ipAddress', label: 'Source IP' },
  ];

  const backupColumns = [
    { key: 'fileName', label: 'Snapshot Archive' },
    {
      key: 'checksumSha256',
      label: 'SHA-256 Integrity Checksum',
      render: (row) => (
        <code className="adm-code">{row.checksumSha256?.slice(0, 20)}...</code>
      ),
    },
    {
      key: 'sizeBytes',
      label: 'Size',
      render: (row) => formatBytes(row.sizeBytes),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge value={row.status} />,
    },
    {
      key: 'createdAt',
      label: 'Created',
      render: (row) => formatDateTime(row.createdAt),
    },
    {
      key: 'actions',
      label: 'Disaster Recovery',
      render: (row) =>
        canRestoreBackups ? (
          <Button
            variant="danger"
            size="sm"
            loading={busy}
            onClick={() =>
              window.confirm(
                `Verify SHA-256 checksum and restore database from ${row.fileName}?`
              ) && dispatch(restoreBackup(row.id))
            }
          >
            Restore Snapshot
          </Button>
        ) : (
          <span className="adm-muted-sm">Super Admin only</span>
        ),
    },
  ];

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="Governance & Compliance"
        title="Settings & Security Center"
        description="Manage RBAC roles, review live audit telemetry, execute verified backups, and fulfill GDPR/DPDP privacy requests."
      />

      <div className="adm-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`adm-tab ${activeTab === tab.id ? 'is-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'users' && canUsers && (
        <Card
          title="Role-Based Access Control (RBAC)"
          subtitle="4-Role / 16-Permission Matrix — Least Privilege Enforced"
          actions={
            canManageUsers && (
              <Button
                variant="gold"
                size="sm"
                onClick={() => setUserModalOpen(true)}
              >
                <Icon name="plus" className="adm-ico" /> Add Admin User
              </Button>
            )
          }
          noPadding
        >
          <DataTable columns={userColumns} rows={users} />
        </Card>
      )}

      {activeTab === 'audit' && canAudit && (
        <Card
          title="Immutable Security Audit Trail"
          subtitle="Captures authentication, RBAC denials, CMS mutations, privacy exports, and DR restores"
          actions={
            <div className="adm-filter-pills">
              {['all', 'info', 'warning', 'critical'].map((sev) => (
                <button
                  key={sev}
                  type="button"
                  className={`adm-pill ${severity === sev ? 'is-active' : ''}`}
                  onClick={() => setSeverity(sev)}
                >
                  {sev.toUpperCase()}
                </button>
              ))}
            </div>
          }
          noPadding
        >
          <DataTable
            columns={auditColumns}
            rows={auditLogs}
            loading={loading}
            emptyMessage="No security events logged for this severity."
          />
        </Card>
      )}

      {activeTab === 'backups' && canBackups && (
        <Card
          title="Point-in-Time Database Backups & DR"
          subtitle="SHA-256 tamper-verified archives stored outside web root"
          actions={
            canManageBackups && (
              <Button
                variant="gold"
                size="sm"
                loading={busy}
                onClick={() => dispatch(createBackup())}
              >
                Create Verified Backup Now
              </Button>
            )
          }
          noPadding
        >
          <DataTable
            columns={backupColumns}
            rows={backups}
            emptyMessage="No snapshots created yet. Click 'Create Verified Backup Now' to generate your first point-in-time archive."
          />
        </Card>
      )}

      {activeTab === 'privacy' && canPrivacy && (
        <div className="adm-grid-2">
          <Card
            title="Data Subject Access & Erasure (GDPR / DPDP)"
            subtitle="Locate encrypted enquiry records via deterministic SHA-256 hashes"
          >
            <div className="adm-form-stack">
              <FormField
                label="Subject Email Address"
                name="privacyEmail"
                type="email"
                placeholder="customer@example.com"
                value={privacyForm.email}
                onChange={(e) =>
                  setPrivacyForm({ ...privacyForm, email: e.target.value })
                }
              />
              <FormField
                label="Subject Phone Number"
                name="privacyPhone"
                placeholder="+91 98220 55443"
                value={privacyForm.phone}
                onChange={(e) =>
                  setPrivacyForm({ ...privacyForm, phone: e.target.value })
                }
              />
              <div className="adm-row-actions">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => dispatch(runPrivacyExport(privacyForm))}
                >
                  Export Subject Data
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    window.confirm(
                      'Permanently anonymize all matching enquiry records for this data subject?'
                    ) && dispatch(runPrivacyAnonymize(privacyForm))
                  }
                >
                  Right to Erasure (Anonymize)
                </Button>
              </div>

              {privacyExportResult && (
                <div className="adm-alert adm-alert--info">
                  <div>
                    Found <strong>{privacyExportResult.length}</strong> record(s)
                    for this subject.
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={downloadPrivacyJson}
                  >
                    Download JSON Report
                  </Button>
                </div>
              )}
            </div>
          </Card>

          <Card
            title="Automated Data Retention Policy"
            subtitle="Enforces configurable 365-day enquiry lifecycle expiry"
          >
            <p className="adm-muted-sm" style={{ marginBottom: '1rem' }}>
              Expired enquiries past their retention deadline are automatically
              scrubbed of encrypted phone, email, and message payloads while
              preserving anonymized aggregate statistics.
            </p>
            <Button
              variant="secondary"
              onClick={() => dispatch(runRetentionPurge())}
            >
              Run Retention Purge Sweep Now
            </Button>
          </Card>
        </div>
      )}

      {activeTab === 'account' && (
        <div className="adm-grid-2">
          <Card
            title="Rotate Admin Password"
            subtitle="Changing password automatically revokes all active refresh token families"
          >
            <form onSubmit={handleChangePassword} className="adm-form-stack">
              <FormField
                label="Current Password"
                name="currentPassword"
                type="password"
                required
                value={pwForm.currentPassword}
                onChange={(e) =>
                  setPwForm({ ...pwForm, currentPassword: e.target.value })
                }
              />
              <FormField
                label="New Strong Password"
                name="newPassword"
                type="password"
                required
                helpText="10+ chars with uppercase, lowercase, number, and special symbol"
                value={pwForm.newPassword}
                onChange={(e) =>
                  setPwForm({ ...pwForm, newPassword: e.target.value })
                }
              />
              <Button type="submit" variant="gold">
                Update Password &amp; Re-authenticate
              </Button>
            </form>
          </Card>

          <Card
            title="17-Control Enterprise Security Baseline"
            subtitle="Verified in backend/tests/security.test.js & docs/SECURITY_AND_OPERATIONS.md"
          >
            <ul className="adm-checklist">
              {SECURITY_CONTROLS.map((ctrl) => (
                <li key={ctrl}>
                  <Icon name="check" className="adm-check-ico" />
                  <span>{ctrl}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      <Modal
        isOpen={userModalOpen}
        title="Provision New Admin User"
        subtitle="Assign the minimum required RBAC role"
        onClose={() => setUserModalOpen(false)}
      >
        <form onSubmit={handleCreateUser} className="adm-form-stack">
          <FormField
            label="Full Name"
            name="fullName"
            required
            value={newUserForm.fullName}
            onChange={(e) =>
              setNewUserForm({ ...newUserForm, fullName: e.target.value })
            }
          />
          <FormField
            label="Work Email"
            name="email"
            type="email"
            required
            value={newUserForm.email}
            onChange={(e) =>
              setNewUserForm({ ...newUserForm, email: e.target.value })
            }
          />
          <FormField
            label="Initial Strong Password"
            name="password"
            type="password"
            required
            helpText="10+ chars, upper + lower + number + symbol"
            value={newUserForm.password}
            onChange={(e) =>
              setNewUserForm({ ...newUserForm, password: e.target.value })
            }
          />
          <FormField
            label="RBAC Role"
            name="role"
            type="select"
            value={newUserForm.role}
            onChange={(e) =>
              setNewUserForm({ ...newUserForm, role: e.target.value })
            }
            options={[
              { value: 'viewer', label: 'Viewer (Read-Only + Masked PII)' },
              { value: 'editor', label: 'Editor (CMS Content + Enquiries)' },
              { value: 'admin', label: 'Admin (CMS + Users + Audit + Backups)' },
              ...(user?.role === 'super_admin'
                ? [{ value: 'super_admin', label: 'Super Admin (Full Control + DR Restore)' }]
                : []),
            ]}
          />
          <div className="adm-form-actions">
            <Button variant="ghost" onClick={() => setUserModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="gold">
              Create User Account
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
