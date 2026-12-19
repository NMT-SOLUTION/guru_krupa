const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(
  /\/+$/,
  ''
);
const API_BASE = RAW_API_BASE;

export const API_ORIGIN = (() => {
  if (import.meta.env.VITE_API_ORIGIN) {
    return import.meta.env.VITE_API_ORIGIN.replace(/\/+$/, '');
  }
  if (/^https?:\/\//i.test(API_BASE)) {
    try {
      return new URL(API_BASE).origin;
    } catch {
      return '';
    }
  }
  return '';
})();

export function resolveApiMediaUrl(url) {
  if (!url || typeof url !== 'string') return url;
  if (url.startsWith('/uploads/') && API_ORIGIN) {
    return `${API_ORIGIN}${url}`;
  }
  return url;
}

let accessToken = null;
let onUnauthorizedCallback = null;
let refreshPromise = null;

export function setAccessToken(token) {
  accessToken = token || null;
}

export function getAccessToken() {
  return accessToken;
}

export function setUnauthorizedHandler(fn) {
  onUnauthorizedCallback = fn;
}

async function parseJsonSafe(res) {
  const contentType = res.headers.get('content-type') || '';
  const text = await res.text();
  if (!text) return null;
  if (!contentType.includes('application/json')) {
    try {
      return JSON.parse(text);
    } catch {
      return {
        nonJson: true,
        message:
          'Backend API service is currently unavailable. Please connect the API server or call our support desk directly.',
      };
    }
  }
  try {
    return JSON.parse(text);
  } catch {
    return {
      nonJson: true,
      message: 'Received an unexpected response from the server.',
    };
  }
}

export function extractErrorMessage(payload, fallback = 'Request failed.') {
  if (!payload) return fallback;
  if (payload.error?.details?.length) {
    const first = payload.error.details[0];
    return `${first.field ? `${first.field}: ` : ''}${first.message}`;
  }
  return payload.error?.message || payload.message || fallback;
}

async function attemptTokenRefresh() {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    })
      .then(async (res) => {
        if (!res.ok) return null;
        const json = await parseJsonSafe(res);
        if (!json || json.nonJson) return null;
        const token = json?.data?.accessToken || null;
        setAccessToken(token);
        return json?.data || null;
      })
      .catch(() => null)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function apiRequest(
  path,
  { method = 'GET', body, headers = {}, auth = true, retryOn401 = true } = {}
) {
  const reqHeaders = { ...headers };
  const isFormData = body instanceof FormData;

  if (!isFormData && body !== undefined) {
    reqHeaders['Content-Type'] = 'application/json';
  }
  if (auth && accessToken) {
    reqHeaders.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: reqHeaders,
    credentials: 'include',
    body:
      body === undefined
        ? undefined
        : isFormData
          ? body
          : JSON.stringify(body),
  });

  if (response.status === 401 && auth && retryOn401) {
    const refreshed = await attemptTokenRefresh();
    if (refreshed?.accessToken) {
      return apiRequest(path, {
        method,
        body,
        headers,
        auth,
        retryOn401: false,
      });
    }
    setAccessToken(null);
    onUnauthorizedCallback?.();
  }

  const payload = await parseJsonSafe(response);
  if (!response.ok || payload?.nonJson) {
    const error = new Error(extractErrorMessage(payload, `HTTP ${response.status}`));
    error.status = response.status;
    error.code = payload?.error?.code || 'API_ERROR';
    error.details = payload?.error?.details || null;
    throw error;
  }

  return payload;
}

export async function uploadAdminImage(file, folder = 'general') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  const res = await apiRequest('/admin/media/upload', {
    method: 'POST',
    body: formData,
  });
  return res.data;
}
