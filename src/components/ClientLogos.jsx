export default function ClientLogo({ id, name }) {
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
      return <span>{name}</span>;
  }
}
