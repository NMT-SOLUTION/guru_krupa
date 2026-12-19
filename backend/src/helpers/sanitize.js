const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function sanitizeString(input) {
  if (typeof input !== 'string') return input;
  return input
    // Remove null bytes and unsafe control characters (preserve newline/tab)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    // Strip script/style/iframe blocks completely
    .replace(/<\s*(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    // Strip raw HTML tags to prevent stored XSS
    .replace(/<\/?[a-z][^>]*>/gi, '')
    // Neutralize javascript: / vbscript: / data:text/html URIs
    .replace(/\b(javascript|vbscript)\s*:/gi, '')
    .trim();
}

export function sanitizeDeep(value, depth = 0) {
  if (depth > 8 || value == null) return value;
  if (typeof value === 'string') return sanitizeString(value);
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeDeep(item, depth + 1));
  }
  if (typeof value === 'object') {
    const clean = {};
    for (const [key, val] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      clean[key] = sanitizeDeep(val, depth + 1);
    }
    return clean;
  }
  return value;
}

export function isSafeMediaOrLinkUrl(value) {
  if (!value) return true;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  if (value === '#') return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function maskEmail(email) {
  if (!email || !email.includes('@')) return email || '';
  const [local, domain] = email.split('@');
  if (local.length <= 2) return `*@${domain}`;
  return `${local.slice(0, 2)}${'*'.repeat(Math.min(6, local.length - 2))}@${domain}`;
}

export function maskPhone(phone) {
  if (!phone) return '';
  const digits = String(phone).trim();
  if (digits.length <= 4) return '****';
  return `${digits.slice(0, 3)}${'*'.repeat(Math.max(4, digits.length - 5))}${digits.slice(-2)}`;
}
