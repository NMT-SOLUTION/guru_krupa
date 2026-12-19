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
  shield: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 2.5 4.5 5.8v5.8c0 5 3.2 8.9 7.5 10.4 4.3-1.5 7.5-5.4 7.5-10.4V5.8L12 2.5z"
    />
  ),
  dashboard: (
    <path
      fill="currentColor"
      d="M3 3h8v8H3V3zm10 0h8v5h-8V3zM3 13h8v8H3v-8zm10-3h8v11h-8V10z"
    />
  ),
  users: (
    <path
      fill="currentColor"
      d="M16 11a4 4 0 1 0-3.999-4A4 4 0 0 0 16 11zm-8 1a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.52.78-2.85 2.03-3.77A11.4 11.4 0 0 0 8 14zm8 0c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
    />
  ),
  image: (
    <path
      fill="currentColor"
      d="M21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8.5 9.5A1.5 1.5 0 1 0 7 8a1.5 1.5 0 0 0 1.5 1.5zM5 18h14l-4.5-6-3.5 4.5-2.5-3z"
    />
  ),
  building: (
    <path
      fill="currentColor"
      d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5h2a2 2 0 0 1 2 2v9h-6v-4h-4v4H4zm4-14v2h2V7H8zm4 0v2h2V7h-2zm-4 4v2h2v-2H8zm4 0v2h2v-2h-2z"
    />
  ),
  inbox: (
    <path
      fill="currentColor"
      d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 11h-4.18a3 3 0 0 1-5.64 0H5V5h14v9z"
    />
  ),
  info: (
    <path
      fill="currentColor"
      d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"
    />
  ),
  logout: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9"
    />
  ),
  upload: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m14-7-5-5-5 5m5-5v12"
    />
  ),
  check: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m5 13 4 4L19 7"
    />
  ),
  plus: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      d="M12 5v14M5 12h14"
    />
  ),
  trash: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 6h18M8 6V4h8v2m-1 0v14a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V6"
    />
  ),
  edit: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 1 1 3 3L12 15l-4 1 1-4z"
    />
  ),
  external: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m4-3h6v6m-11 5L21 3"
    />
  ),
  lock: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 11V7a5 5 0 0 1 10 0v4M5 11h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z"
    />
  ),
};

export function Icon({ name, className = 'i', ...props }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      {ICON_PATHS[name] || ICON_PATHS.box}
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
      <path
        d="M12 41C16 20 38 11 58 17"
        fill="none"
        stroke={isLight ? '#9ec0f2' : '#c5d6f0'}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle
        cx="41"
        cy="36"
        r="21"
        fill={isLight ? '#e9f1ff' : `url(#${globeId})`}
        stroke={isLight ? '#f5b82e' : 'none'}
        strokeWidth={isLight ? '1.2' : '0'}
      />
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
        stroke="#0b2150"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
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

export function ClientLogo({ id, name, logoUrl }) {
  if (logoUrl && logoUrl.trim()) {
    return (
      <img
        src={logoUrl}
        alt={name}
        style={{ maxHeight: 46, maxWidth: 140, objectFit: 'contain' }}
        loading="lazy"
      />
    );
  }

  switch (id) {
    case 'tata':
      return (
        <svg viewBox="0 0 140 62" role="img" aria-label={name}>
          <g transform="translate(46, 5)">
            <ellipse
              cx="24"
              cy="15"
              rx="22"
              ry="13.5"
              fill="none"
              stroke="#1f5ca8"
              strokeWidth="3.6"
            />
            <path
              d="M7 11.5c5.5-2.8 11.2-3.6 17-3.6s11.5.8 17 3.6c-4.5 1.2-8.2 1.8-11.2 1.9-2.2.1-3.3 1.4-3.3 4.3V27h-5V17.7c0-2.9-1.1-4.2-3.3-4.3-3-.1-6.7-.7-11.2-1.9z"
              fill="#1f5ca8"
            />
          </g>
          <text
            x="70"
            y="53"
            textAnchor="middle"
            fill="#1f5ca8"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="800"
            fontSize="16"
            letterSpacing="2.2"
          >
            TATA
          </text>
        </svg>
      );

    case 'reliance':
      return (
        <svg viewBox="0 0 155 62" role="img" aria-label={name}>
          <g transform="translate(65, 4)">
            <path
              d="M12.5 2C8 6.5 6 11 6 14.5c0 4 2.8 6.8 6.5 6.8s6.5-2.8 6.5-6.8C19 11 17 6.5 12.5 2zm0 4.5c2.2 2.8 3.2 5.4 3.2 7.6 0 2.1-1.3 3.6-3.2 3.6s-3.2-1.5-3.2-3.6c0-2.2 1-4.8 3.2-7.6z"
              fill="#c89226"
            />
            <path
              d="M12.5 9.5c1.2 1.6 1.8 3.1 1.8 4.4 0 1.2-.8 2.1-1.8 2.1s-1.8-.9-1.8-2.1c0-1.3.6-2.8 1.8-4.4z"
              fill="#e3b142"
            />
          </g>
          <text
            x="77.5"
            y="42"
            textAnchor="middle"
            fill="#1c273d"
            fontFamily="Merriweather, Georgia, serif"
            fontWeight="700"
            fontSize="16"
          >
            Reliance
          </text>
          <text
            x="77.5"
            y="54"
            textAnchor="middle"
            fill="#566075"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="600"
            fontSize="8.5"
            letterSpacing="0.4"
          >
            Industries Limited
          </text>
        </svg>
      );

    case 'mahindra':
      return (
        <svg viewBox="0 0 155 62" role="img" aria-label={name}>
          <path
            d="M42 29 59 11c2.5-2.4 5.5-2.4 7.5 0l8 9.2 8-9.2c2-2.4 5-2.4 7.5 0L107 29h-8.5L86 16.5l-9.5 11.2c-1.2 1.4-2.8 1.4-4 0L63 16.5 50.5 29H42z"
            fill="none"
            stroke="#d91f2a"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <text
            x="77.5"
            y="49"
            textAnchor="middle"
            fill="#d91f2a"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="18"
            letterSpacing="-0.3"
          >
            Mahindra
          </text>
        </svg>
      );

    case 'godrej':
      return (
        <svg viewBox="0 0 145 62" role="img" aria-label={name}>
          <defs>
            <linearGradient id="godrejGrad" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0" stopColor="#b0226e" />
              <stop offset="0.38" stopColor="#3574c4" />
              <stop offset="0.72" stopColor="#49a942" />
              <stop offset="1" stopColor="#d92b4c" />
            </linearGradient>
          </defs>
          <text
            x="72.5"
            y="41"
            textAnchor="middle"
            fill="url(#godrejGrad)"
            fontFamily="'Brush Script MT', 'Segoe Script', Georgia, serif"
            fontWeight="700"
            fontStyle="italic"
            fontSize="30"
          >
            Godrej
          </text>
        </svg>
      );

    case 'tesco':
      return (
        <svg viewBox="0 0 145 62" role="img" aria-label={name}>
          <text
            x="72.5"
            y="36"
            textAnchor="middle"
            fill="#e31837"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="900"
            fontSize="23"
            letterSpacing="1.4"
          >
            TESCO
          </text>
          <g fill="#00539f">
            <polygon points="27,44 37,44 33,48.5 23,48.5" />
            <polygon points="44,44 54,44 50,48.5 40,48.5" />
            <polygon points="61,44 71,44 67,48.5 57,48.5" />
            <polygon points="78,44 88,44 84,48.5 74,48.5" />
            <polygon points="95,44 105,44 101,48.5 91,48.5" />
            <polygon points="112,44 122,44 118,48.5 108,48.5" />
          </g>
        </svg>
      );

    case 'amazon':
      return (
        <svg viewBox="0 0 145 62" role="img" aria-label={name}>
          <text
            x="72.5"
            y="35"
            textAnchor="middle"
            fill="#111827"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="800"
            fontSize="24"
            letterSpacing="-0.8"
          >
            amazon
          </text>
          <path
            d="M36 42.5c19 9 47 9.5 67-.5"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M97 39.2l8.5 1.2-3.5 7.4"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'flipkart':
      return (
        <svg viewBox="0 0 155 62" role="img" aria-label={name}>
          <text
            x="60"
            y="38"
            textAnchor="middle"
            fill="#1c75e8"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="22"
            letterSpacing="-0.4"
          >
            Flipkart
          </text>
          <g transform="translate(111, 14)">
            <rect x="0" y="6" width="26" height="26" rx="5" fill="#ffd21f" />
            <path
              d="M7 6V4a6 6 0 0 1 12 0v2"
              fill="none"
              stroke="#1c75e8"
              strokeWidth="2.2"
            />
            <text
              x="13"
              y="26"
              textAnchor="middle"
              fill="#1c75e8"
              fontFamily="Inter, Arial, sans-serif"
              fontWeight="900"
              fontStyle="italic"
              fontSize="19"
            >
              f
            </text>
          </g>
        </svg>
      );

    default:
      return (
        <span style={{ fontWeight: 700, color: '#0B2A5B', fontSize: '0.95rem' }}>
          {name}
        </span>
      );
  }
}
