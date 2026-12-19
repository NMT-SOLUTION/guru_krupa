export function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatBytes(bytes) {
  const num = Number(bytes || 0);
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
}

export function toPhoneHref(phone) {
  return `tel:${String(phone || '').replace(/[^+\d]/g, '')}`;
}

export function toEmailHref(email) {
  return `mailto:${String(email || '').trim()}`;
}

export function hasPermission(user, permission) {
  if (!user) return false;
  if (user.role === 'super_admin') return true;
  return Array.isArray(user.permissions) && user.permissions.includes(permission);
}

export const ROLE_LABELS = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  editor: 'Editor',
  viewer: 'Viewer',
};

export const ENQUIRY_STATUS_LABELS = {
  new: 'New',
  in_progress: 'In Progress',
  replied: 'Replied',
  archived: 'Archived',
};

export const SERVICE_ICON_OPTIONS = [
  { value: 'truck', label: 'Logistics Truck' },
  { value: 'box', label: 'Warehousing Box' },
  { value: 'plane', label: 'Aviation & Travels' },
  { value: 'gear', label: 'Maintenance & Facility' },
  { value: 'ship', label: 'Maritime Cargo Ship' },
  { value: 'cube', label: 'Industrial Supplies' },
  { value: 'hand', label: 'Procurement Partnership' },
];

export const CLIENT_PRESET_OPTIONS = [
  { value: '', label: 'Custom Logo / Name Badge' },
  { value: 'tata', label: 'Preset: Tata' },
  { value: 'reliance', label: 'Preset: Reliance Industries' },
  { value: 'mahindra', label: 'Preset: Mahindra' },
  { value: 'godrej', label: 'Preset: Godrej' },
  { value: 'tesco', label: 'Preset: Tesco' },
  { value: 'amazon', label: 'Preset: Amazon' },
  { value: 'flipkart', label: 'Preset: Flipkart' },
];
