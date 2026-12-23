export const SKILL_META = {
  'C++': {
    rgb: '92, 152, 224',
    color: '#5c98e0',
    category: { ar: 'لغة أساسية', en: 'Core Language' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M11.6 15.2a3.3 3.3 0 1 1 0-6.4M13.5 12h2.4M14.7 10.8v2.4M17.2 12h2.2M18.3 10.9v2.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  HTML: {
    rgb: '227, 79, 38',
    color: '#e34f26',
    category: { ar: 'تطوير واجهات', en: 'Frontend' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M16 7.5H8.4l.4 4h6.8l-.5 4.2L12 16.8l-3.1-1.1-.2-1.9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  CSS: {
    rgb: '56, 152, 236',
    color: '#3898ec',
    category: { ar: 'تطوير واجهات', en: 'Frontend' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M8.1 7.5h7.9l-.5 4.2H9m6.5 0-.4 4L12 16.8l-3.1-1.1-.2-1.9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  JavaScript: {
    rgb: '240, 219, 79',
    color: '#f0db4f',
    category: { ar: 'لغة أساسية', en: 'Core Language' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M10.8 10.5v5.1c0 1.4-.9 2-2.2 2-.8 0-1.4-.3-1.8-.8M17.3 11.4c-.3-.7-1-1.1-1.9-1.1-1.1 0-1.9.6-1.9 1.5 0 2.1 4 1.3 4 3.8 0 1.2-1 2-2.3 2-1.1 0-1.9-.5-2.3-1.3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  TypeScript: {
    rgb: '49, 120, 198',
    color: '#3178c6',
    category: { ar: 'لغة أساسية', en: 'Core Language' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M6.8 10.6h4.6M9.1 10.6v6.8M17.4 11.5c-.3-.7-1-1.1-1.8-1.1-1.1 0-1.8.6-1.8 1.5 0 2 3.8 1.3 3.8 3.7 0 1.1-.9 1.9-2.2 1.9-1 0-1.8-.5-2.2-1.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  React: {
    rgb: '97, 218, 251',
    color: '#61dafb',
    category: { ar: 'تطوير واجهات', en: 'Frontend' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="12" r="1.9" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.9"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.9"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.9"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  'Node.js': {
    rgb: '104, 160, 99',
    color: '#68a063',
    category: { ar: 'تطوير خلفي', en: 'Backend' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M12 2.4 20.2 7.1v9.8L12 21.6 3.8 16.9V7.1L12 2.4z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M12 7.8v6.1a2.1 2.1 0 0 1-4.1.6M12 12c0 2.1 1.6 3.4 3.4 3.4 1.1 0 1.8-.5 2-1.1"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  Python: {
    rgb: '75, 139, 190',
    color: '#4b8bbe',
    category: { ar: 'تطوير خلفي', en: 'Backend' },
    Icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path
          d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2h3.4v.8H7.2S4.5 7 4.5 10.6c0 3.6 2.3 3.4 2.3 3.4h1.4v-1.7s-.1-2.3 2.3-2.3h3.5s2.1 0 2.1-2V5.1S16.5 3 11.9 3z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2h-3.4v-.8h5s2.7.3 2.7-3.3c0-3.6-2.3-3.4-2.3-3.4h-1.4v1.7s.1 2.3-2.3 2.3H10s-2.1 0-2.1 2v2.9S7.5 21 12.1 21z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="10.2" cy="5.5" r="0.7" fill="currentColor" />
        <circle cx="13.8" cy="18.5" r="0.7" fill="currentColor" />
      </svg>
    ),
  },
};
