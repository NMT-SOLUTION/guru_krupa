const API_BASE = '/api/v1';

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
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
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
  if (!response.ok) {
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
