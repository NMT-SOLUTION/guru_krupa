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
  left: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m15 6-6 6 6 6"
    />
  ),
  right: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m9 6 6 6-6 6"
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
    <>
      <path
        fill="currentColor"
        d="M2 5.5A1.5 1.5 0 0 1 3.5 4h10A1.5 1.5 0 0 1 15 5.5V15H2V5.5zm14 2.5h3.2a1.5 1.5 0 0 1 1.15.54l1.8 2.16c.23.27.35.61.35.96V15h-6.5V8zm1.5 2v2h3.2l-1.2-2h-2z"
      />
      <circle cx="6.5" cy="17.5" r="2.2" fill="currentColor" />
      <circle cx="17.5" cy="17.5" r="2.2" fill="currentColor" />
    </>
  ),
  box: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 2.8 20.5 7.2v9.6L12 21.2l-8.5-4.4V7.2L12 2.8zm0 8.8 8.5-4.4M12 11.6 3.5 7.2M12 11.6v9.6M7.6 5.1l8.6 4.4"
    />
  ),
  cube: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 2.6 20.2 7v10L12 21.4 3.8 17V7L12 2.6zm0 9 8.2-4.6M12 11.6 3.8 7M12 11.6v9.8"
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
      d="M10 2.5h4V5h3v4.5l3 1.1-2.3 6.9H6.3L4 10.6l3-1.1V5h3V2.5zm-1 4.5v2l3-1 3 1V7H9zM3 19.6c1.5 0 2.5-1 4.5-1s3 1 4.5 1 2.5-1 4.5-1 3 1 4.5 1v1.9c-1.5 0-2.5-1-4.5-1s-3 1-4.5 1-2.5-1-4.5-1-3 1-4.5 1v-1.9z"
    />
  ),
  hand: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.5 9.5 6.5 5.5l4.2 1.8 3.1-1.8 4.2 1.5 3.5 2.5-2.8 5.2-2.2 1.3m-14-6.5 2.5 5.2 4.3 3.4a1.6 1.6 0 0 0 2.2-.2l4.8-4.1a1.4 1.4 0 0 0-.1-2.1l-3.4-2.5-2.4 2a1.7 1.7 0 0 1-2.3-.2l-.5-.6"
    />
  ),
  heart: (
    <path
      fill="#e53935"
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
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

export function BrandLogo({ variant = 'default', ...props }) {
  const globeId = useId();
  const goldId = useId();
  const isLight = variant === 'light';

  return (
    <svg viewBox="0 0 88 68" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={globeId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={isLight ? '#2d63b8' : '#1b478e'} />
          <stop offset="1" stopColor={isLight ? '#102c66' : '#081b44'} />
        </linearGradient>
        <linearGradient id={goldId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#d98b0c" />
          <stop offset="0.55" stopColor="#f6be34" />
          <stop offset="1" stopColor="#ffe17d" />
        </linearGradient>
      </defs>

      {/* Outer subtle back arc */}
      <path
        d="M12 41C16 20 38 11 58 17"
        fill="none"
        stroke={isLight ? '#9ec0f2' : '#c5d6f0'}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Globe sphere */}
      <circle
        cx="41"
        cy="36"
        r="21"
        fill={isLight ? '#e9f1ff' : `url(#${globeId})`}
        stroke={isLight ? '#f5b82e' : 'none'}
        strokeWidth={isLight ? '1.2' : '0'}
      />

      {/* Stylized continents */}
      <path
        d="M28 24c4-2 9-1 11 2s-2 5 2 7 6 1 8 4-3 7-7 6-5-3-9-2-6 4-9 1 0-7 2-10 0-6 2-8z"
        fill={isLight ? '#14326d' : '#e6f0ff'}
        opacity="0.92"
      />
      <path
        d="M47 22c3 1 8 4 9 8s-2 8-5 8-4-3-6-5-2-6 0-8 1-3 2-3z"
        fill={isLight ? '#1d4592' : '#b7d4ff'}
        opacity="0.88"
      />
      <path
        d="M34 45c4 0 8 1 11 4s-3 6-8 5-6-3-6-5 1-4 3-4z"
        fill={isLight ? '#14326d' : '#d8e8ff'}
        opacity="0.85"
      />

      {/* Golden orbital swoosh */}
      <path
        d="M9 44c11 16 44 17 65-11"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M14 48c14 11 41 9 58-15"
        fill="none"
        stroke={isLight ? '#0b2150' : '#0b2150'}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Swooping airplane at top right */}
      <path
        d="M65 10l16-6-7 9 7 4-3 2-8-3-6 5-2-1 3-6-5-2 2-2 5 1 2-3-4-2z"
        fill={isLight ? '#f5bc33' : '#0b2150'}
      />
      <path
        d="M66 10l15-6-7 8 4 2-6-1-4 4 2-5-4-2z"
        fill={`url(#${goldId})`}
      />
    </svg>
  );
}
