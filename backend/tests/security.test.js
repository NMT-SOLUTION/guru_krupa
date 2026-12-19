import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

process.env.NODE_ENV = 'test';
process.env.RATE_LIMIT_MAX = '500';
process.env.AUTH_RATE_LIMIT_MAX = '50';
process.env.ENQUIRY_RATE_LIMIT_MAX = '50';

const { createApp } = await import('../src/app.js');
const { closeDatabase, initDatabase, query } = await import('../src/config/database.js');
const { runMigrations } = await import('../src/migrations/runner.js');
const { seedDatabase } = await import('../src/migrations/seeder.js');
const { resetRateLimiters } = await import('../src/middlewares/rateLimiter.js');

let server;
let baseUrl;
let adminToken;
let adminRefreshCookie;

async function api(path, { method = 'GET', token, cookie, body, headers = {} } = {}) {
  const reqHeaders = { ...headers };
  if (token) reqHeaders.Authorization = `Bearer ${token}`;
  if (cookie) reqHeaders.Cookie = cookie;
  if (body !== undefined && !(body instanceof FormData)) {
    reqHeaders['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: reqHeaders,
    body:
      body === undefined
        ? undefined
        : body instanceof FormData
          ? body
          : typeof body === 'string'
            ? body
            : JSON.stringify(body),
  });

  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  return { res, json, setCookie: res.headers.get('set-cookie') || '' };
}

before(async () => {
  await initDatabase();
  await runMigrations();
  await seedDatabase();

  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await closeDatabase();
});

describe('Gurukrupa Backend — Security & Functional Test Suite', () => {
  it('1. Security headers & health endpoint (Helmet, CSP, Request-ID, no X-Powered-By)', async () => {
    const { res, json } = await api('/api/v1/health');
    assert.equal(res.status, 200);
    assert.equal(json.success, true);
    assert.equal(json.data.database.connected, true);
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(res.headers.get('content-security-policy'));
    assert.ok(res.headers.get('permissions-policy'));
    assert.ok(res.headers.get('x-request-id'));
  });

  it('2. Public site endpoint returns full seeded CMS content', async () => {
    const { res, json } = await api('/api/v1/public/site');
    assert.equal(res.status, 200);
    assert.equal(json.data.services.length, 7);
    assert.equal(json.data.team.length, 4);
    assert.equal(json.data.clients.length, 7);
    assert.equal(json.data.gallery.length, 6);
    assert.equal(json.data.settings.brandName, 'GURUKRUPA');
    assert.equal(
      json.data.settings.logoUrl,
      '/uploads/branding/gurukrupa-header-logo.png'
    );

    const logoRes = await fetch(`${baseUrl}${json.data.settings.logoUrl}`);
    assert.equal(logoRes.status, 200);
    assert.match(logoRes.headers.get('content-type') || '', /image\/png/);
  });

  it('3. Unauthenticated admin access is rejected with 401', async () => {
    const { res, json } = await api('/api/v1/admin/dashboard');
    assert.equal(res.status, 401);
    assert.equal(json.success, false);
    assert.equal(json.error.code, 'UNAUTHORIZED');
  });

  it('4. Authentication issues JWT + HttpOnly refresh cookie & detects token reuse', async () => {
    const login = await api('/api/v1/auth/login', {
      method: 'POST',
      body: {
        email: 'admin@gurukrupaglobal.in',
        password: 'Gurukrupa@Admin2026!',
      },
    });
    assert.equal(login.res.status, 200);
    assert.ok(login.json.data.accessToken);
    assert.match(login.setCookie, /gk_refresh_token=/);
    assert.match(login.setCookie, /HttpOnly/i);
    assert.match(login.setCookie, /SameSite=Lax/i);

    adminToken = login.json.data.accessToken;
    const oldCookie = login.setCookie.split(';')[0];

    // Rotate refresh token once
    const rotated = await api('/api/v1/auth/refresh', {
      method: 'POST',
      cookie: oldCookie,
    });
    assert.equal(rotated.res.status, 200);
    assert.ok(rotated.json.data.accessToken);
    adminToken = rotated.json.data.accessToken;
    adminRefreshCookie = rotated.setCookie.split(';')[0];

    // Replay old refresh token — must fail and revoke family!
    const replay = await api('/api/v1/auth/refresh', {
      method: 'POST',
      cookie: oldCookie,
    });
    assert.equal(replay.res.status, 401);

    // Even the previously rotated cookie from the compromised family is now revoked
    const afterCompromise = await api('/api/v1/auth/refresh', {
      method: 'POST',
      cookie: adminRefreshCookie,
    });
    assert.equal(afterCompromise.res.status, 401);

    // Fresh sign-in for remaining tests
    const relogin = await api('/api/v1/auth/login', {
      method: 'POST',
      body: {
        email: 'admin@gurukrupaglobal.in',
        password: 'Gurukrupa@Admin2026!',
      },
    });
    adminToken = relogin.json.data.accessToken;
  });

  it('5. RBAC enforcement + PII masking for viewer role + brute-force lockout', async () => {
    // Create a Viewer user via super_admin
    const created = await api('/api/v1/admin/users', {
      method: 'POST',
      token: adminToken,
      body: {
        fullName: 'Audit Viewer',
        email: 'viewer@gurukrupaglobal.in',
        password: 'Viewer@Strong2026!',
        role: 'viewer',
      },
    });
    assert.equal(created.res.status, 201);

    const viewerLogin = await api('/api/v1/auth/login', {
      method: 'POST',
      body: {
        email: 'viewer@gurukrupaglobal.in',
        password: 'Viewer@Strong2026!',
      },
    });
    assert.equal(viewerLogin.res.status, 200);
    const viewerToken = viewerLogin.json.data.accessToken;

    // Viewer can read enquiries, and receives masked PII
    const enquiries = await api('/api/v1/admin/enquiries', { token: viewerToken });
    assert.equal(enquiries.res.status, 200);
    assert.ok(enquiries.json.data.length > 0);
    assert.match(enquiries.json.data[0].phone, /\*/);

    // Viewer is blocked (403) from creating services or managing users
    const deniedWrite = await api('/api/v1/admin/services', {
      method: 'POST',
      token: viewerToken,
      body: { title: 'Unauthorized', description: 'Should fail RBAC' },
    });
    assert.equal(deniedWrite.res.status, 403);
    assert.equal(deniedWrite.json.error.code, 'FORBIDDEN');

    const deniedBackups = await api('/api/v1/admin/backups', {
      token: viewerToken,
    });
    assert.equal(deniedBackups.res.status, 403);

    // Brute-force lockout test on viewer account (5 wrong passwords)
    for (let i = 0; i < 5; i += 1) {
      const bad = await api('/api/v1/auth/login', {
        method: 'POST',
        body: {
          email: 'viewer@gurukrupaglobal.in',
          password: 'WrongPassword1!',
        },
      });
      assert.equal(bad.res.status, 401);
    }
    // 6th attempt with the CORRECT password must still be rejected as locked!
    const lockedAttempt = await api('/api/v1/auth/login', {
      method: 'POST',
      body: {
        email: 'viewer@gurukrupaglobal.in',
        password: 'Viewer@Strong2026!',
      },
    });
    assert.equal(lockedAttempt.res.status, 401);
    assert.match(lockedAttempt.json.error.message, /locked/i);
  });

  it('6. Input sanitization (XSS), URL validation, malformed JSON, and SQLi safety', async () => {
    // Malformed JSON never leaks stack trace
    const malformed = await api('/api/v1/public/enquiries', {
      method: 'POST',
      body: '{invalid-json',
    });
    assert.equal(malformed.res.status, 400);
    assert.equal(malformed.json.error.code, 'INVALID_JSON');
    assert.equal(malformed.json.stack, undefined);

    // Reject javascript: URLs in CMS
    const badUrl = await api('/api/v1/admin/clients', {
      method: 'POST',
      token: adminToken,
      body: {
        name: 'Bad Client',
        websiteUrl: 'javascript:alert(1)',
      },
    });
    assert.equal(badUrl.res.status, 422);

    // Strip <script> tags cleanly
    const xssTeam = await api('/api/v1/admin/team', {
      method: 'POST',
      token: adminToken,
      body: {
        name: '<b>Safe</b><script>alert(1)</script> Name',
        role: 'Operations Lead',
      },
    });
    assert.equal(xssTeam.res.status, 201);
    assert.equal(xssTeam.json.data.name, 'Safe Name');

    // SQL injection attempt in search query parameter is safely parameterized
    const sqli = await api(
      `/api/v1/admin/enquiries?search=${encodeURIComponent("' OR 1=1; DROP TABLE users; --")}`,
      { token: adminToken }
    );
    assert.equal(sqli.res.status, 200);
    const { rows } = await query('SELECT COUNT(*)::int AS count FROM users');
    assert.ok(rows[0].count >= 2);
  });

  it('7. Enquiry encryption at rest (AES-256-GCM), honeypot defense, and GDPR export/erasure', async () => {
    // Bot honeypot submission blocked
    const bot = await api('/api/v1/public/enquiries', {
      method: 'POST',
      body: {
        name: 'Spam Bot',
        phone: '+91 90000 00000',
        email: 'bot@spam.test',
        service: 'Transport Services',
        message: 'Buy crypto',
        consent: true,
        website: 'http://spam-bot.example',
      },
    });
    assert.equal(bot.res.status, 400);

    // Valid enquiry encrypted in DB
    const valid = await api('/api/v1/public/enquiries', {
      method: 'POST',
      body: {
        name: 'Kiran Deshmukh',
        phone: '+91 98220 55443',
        email: 'kiran.privacy@example.com',
        service: 'Import & Export',
        message: 'Need customs clearance for container shipment.',
        consent: true,
      },
    });
    assert.equal(valid.res.status, 201);

    // Verify database column holds ciphertext, NOT plaintext phone/email
    const rawDb = await query('SELECT * FROM enquiries WHERE id = $1', [
      valid.json.data.id,
    ]);
    assert.notEqual(rawDb.rows[0].phone_encrypted, '+91 98220 55443');
    assert.notEqual(rawDb.rows[0].email_encrypted, 'kiran.privacy@example.com');
    assert.match(rawDb.rows[0].phone_encrypted, /^enc:v1:/);

    // GDPR Subject Access Export returns decrypted record for Super Admin
    const exported = await api('/api/v1/admin/privacy/export', {
      method: 'POST',
      token: adminToken,
      body: { email: 'kiran.privacy@example.com' },
    });
    assert.equal(exported.res.status, 200);
    assert.equal(exported.json.data.length, 1);
    assert.equal(exported.json.data[0].phone, '+91 98220 55443');

    // GDPR Right to Erasure anonymizes record
    const erased = await api('/api/v1/admin/privacy/anonymize', {
      method: 'POST',
      token: adminToken,
      body: { email: 'kiran.privacy@example.com' },
    });
    assert.equal(erased.res.status, 200);
    assert.equal(erased.json.data.anonymizedCount, 1);

    const afterErase = await query('SELECT * FROM enquiries WHERE id = $1', [
      valid.json.data.id,
    ]);
    assert.equal(afterErase.rows[0].is_anonymized, true);
    assert.equal(afterErase.rows[0].phone_encrypted, '');
  });

  it('8. File upload rejects disguised non-image payloads (magic-byte check)', async () => {
    const form = new FormData();
    const fakeJpg = new Blob(['<script>alert("pwned")</script>'], {
      type: 'image/jpeg',
    });
    form.append('file', fakeJpg, 'evil.jpg');
    form.append('folder', 'gallery');

    const res = await api('/api/v1/admin/media/upload', {
      method: 'POST',
      token: adminToken,
      body: form,
    });
    assert.equal(res.res.status, 400);
    assert.match(res.json.error.message, /image signature verification/i);
  });

  it('9. Backup & Disaster Recovery: create checksummed backup, mutate, and restore', async () => {
    const backup = await api('/api/v1/admin/backups', {
      method: 'POST',
      token: adminToken,
    });
    assert.equal(backup.res.status, 201);
    assert.ok(backup.json.data.checksumSha256);

    // Mutate branding tagline
    await api('/api/v1/admin/branding', {
      method: 'PUT',
      token: adminToken,
      body: {
        brandName: 'MUTATED',
        brandSub: 'TEST',
        fullName: 'MUTATED TEST',
        tagline: 'Temporary change',
        motto: 'Temp motto',
        heroEyebrow: 'TEMP',
        heroTitleLine1: 'Temp 1',
        heroTitleLine2: 'Temp 2',
        heroSubtitle: 'Temporary subtitle text',
      },
    });

    const mutatedSite = await api('/api/v1/public/site');
    assert.equal(mutatedSite.json.data.settings.brandName, 'MUTATED');

    // Restore from verified backup
    const restored = await api(
      `/api/v1/admin/backups/${backup.json.data.id}/restore`,
      {
        method: 'POST',
        token: adminToken,
      }
    );
    assert.equal(restored.res.status, 200);

    const restoredSite = await api('/api/v1/public/site');
    assert.equal(restoredSite.json.data.settings.brandName, 'GURUKRUPA');
  });

  it('10. Audit logs capture security events and rate limiter headers are present', async () => {
    resetRateLimiters();
    const logs = await api('/api/v1/admin/security/audit-logs', {
      token: adminToken,
    });
    assert.equal(logs.res.status, 200);
    assert.ok(logs.json.data.length >= 5);
    assert.ok(logs.res.headers.get('ratelimit-limit'));
    assert.ok(logs.res.headers.get('ratelimit-remaining'));
  });

  it('11. Large photo upload auto-resizes cleanly to <= 1920px and serves HTTP 200', async () => {
    const { default: sharp } = await import('sharp');
    const largeJpegBuffer = await sharp({
      create: {
        width: 3200,
        height: 2400,
        channels: 3,
        background: { r: 11, g: 42, b: 91 },
      },
    })
      .jpeg({ quality: 95 })
      .toBuffer();

    const form = new FormData();
    form.append(
      'file',
      new Blob([largeJpegBuffer], { type: 'image/jpeg' }),
      'large-camera-photo.jpg'
    );
    form.append('folder', 'gallery');

    const upload = await api('/api/v1/admin/media/upload', {
      method: 'POST',
      token: adminToken,
      body: form,
    });

    assert.equal(upload.res.status, 201);
    assert.equal(upload.json.data.resized, true);
    assert.equal(upload.json.data.width, 1920);
    assert.equal(upload.json.data.height, 1440);

    const served = await fetch(`${baseUrl}${upload.json.data.url}`);
    assert.equal(served.status, 200);
    assert.match(served.headers.get('content-type') || '', /image\/jpeg/);
  });

  it('12. Gallery photo reordering persists sort_order in PostgreSQL', async () => {
    const initial = await api('/api/v1/admin/gallery', { token: adminToken });
    assert.equal(initial.res.status, 200);
    assert.ok(initial.json.data.length >= 2);

    const reversedIds = [...initial.json.data].map((g) => g.id).reverse();
    const reordered = await api('/api/v1/admin/gallery/reorder', {
      method: 'PUT',
      token: adminToken,
      body: { ids: reversedIds },
    });

    assert.equal(reordered.res.status, 200);
    assert.deepEqual(
      reordered.json.data.map((g) => g.id),
      reversedIds
    );
  });
});
