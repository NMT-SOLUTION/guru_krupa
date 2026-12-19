import { useId } from 'react';

const ICON_PATHS = {
  phone: (
    <path
      fill="currentColor"
      d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
    />
  ),
  mail: (
    <path
      fill="currentColor"
      d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"
    />
  ),
  pin: (
    <path
      fill="currentColor"
      d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
    />
  ),
  arrow: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 12h14M13 6l6 6-6 6"
    />
  ),
  down: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      d="m6 9 6 6 6-6"
    />
  ),
  up: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      d="m6 15 6-6 6 6"
    />
  ),
  fb: (
    <path
      fill="currentColor"
      d="M14 8V6.5c0-.7.5-1 1-1h2V2h-3c-2.8 0-4 2-4 4.3V8H8v3.5h2V22h4V11.5h2.7l.3-3.5z"
    />
  ),
  in: (
    <path
      fill="currentColor"
      d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zm6 0h3v1.7c.5-.9 1.7-1.9 3.6-1.9 3.4 0 4.4 2 4.4 5.4V21h-3v-6c0-1.6-.3-3-2.1-3-1.9 0-2.4 1.2-2.4 3V21H9z"
    />
  ),
  yt: (
    <path
      fill="currentColor"
      d="M22 8.2s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C15.8 4.7 12 4.7 12 4.7s-3.8 0-6.9.2c-.4.1-1.4.1-2.2 1C2.2 6.6 2 8.2 2 8.2S1.8 10 1.8 12v1.8c0 1.8.2 3.6.2 3.6s.2 1.6.9 2.3c.8.9 2 .8 2.5.9 1.8.2 6.6.2 6.6.2s3.8 0 6.9-.2c.4-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.8.2-3.6V12c0-1.9-.2-3.8-.2-3.8zM9.9 15.2V8.8l5.6 3.2z"
    />
  ),
  truck: (
    <path
      fill="currentColor"
      d="M2 5h12v9H2zm13 3h4l3 3.5V14h-7zM6 15.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zm11 0a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z"
    />
  ),
  box: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      d="M12 2.5 21 7v10l-9 4.5L3 17V7zM3 7l9 4.5L21 7M12 11.5v10M7.5 4.8l9 4.5"
    />
  ),
  plane: (
    <path
      fill="currentColor"
      d="M21.5 3.5c-.8-.8-2.2-.7-3 .1L14.8 7.3 5.5 4.6 3.6 6.5l7.6 4.4-3.5 3.5-2.8-.4-1.5 1.5 3.6 1.6 1.6 3.6 1.5-1.5-.4-2.8 3.5-3.5 4.4 7.6 1.9-1.9-2.7-9.3 3.7-3.7c.8-.8.9-2.2.1-3z"
    />
  ),
  gear: (
    <path
      fill="currentColor"
      d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3h-4l-.4 2.8a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1L11 21h4l.4-2.8a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"
    />
  ),
  ship: (
    <path
      fill="currentColor"
      d="M10 2h4v3h3v5l3 1-2.5 7h-11L4 11l3-1V5h3zm-1 5v2.3l3-1 3 1V7zM3 20c1.5 0 2.5-1 4.5-1s3 1 4.5 1 2.5-1 4.5-1 3 1 4.5 1v2c-1.5 0-2.5-1-4.5-1s-3 1-4.5 1-2.5-1-4.5-1-3 1-4.5 1z"
    />
  ),
  factory: (
    <path
      fill="currentColor"
      d="M2 21V10l6 3.5V10l6 3.5V4h4l2 17zm4-4v2h3v-2zm6 0v2h3v-2z"
    />
  ),
  hand: (
    <path
      fill="currentColor"
      d="M12.6 5.2 9.9 7.8a1.4 1.4 0 0 0 2 2l1.8-1.7 5 4.7 2.3-2.2V5l-2.4 1.5zM2 5v6.5l1.4 1.3 4.7 4.6a1.4 1.4 0 0 0 2-2l.6.6a1.4 1.4 0 0 0 2-2l.6.6a1.4 1.4 0 0 0 2-2l.4.4a1.4 1.4 0 0 0 2-1.9l-4.1-3.9-1.8 1.7a3.4 3.4 0 0 1-4.8-4.8L10.7 3H8L4.4 6.4z"
    />
  ),
  check: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m5 12 5 5 9-10"
    />
  ),
};

export function Icon({ name, className = 'i', ...props }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

export function BrandLogo(props) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 80 64" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2d6fd1" />
          <stop offset="1" stopColor="#0b2150" />
        </linearGradient>
      </defs>
      <circle cx="36" cy="34" r="22" fill={`url(#${gradientId})`} />
      <path
        d="M22 26c5-1 7 3 11 2s4-6 9-5 6 6 9 5M18 36c6 0 8 3 13 2s6-5 11-4 7 5 12 4M24 46c4-1 7 1 10 0"
        stroke="#9cc3ff"
        strokeWidth="1.4"
        fill="none"
        opacity=".8"
      />
      <path
        d="M6 44c10 14 40 16 58-6"
        stroke="#f5b82e"
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M56 8l14-4-6 7 7 4-3 2-7-3-6 5-2-1 3-6-4-2z"
        fill="#f5b82e"
      />
    </svg>
  );
}
