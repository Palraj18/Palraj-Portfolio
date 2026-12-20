import React from 'react';

export const TECH_BALLS = [
  {
    id: 'react',
    name: 'React.js',
    radius: 44,
    light: '#67E8F9',
    mid: '#06B6D4',
    dark: '#0E4C67',
    glow: 'rgba(34, 211, 238, 0.48)',
    darkText: false,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    radius: 42,
    light: '#FEF08A',
    mid: '#EAB308',
    dark: '#713F12',
    glow: 'rgba(250, 204, 21, 0.45)',
    darkText: true,
  },
  {
    id: 'html5',
    name: 'HTML5',
    radius: 39,
    light: '#FDBA74',
    mid: '#EA580C',
    dark: '#7C2D12',
    glow: 'rgba(249, 115, 22, 0.45)',
    darkText: false,
  },
  {
    id: 'css3',
    name: 'CSS3',
    radius: 39,
    light: '#7DD3FC',
    mid: '#2563EB',
    dark: '#1E3A8A',
    glow: 'rgba(56, 189, 248, 0.45)',
    darkText: false,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    radius: 43,
    light: '#86EFAC',
    mid: '#16A34A',
    dark: '#14532D',
    glow: 'rgba(74, 222, 128, 0.45)',
    darkText: false,
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    radius: 40,
    light: '#6EE7B7',
    mid: '#059669',
    dark: '#064E3B',
    glow: 'rgba(16, 185, 129, 0.45)',
    darkText: false,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    radius: 38,
    light: '#7DD3FC',
    mid: '#0284C7',
    dark: '#0C4A6E',
    glow: 'rgba(2, 132, 199, 0.45)',
    darkText: false,
  },
  {
    id: 'git',
    name: 'Git',
    radius: 36,
    light: '#FCA5A5',
    mid: '#DC2626',
    dark: '#7F1D1D',
    glow: 'rgba(239, 68, 68, 0.45)',
    darkText: false,
  },
  {
    id: 'github',
    name: 'GitHub',
    radius: 39,
    light: '#C4B5FD',
    mid: '#6D28D9',
    dark: '#2E1065',
    glow: 'rgba(139, 92, 246, 0.48)',
    darkText: false,
  },
  {
    id: 'express',
    name: 'Express.js',
    radius: 37,
    light: '#CBD5E1',
    mid: '#475569',
    dark: '#0F172A',
    glow: 'rgba(148, 163, 184, 0.4)',
    darkText: false,
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    radius: 41,
    light: '#5EEAD4',
    mid: '#0D9488',
    dark: '#134E4A',
    glow: 'rgba(45, 212, 191, 0.45)',
    darkText: false,
  },
  {
    id: 'java',
    name: 'Java',
    radius: 40,
    light: '#FDA4AF',
    mid: '#E11D48',
    dark: '#881337',
    glow: 'rgba(244, 63, 94, 0.45)',
    darkText: false,
  },
];

function TechLogo({ id, darkText }) {
  const stroke = darkText ? '#090C15' : '#F8FAFC';
  const accent = darkText ? '#1E293B' : '#FFFFFF';

  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill={accent} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke={stroke} strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke={stroke} strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke={stroke} strokeWidth="1.7" />
          <path d="M10 10V15.2C10 16.5 9.2 17.2 8 17.2C7.1 17.2 6.5 16.8 6.2 16.1" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M13.5 15.8C14 16.7 14.8 17.2 16 17.2C17.3 17.2 18.1 16.5 18.1 15.5C18.1 14.5 17.4 14 16 13.6L15.3 13.4C14.2 13.1 13.7 12.6 13.7 11.8C13.7 10.8 14.5 10.1 15.8 10.1C16.8 10.1 17.5 10.5 17.9 11.2" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <path d="M4.5 3.5L6 18.5L12 20.5L18 18.5L19.5 3.5H4.5Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 8H15.5L15.1 11.3H8.9L9.3 15L12 15.8L14.7 15L14.9 13.2" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <path d="M4.5 3.5L6 18.5L12 20.5L18 18.5L19.5 3.5H4.5Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.2 8H15.8L12 11.4H15.2L14.7 15.1L12 16L9.3 15.1" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <path d="M12 2.8L19.8 7.3V16.7L12 21.2L4.2 16.7V7.3L12 2.8Z" stroke={stroke} strokeWidth="1.6" />
          <path d="M9.5 15V9L14.5 15V9" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <path d="M12 2.5C12 2.5 17.5 7.4 17.5 12.8C17.5 16.6 14.8 19.3 12 21.2C9.2 19.3 6.5 16.6 6.5 12.8C6.5 7.4 12 2.5 12 2.5Z" stroke={stroke} strokeWidth="1.6" />
          <path d="M12 8.5V21" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke={stroke} strokeWidth="1.6" />
          <path d="M4.5 6.5V17.5C4.5 19.2 7.9 20.5 12 20.5C16.1 20.5 19.5 19.2 19.5 17.5V6.5" stroke={stroke} strokeWidth="1.6" />
          <path d="M4.5 12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="3" transform="rotate(45 12 12)" stroke={stroke} strokeWidth="1.6" />
          <circle cx="12" cy="8.6" r="1.4" fill={accent} />
          <circle cx="12" cy="15.4" r="1.4" fill={accent} />
          <circle cx="15.2" cy="12" r="1.4" fill={accent} />
          <path d="M12 9.8V14.2M12 10.6L14.2 11.6" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <path
            d="M12 3C7 3 3 7 3 12C3 16 5.6 19.4 9.2 20.6C9.6 20.7 9.8 20.4 9.8 20.1V18.3C7.2 18.9 6.7 17.2 6.7 17.2C6.3 16.1 5.7 15.8 5.7 15.8C4.8 15.2 5.8 15.2 5.8 15.2C6.8 15.3 7.3 16.2 7.3 16.2C8.1 17.6 9.5 17.2 9.9 17C10 16.4 10.3 15.9 10.6 15.6C8.5 15.4 6.3 14.6 6.3 11C6.3 10 6.7 9.1 7.3 8.5C7.2 8.2 6.9 7.2 7.4 5.9C7.4 5.9 8.2 5.6 9.8 6.7C10.5 6.5 11.2 6.4 12 6.4C12.8 6.4 13.5 6.5 14.2 6.7C15.8 5.6 16.6 5.9 16.6 5.9C17.1 7.2 16.8 8.2 16.7 8.5C17.3 9.1 17.7 10 17.7 11C17.7 14.6 15.5 15.4 13.4 15.6C13.7 15.9 14.1 16.6 14.1 17.6V20.1C14.1 20.4 14.3 20.7 14.8 20.6C18.4 19.4 21 16 21 12C21 7 17 3 12 3Z"
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-6 sm:w-6" fill="none" aria-hidden="true">
          <path d="M5 8.5H12M5 12H10.5M5 15.5H12" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M14 9.5L19 15.5M19 9.5L14 15.5" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <path
            d="M12 6C9.3 6 7.6 7.3 7 10C7.9 8.7 9 8.2 10.2 8.5C11 8.7 11.6 9.3 12.2 10C13.2 11 14.4 12.2 17 12.2C19.7 12.2 21.4 10.9 22 8.2C21.1 9.5 20 10 18.8 9.7C18 9.5 17.4 8.9 16.8 8.2C15.8 7.2 14.6 6 12 6ZM7 12.2C4.3 12.2 2.6 13.5 2 16.2C2.9 14.9 4 14.4 5.2 14.7C6 14.9 6.6 15.5 7.2 16.2C8.2 17.2 9.4 18.4 12 18.4C14.7 18.4 16.4 17.1 17 14.4C16.1 15.7 15 16.2 13.8 15.9C13 15.7 12.4 15.1 11.8 14.4C10.8 13.4 9.6 12.2 7 12.2Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true">
          <path d="M6.5 12H15.5V15C15.5 17.4 13.7 19 11 19C8.3 19 6.5 17.4 6.5 15V12Z" stroke={stroke} strokeWidth="1.6" />
          <path d="M15.5 13H17.3C18.5 13 19.3 13.7 19.3 14.7C19.3 15.7 18.5 16.4 17.3 16.4H15.4" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9.5 8.5C9.5 7.3 11 6.9 11 5.6M13 8.5C13 7.3 14.5 6.9 14.5 5.6" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export const TechnologyBall = React.forwardRef(function TechnologyBall(
  { ball, diameter, onAnimationEnd },
  ref
) {
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`${ball.name} interactive technology sphere`}
      className="tech-ball-node"
      style={{
        width: `${diameter}px`,
        height: `${diameter}px`,
      }}
    >
      <div
        className="tech-ball-sphere"
        onAnimationEnd={onAnimationEnd}
        style={{
          '--ball-light': ball.light,
          '--ball-mid': ball.mid,
          '--ball-dark': ball.dark,
          '--ball-glow': ball.glow,
        }}
      >
        <div aria-hidden="true" className="tech-ball-gloss" />
        <div aria-hidden="true" className="tech-ball-glint" />
        <div aria-hidden="true" className="tech-ball-caustic" />

        <div className="tech-ball-content" data-ball-content>
          <div className="tech-ball-icon">
            <TechLogo id={ball.id} darkText={ball.darkText} />
          </div>
          <span
            className={`tech-ball-label ${
              ball.darkText ? 'tech-ball-label--dark' : ''
            }`}
          >
            {ball.name}
          </span>
        </div>
      </div>
    </div>
  );
});
