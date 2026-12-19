const TONE_MAP = {
  new: 'blue',
  in_progress: 'amber',
  replied: 'green',
  archived: 'slate',
  active: 'green',
  inactive: 'slate',
  super_admin: 'gold',
  admin: 'blue',
  editor: 'indigo',
  viewer: 'slate',
  info: 'blue',
  warning: 'amber',
  critical: 'red',
  completed: 'green',
  restored: 'gold',
};

export default function StatusBadge({ value, label, tone }) {
  const resolvedTone = tone || TONE_MAP[value] || 'slate';
  const display =
    label || String(value || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <span className={`adm-badge adm-badge--${resolvedTone}`}>{display}</span>
  );
}
