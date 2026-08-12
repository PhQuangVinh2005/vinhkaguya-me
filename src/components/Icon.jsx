import React from 'react';

const iconPaths = {
  download: (
    <>
      <path d="M12 3v11" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  mail: (
    <>
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: <path d="M7 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L17 13l5 2v4c0 1-1 2-2 2A17 17 0 0 1 3 6c0-1 1-2 2-2h2Z" />,
  location: (
    <>
      <path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  linkedin: (
    <>
      <path d="M5 9h4v11H5z" />
      <path d="M5 4h4v3H5z" />
      <path d="M12 9h4v2a4 4 0 0 1 7 3v6h-4v-5c0-1.4-.6-2-1.7-2S16 13.9 16 15v5h-4V9Z" />
    </>
  ),
  github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.8-1.6 6.8-7.2A5.6 5.6 0 0 0 20 3.5a5.2 5.2 0 0 0-.1-3.4s-1.4-.4-4.4 1.6a15.3 15.3 0 0 0-8 0C4.4-.3 3 .1 3 .1a5.2 5.2 0 0 0-.1 3.4A5.6 5.6 0 0 0 1 7.3c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.6V22" />,
  x: (
    <>
      <path d="m4 4 16 16" />
      <path d="M20 4 4 20" />
    </>
  ),
  telegram: (
    <>
      <path d="m21 3-4.8 18-4.4-7-6.8-2.6L21 3Z" />
      <path d="m11.8 14 3.8-3.7" />
    </>
  ),
  user: (
    <>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  rocket: (
    <>
      <path d="M13 3c4 1 7 4 8 8l-5 5-7-7 4-6Z" />
      <path d="M8 14 5 17l2 2 3-3" />
      <path d="M9 9 4 10l3 3" />
      <path d="M15 15l-1 5 3-3" />
      <circle cx="15" cy="9" r="1.5" />
    </>
  ),
  orbit: (
    <>
      <circle cx="12" cy="12" r="3" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M14 17a5 5 0 0 1 7 3" />
    </>
  ),
  satellite: (
    <>
      <path d="m11 13 3-3 4 4-3 3z" />
      <path d="m6 18 5-5" />
      <path d="m2 22 4-4" />
      <path d="m17 3 4 4" />
      <path d="m14 6 4 4" />
      <path d="M7 7a8 8 0 0 0-2 6" />
      <path d="M3 5a12 12 0 0 0-3 9" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H4a4 4 0 0 0 4 4" />
      <path d="M16 6h4a4 4 0 0 1-4 4" />
      <path d="M12 13v5" />
      <path d="M8 21h8" />
      <path d="M10 18h4" />
    </>
  ),
  code: (
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m14 4-4 16" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 20 7v6c0 5-3.4 7.8-8 9-4.6-1.2-8-4-8-9V7l8-4Z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  agile: (
    <>
      <path d="M4 12a8 8 0 0 1 13-6" />
      <path d="M17 3v5h-5" />
      <path d="M20 12a8 8 0 0 1-13 6" />
      <path d="M7 21v-5h5" />
    </>
  ),
  lifecycle: (
    <>
      <path d="M12 3v4" />
      <path d="M12 17v4" />
      <path d="M3 12h4" />
      <path d="M17 12h4" />
      <circle cx="12" cy="12" r="5" />
    </>
  ),
  risk: (
    <>
      <path d="M12 3 21 20H3L12 3Z" />
      <path d="M12 9v5" />
      <path d="M12 17h.01" />
    </>
  ),
  infrastructure: (
    <>
      <rect x="4" y="4" width="16" height="5" rx="1" />
      <rect x="4" y="15" width="16" height="5" rx="1" />
      <path d="M8 9v6" />
      <path d="M16 9v6" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="m7 15 4-4 3 3 5-7" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path d="M5 5v7c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
      <path d="M5 12v7c0 1.7 3.1 3 7 3s7-1.3 7-3v-7" />
    </>
  ),
  ai: (
    <>
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M4.9 4.9 7.7 7.7" />
      <path d="m16.3 16.3 2.8 2.8" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="m4.9 19.1 2.8-2.8" />
      <path d="m16.3 7.7 2.8-2.8" />
      <circle cx="12" cy="12" r="5" />
      <path d="M10 12h4" />
      <path d="M12 10v4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  document: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  language: (
    <>
      <path d="M4 5h9" />
      <path d="M9 3v2" />
      <path d="M6 9c1.4 2.2 3.4 3.8 6 4.8" />
      <path d="M12 5c-.8 3.3-2.8 6-6 8" />
      <path d="M13 21l5-11 5 11" />
      <path d="M15 17h6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a13.5 13.5 0 0 1 0 18" />
      <path d="M12 3a13.5 13.5 0 0 0 0 18" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.9 4.9 1.4 1.4" />
      <path d="m17.7 17.7 1.4 1.4" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.3 17.7-1.4 1.4" />
      <path d="m19.1 4.9-1.4 1.4" />
    </>
  ),
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 7 7 0 1 0 20 15.5Z" />,
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </>
  )
};

export const Icon = ({ name, size = 24, className = '', strokeWidth = 1.8 }) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name] || null}
    </svg>
  );
};
