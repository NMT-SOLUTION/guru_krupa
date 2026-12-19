import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Icon } from '../../shared/components/BrandIcons';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import DataTable from '../../shared/components/DataTable';
import PageHeader from '../../shared/components/PageHeader';
import StatusBadge from '../../shared/components/StatusBadge';
import {
  ENQUIRY_STATUS_LABELS,
  formatDateTime,
  hasPermission,
} from '../../shared/utils/formatters';
import { fetchDashboardOverview, publishSiteChanges } from './dashboardSlice';

export default function DashboardOverviewPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { overview, loading, publishing } = useSelector(
    (state) => state.dashboard
  );

  useEffect(() => {
    dispatch(fetchDashboardOverview());
  }, [dispatch]);

  const kpis = overview?.kpis;
  const security = overview?.securityPosture;
  const canPublish = hasPermission(user, 'content:publish');

  const enquiryColumns = [
    {
      key: 'fullName',
      label: 'Sender',
      render: (row) => (
        <div>
          <strong>{row.fullName}</strong>
          <div className="adm-muted-sm">{row.phone}</div>
        </div>
      ),
    },
    { key: 'serviceName', label: 'Service' },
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
      label: 'Received',
      render: (row) => formatDateTime(row.createdAt),
    },
  ];

  return (
    <div className="adm-page">
      <PageHeader
        eyebrow="Overview"
        title="Admin Dashboard"
        description={
          kpis?.lastPublishedAt
            ? `Last published live: ${formatDateTime(kpis.lastPublishedAt)}`
            : 'Manage every section of Gurukrupa Global Trading in real time.'
        }
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => dispatch(fetchDashboardOverview())}
            >
              Refresh Stats
            </Button>
            {canPublish && (
              <Button
                variant="gold"
                size="sm"
                loading={publishing}
                onClick={() => dispatch(publishSiteChanges())}
              >
                <Icon name="check" className="adm-ico" /> Publish Changes
              </Button>
            )}
          </>
        }
      />

      {/* Proposal KPI Row */}
      <div className="adm-kpi-grid">
        <Link to="/admin/enquiries" className="adm-kpi-card adm-kpi-card--gold">
          <span className="adm-kpi-label">New Enquiries</span>
          <strong className="adm-kpi-val">{kpis?.newEnquiries ?? '—'}</strong>
          <span className="adm-kpi-sub">
            {kpis?.totalEnquiries ?? 0} total received
          </span>
        </Link>

        <Link to="/admin/services" className="adm-kpi-card">
          <span className="adm-kpi-label">Services Live</span>
          <strong className="adm-kpi-val">{kpis?.servicesLive ?? '—'}</strong>
          <span className="adm-kpi-sub">
            of {kpis?.servicesTotal ?? 0} configured
          </span>
        </Link>

        <Link to="/admin/gallery" className="adm-kpi-card">
          <span className="adm-kpi-label">Gallery Photos</span>
          <strong className="adm-kpi-val">
            {kpis ? `${kpis.galleryPhotos} / ${kpis.galleryMax}` : '—'}
          </strong>
          <span className="adm-kpi-sub">Proposal 100-photo capacity</span>
        </Link>

        <Link to="/admin/team" className="adm-kpi-card">
          <span className="adm-kpi-label">Team Members</span>
          <strong className="adm-kpi-val">{kpis?.teamMembers ?? '—'}</strong>
          <span className="adm-kpi-sub">Leadership profiles active</span>
        </Link>

        <Link to="/admin/clients" className="adm-kpi-card">
          <span className="adm-kpi-label">Valued Clients</span>
          <strong className="adm-kpi-val">{kpis?.valuedClients ?? '—'}</strong>
          <span className="adm-kpi-sub">Partner logos published</span>
        </Link>
      </div>

      <div className="adm-grid-2">
        <Card
          title="Latest Enquiries"
          subtitle="Encrypted in PostgreSQL (AES-256-GCM)"
          actions={
            <Link to="/admin/enquiries" className="adm-btn adm-btn--ghost adm-btn--sm">
              View All &rarr;
            </Link>
          }
          noPadding
        >
          <DataTable
            columns={enquiryColumns}
            rows={overview?.latestEnquiries || []}
            loading={loading}
            emptyMessage="No enquiries submitted yet."
          />
        </Card>

        <Card
          title="Live Security & Operations Posture"
          subtitle="17-Control Hardened Node.js + PostgreSQL Architecture"
          actions={
            <Link to="/admin/settings" className="adm-btn adm-btn--ghost adm-btn--sm">
              Security Center &rarr;
            </Link>
          }
        >
          {security ? (
            <dl className="adm-posture-list">
              <div>
                <dt>Database Engine</dt>
                <dd>
                  <StatusBadge
                    value="active"
                    label={`PostgreSQL (${security.databaseEngine})`}
                  />
                </dd>
              </div>
              <div>
                <dt>PII Encryption at Rest</dt>
                <dd>{security.encryptionAtRest}</dd>
              </div>
              <div>
                <dt>Authentication</dt>
                <dd>{security.tokenStrategy}</dd>
              </div>
              <div>
                <dt>RBAC Matrix</dt>
                <dd>{security.rbacModel}</dd>
              </div>
              <div>
                <dt>24h Security Events</dt>
                <dd>
                  <strong>{security.events24h?.total_events_24h ?? 0}</strong>{' '}
                  logged &bull; {security.events24h?.failed_logins_24h ?? 0}{' '}
                  failed logins &bull; {security.lockedAccounts ?? 0} locked
                </dd>
              </div>
              <div>
                <dt>Backups &amp; Retention</dt>
                <dd>
                  {security.totalBackups} verified snapshot(s) &bull;{' '}
                  {security.retentionDays}-day privacy retention
                </dd>
              </div>
            </dl>
          ) : (
            <p className="adm-muted-sm">Loading security posture...</p>
          )}
        </Card>
      </div>
    </div>
  );
}
