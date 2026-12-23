export const SKILL_META = {
  'C++': {
    rgb: '92, 152, 224',
    color: '#659AD2',
    category: { ar: 'لغة أساسية', en: 'Core Language' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <path
          d="M32 4 56 17.8v28.4L32 60 8 46.2V17.8L32 4Z"
          fill="#00599C"
        />
        <path
          d="M32 4 56 17.8v28.4L32 60V4Z"
          fill="#004482"
        />
        <path
          d="M56 17.8 32 32 8 17.8v28.4L32 60l24-13.8V17.8Z"
          fill="#659AD2"
          fillOpacity="0.28"
        />
        <path
          d="M31.6 41.2a10.2 10.2 0 1 1 0-18.4l-3.4 4a5.2 5.2 0 1 0 0 10.4l3.4 4Z"
          fill="#FFFFFF"
        />
        <path
          d="M37 30.2h3.2V27h2.6v3.2H46v2.6h-3.2V36h-2.6v-3.2H37v-2.6ZM48.5 30.2h3.2V27h2.6v3.2h3.2v2.6h-3.2V36h-2.6v-3.2h-3.2v-2.6Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  HTML: {
    rgb: '227, 79, 38',
    color: '#E34F26',
    category: { ar: 'تطوير واجهات', en: 'Frontend' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <path d="M10 6h44l-4 44.5L32 56l-18-5.5L10 6Z" fill="#E34F26" />
        <path d="M32 10v42.1l14.5-4.3L49.8 10H32Z" fill="#EF652A" />
        <path
          d="M32 26.2h-8.5l-.6-6.2H32v-6H16.4l1.6 18.2H32v-6Zm0 15.8-.1.1-6.7-1.8-.4-4.7h-6l.8 9.4 12.3 3.4h.1V42Z"
          fill="#EBEBEB"
        />
        <path
          d="M32 26.2v6h7.8l-.7 8.1-7.1 1.9v6.2l12.3-3.4 1.6-18.8H32Zm0-12.2v6h15.1l.5-6H32Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  CSS: {
    rgb: '38, 152, 236',
    color: '#33A9DC',
    category: { ar: 'تطوير واجهات', en: 'Frontend' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <path d="M10 6h44l-4 44.5L32 56l-18-5.5L10 6Z" fill="#1572B6" />
        <path d="M32 10v42.1l14.5-4.3L49.8 10H32Z" fill="#33A9DC" />
        <path
          d="M32 26.2H17.5l.5 6H32v-6Zm0-12.2H16.4l.6 6H32v-6Zm0 28-.1.1-6.7-1.8-.4-4.7h-6l.8 9.4 12.3 3.4h.1V42Z"
          fill="#EBEBEB"
        />
        <path
          d="M40.5 26.2H32v6h7.9l-.7 8.1-7.2 1.9v6.2l12.3-3.4 1.9-21.2L47.1 14H32v6h15.1l-.5 6.2h-6.1Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  JavaScript: {
    rgb: '247, 223, 30',
    color: '#F7DF1E',
    category: { ar: 'لغة أساسية', en: 'Core Language' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <rect x="6" y="6" width="52" height="52" rx="10" fill="#F7DF1E" />
        <path
          d="M34.2 44.5c1.1 2 2.4 3.4 4.8 3.4 2.1 0 3.4-1 3.4-2.5 0-1.7-1.3-2.3-3.7-3.4l-1.3-.6c-3.7-1.6-6.2-3.5-6.2-7.7 0-3.9 2.9-6.8 7.5-6.8 3.3 0 5.6 1.1 7.3 4.1l-4 2.6c-.9-1.6-1.8-2.2-3.3-2.2-1.5 0-2.5 1-2.5 2.2 0 1.6 1 2.2 3.2 3.2l1.3.6c4.4 1.9 6.9 3.8 6.9 8.1 0 4.6-3.6 7.2-8.5 7.2-4.8 0-7.9-2.3-9.4-5.3l4.5-2.9Zm-17.8.4c.8 1.5 1.6 2.8 3.4 2.8 1.7 0 2.8-.7 2.8-3.3V27.4h5.3v17.1c0 5.2-3 7.6-7.5 7.6-4 0-6.4-2.1-7.6-4.6l3.6-2.6Z"
          fill="#16181D"
        />
      </svg>
    ),
  },
  TypeScript: {
    rgb: '49, 120, 198',
    color: '#3178C6',
    category: { ar: 'لغة أساسية', en: 'Core Language' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <rect x="6" y="6" width="52" height="52" rx="10" fill="#3178C6" />
        <path
          d="M15.5 32.1h7.3v20h5.2v-20h7.3v-4.4H15.5v4.4Zm23.1 14.3c1 1.7 2.5 2.8 4.9 2.8 2 0 3.3-.9 3.3-2.2 0-1.5-1.1-2.1-3.4-3.1l-1.3-.6c-3.7-1.6-6-3.4-6-7.4 0-3.7 2.8-6.5 7.2-6.5 3.1 0 5.4 1.1 7 3.9l-3.8 2.4c-.8-1.5-1.7-2-3.2-2-1.4 0-2.3.9-2.3 2 0 1.4.9 2 3 2.9l1.3.6c4.3 1.8 6.7 3.6 6.7 7.8 0 4.4-3.5 6.9-8.2 6.9-4.6 0-7.6-2.1-9-5l3.8-2.5Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  React: {
    rgb: '97, 218, 251',
    color: '#61DAFB',
    category: { ar: 'تطوير واجهات', en: 'Frontend' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <circle cx="32" cy="32" r="5" fill="#61DAFB" />
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="10.2"
          stroke="#61DAFB"
          strokeWidth="3.2"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="10.2"
          transform="rotate(60 32 32)"
          stroke="#61DAFB"
          strokeWidth="3.2"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="10.2"
          transform="rotate(120 32 32)"
          stroke="#61DAFB"
          strokeWidth="3.2"
        />
      </svg>
    ),
  },
  'Node.js': {
    rgb: '104, 160, 99',
    color: '#68A063',
    category: { ar: 'تطوير خلفي', en: 'Backend' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <path
          d="M32 4 56 17.8v28.4L32 60 8 46.2V17.8L32 4Z"
          fill="#5FA04E"
        />
        <path
          d="M32 10 51 21v22L32 54 13 43V21L32 10Z"
          fill="#3E7433"
          fillOpacity="0.45"
        />
        <path
          d="M32 20v16.4c0 4.3-2.5 6.3-6.4 6.3-2.7 0-4.8-1-6-3.1l3.3-2c.6 1.1 1.3 1.7 2.5 1.7 1.3 0 2.1-.6 2.1-2.5V20H32Zm12.2 15.8c0 3.7-2.9 6.1-7.2 6.1-3.3 0-5.8-1.4-7-3.9l3.3-1.9c.7 1.3 1.7 2 3.5 2 1.6 0 2.5-.7 2.5-1.8 0-1.2-.9-1.7-2.9-2.5l-1.1-.5c-3.1-1.3-5.1-2.9-5.1-6.2 0-3.2 2.4-5.6 6.2-5.6 2.7 0 4.7 1 6 3.3l-3.2 2c-.6-1.1-1.4-1.6-2.7-1.6-1.2 0-2 .7-2 1.7 0 1.1.7 1.6 2.6 2.4l1.1.5c3.7 1.5 5.9 3.1 6 6.6Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  Python: {
    rgb: '75, 139, 190',
    color: '#4B8BBE',
    category: { ar: 'تطوير خلفي', en: 'Backend' },
    Icon: (props) => (
      <svg viewBox="0 0 64 64" fill="none" {...props}>
        <path
          d="M31.6 8c-9.8 0-9.2 4.2-9.2 4.2v5.4h9.4v1.8H18.7S11 18.6 11 28.9c0 10.3 6.7 9.9 6.7 9.9h4v-4.8s-.2-6.7 6.6-6.7h9.8s5.9.1 5.9-5.7V13.8S44.9 8 31.6 8Z"
          fill="#3776AB"
        />
        <circle cx="26.8" cy="14" r="2" fill="#FFFFFF" />
        <path
          d="M32.4 56c9.8 0 9.2-4.2 9.2-4.2v-5.4h-9.4v-1.8h13.1S53 45.4 53 35.1c0-10.3-6.7-9.9-6.7-9.9h-4V30s.2 6.7-6.6 6.7h-9.8s-5.9-.1-5.9 5.7v7.8S19.1 56 32.4 56Z"
          fill="#FFD43B"
        />
        <circle cx="37.2" cy="50" r="2" fill="#16181D" />
      </svg>
    ),
  },
};
