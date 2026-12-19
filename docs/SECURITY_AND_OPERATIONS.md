# Gurukrupa Global Trading — Security Architecture, Compliance & Operations Runbook

This document maps all **17 implemented security domains** to exact workspace files, operational runbooks, and incident response procedures.

---

## 1. Security Control Implementation Matrix (17/17)

| # | Control Area | Implementation Details | Primary Code Locations |
|---|---|---|---|
| 1 | **Authentication** | Node `scrypt` password hashing (`N=16384`) + `crypto.timingSafeEqual`; short-lived JWT access tokens (`15m`) + rotating `HttpOnly`, `SameSite`, `Secure` refresh cookies stored as SHA-256 hashes; token-family reuse detection revoking compromised sessions; brute-force account lockout (`5` failures → `15m` lock). | `backend/src/services/AuthService.js`, `backend/src/helpers/crypto.js` |
| 2 | **Middleware Protection** | Layered Express middleware: `requestContext` (correlation ID), `enforceHttpsInProd`, `helmet` (CSP, HSTS, nosniff, Referrer-Policy), `Permissions-Policy`, strict CORS allowlist, tight payload limits (`512kb`), `sanitizeInput`, `globalApiLimiter`, `authenticate`, `authorize`. | `backend/src/app.js`, `backend/src/middlewares/*` |
| 3 | **Role-Based Access Control (RBAC)** | 4-role (`super_admin`, `admin`, `editor`, `viewer`), 16-permission matrix enforced server-side on every admin route via `requirePermission(...)`; privilege escalation prevention (only `super_admin` can create/modify `super_admin`); Viewer PII masking; denied access logged to `audit_logs`. | `backend/src/config/security.js`, `backend/src/middlewares/authorize.js`, `backend/src/services/UserService.js` |
| 4 | **Sensitive Data Handling** | Enquiry PII (`phone`, `email`, `message`) encrypted at rest with **AES-256-GCM** (`enc:v1:iv:tag:cipher`) + deterministic SHA-256 lookup hashes for privacy workflows; secrets loaded exclusively via environment variables with fail-fast startup checks in production; zero PII or tokens in logs. | `backend/src/helpers/crypto.js`, `backend/src/models/EnquiryModel.js`, `backend/src/config/env.js` |
| 5 | **Error Handling** | Typed `AppError` hierarchy + centralized `errorHandler`; PostgreSQL error codes mapped cleanly without exposing table/column names; malformed JSON/upload errors handled gracefully; unexpected 500s return opaque messages + `requestId` while logging full stack internally. | `backend/src/helpers/AppError.js`, `backend/src/middlewares/errorHandler.js` |
| 6 | **Input Validation** | Strict Zod v4 schemas on all route params, queries, and request bodies; safe URL allowlisting blocking `javascript:`/`data:` URIs; recursive XSS & prototype-pollution (`__proto__`, `constructor`, `prototype`) sanitization; Multer 2 memory uploads verified by JPEG/PNG/WEBP magic bytes. | `backend/src/validators/*`, `backend/src/helpers/sanitize.js`, `backend/src/helpers/fileUpload.js` |
| 7 | **Database Security** | 100% `$1, $2` parameterized SQL queries via `pg.Pool` (production PostgreSQL / Supabase / Docker) + `@electric-sql/pglite` fallback (zero-config local dev/test); `BaseRepository` column & table allowlists; statement timeouts (`10s`); TLS (`DB_SSL=true`) in production; checksummed SQL migrations. | `backend/src/config/database.js`, `backend/src/repositories/BaseRepository.js`, `backend/src/migrations/*` |
| 8 | **Hosting Security** | Non-root Alpine Docker containers (`backend/Dockerfile`, `Dockerfile.frontend`), hardened `nginx.conf` (`server_tokens off`, security headers), and `vercel.json` headers/rewrites. | `backend/Dockerfile`, `Dockerfile.frontend`, `nginx.conf`, `vercel.json` |
| 9 | **Secure Communications** | HTTPS enforcement behind proxy (`FORCE_HTTPS=true`), HSTS with `includeSubDomains; preload`, strict CSP, `SameSite` + `Secure` cookies in production, TLS-enabled PostgreSQL pooling. | `backend/src/middlewares/securityHeaders.js`, `nginx.conf` |
| 10 | **Logging & Monitoring** | Structured JSON logging with automatic recursive redaction of `password`, `token`, `authorization`, `cookie`, `secret`, `phone`, `email`; persistent PostgreSQL `audit_logs` table recording auth failures, lockouts, RBAC denials, CRUD mutations, privacy exports, and restores; live Security Posture telemetry in Admin Dashboard. | `backend/src/config/logger.js`, `backend/src/services/AuditService.js`, `backend/src/middlewares/requestContext.js` |
| 11 | **Security Testing & Audits** | Automated 10-suite Node security test runner (`npm run test:security`) covering headers, JWT reuse detection, RBAC, lockout, XSS/SQLi, encryption at rest, magic-byte upload defense, GDPR erasure, and DR restore; automated GitHub Actions CI pipeline. | `backend/tests/security.test.js`, `.github/workflows/security-ci.yml` |
| 12 | **Backup & Disaster Recovery** | Checksummed (SHA-256) point-in-time JSON database snapshots via CLI (`npm run backup`) and Admin Settings UI (`POST /api/v1/admin/backups`), plus transactional tamper-checked restore (`POST /api/v1/admin/backups/:id/restore`). | `backend/src/services/BackupService.js`, `backend/scripts/backup.js` |
| 13 | **Dependency Management** | Lockfiles committed (`package-lock.json` & `backend/package-lock.json`), automated `npm run audit:all` (`--audit-level=high`), zero high/critical vulnerabilities verified, weekly scheduled CI audit job. | `package.json`, `backend/package.json`, `.github/workflows/security-ci.yml` |
| 14 | **Rate Limiting & Anti-Abuse** | Sliding-window per-IP & per-account rate limiters for global API, auth login, public enquiries, and media uploads with standard `RateLimit-*` & `Retry-After` headers; hidden bot honeypot field on public enquiry form. | `backend/src/middlewares/rateLimiter.js`, `backend/src/services/EnquiryService.js` |
| 15 | **Data Privacy Compliance (GDPR / DPDP)** | Explicit consent capture + timestamp on public enquiry submission; configurable data retention window (`ENQUIRY_RETENTION_DAYS=365`) with automated retention purge endpoint; Subject Access Export & Right-to-Erasure anonymization tools in Admin Settings. | `backend/src/services/EnquiryService.js`, `backend/src/controllers/enquiryController.js` |
| 16 | **Incident Response & Security Awareness** | Documented severity tiers, containment steps, key rotation procedure, and operator security checklist below + visible in Admin Security Settings. | `docs/SECURITY_AND_OPERATIONS.md` |
| 17 | **Infrastructure as Code (IaC) Security** | `docker-compose.yml` isolates PostgreSQL on an `internal: true` network (never exposed on host ports), sets `cap_drop: [ALL]`, `no-new-privileges: true`, `read_only: true` root filesystems, explicit env validation, and container healthchecks. | `docker-compose.yml`, `backend/Dockerfile`, `Dockerfile.frontend` |

---

## 2. Incident Response Playbook

### Severity Levels
- **SEV-1 (Critical)**: Unauthorized `super_admin` access, refresh token family compromise (`AUTH_TOKEN_REUSE_DETECTED`), backup checksum mismatch (`BACKUP_CHECKSUM_MISMATCH`), or confirmed PII exposure. Response SLA: **15 minutes**.
- **SEV-2 (High)**: Repeated account lockouts (`AUTH_ACCOUNT_LOCKED`), sustained rate-limit flooding, or suspicious RBAC denials (`RBAC_ACCESS_DENIED`). Response SLA: **1 hour**.
- **SEV-3 (Medium/Low)**: Validation anomalies, honeypot spam bursts, or expired TLS/dependency advisories. Response SLA: **24 hours**.

### Containment & Recovery Checklist
1. **Identify**: Correlate alerts using `X-Request-Id` across structured JSON logs and `/admin/settings` → *Audit Logs*.
2. **Contain**:
   - Disable compromised admin account (`PATCH /api/v1/admin/users/:id` with `{ "isActive": false }`) — immediately revokes all active refresh tokens for that user.
   - Rotate `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` in the host secret manager and restart the backend to invalidate all existing sessions.
3. **Eradicate & Recover**:
   - If CMS data was tampered with, verify checksums and run one-click transactional restore from `/admin/settings` → *Backups & DR*.
   - Run `npm run audit:all` and `npm run test:security` before redeploying patched containers.
4. **Post-Incident Review**: Export audit trail, document root cause, notify affected data subjects within 72 hours if personal data was impacted (GDPR Art. 33 / India DPDP Act).

---

## 3. Admin & Developer Security Awareness Checklist
- Never share `super_admin` credentials; assign the **least privilege** role (`viewer` for read-only reporting, `editor` for website content updates, `admin` for team/enquiry oversight).
- Rotate default seed password immediately on first deployment via `/admin/settings` → *Change Password*.
- Never commit `.env` files, database dumps, or encryption keys to Git.
- Schedule daily automated `npm run backup` cron jobs to off-site encrypted object storage (S3/GCS) and test restore drills quarterly.
