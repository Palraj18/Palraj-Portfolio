import React from 'react';

const ICON_PROPS = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true,
};

export function SkillIcon({ iconKey, className = 'w-5 h-5' }) {
  switch (iconKey) {
    case 'javascript':
      return (
        <svg {...ICON_PROPS} className={className}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FACC15" fillOpacity="0.16" stroke="#FACC15" strokeWidth="1.5" />
          <path d="M10.5 14.5C10.5 16.2 9.6 17 8.1 17C7 17 6.3 16.5 6 15.8M13.5 15.8C14 16.6 14.9 17 16.1 17C17.4 17 18.2 16.3 18.2 15.3C18.2 14.3 17.5 13.8 16.1 13.4L15.4 13.2C14.3 12.9 13.8 12.4 13.8 11.6C13.8 10.6 14.6 9.9 15.9 9.9C16.9 9.9 17.6 10.3 18 11" stroke="#FACC15" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10.5 10V14.5" stroke="#FACC15" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg {...ICON_PROPS} className={className}>
          <circle cx="12" cy="12" r="2" fill="#22D3EE" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#22D3EE" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#22D3EE" strokeWidth="1.4" />
        </svg>
      );
    case 'html':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path d="M4 3L5.6 18.6L12 20.5L18.4 18.6L20 3H4Z" stroke="#FB923C" strokeWidth="1.5" strokeLinejoin="round" fill="#FB923C" fillOpacity="0.12" />
          <path d="M8.5 8H15.5L15 11.5H9L9.4 15L12 15.8L14.6 15L14.8 13.5" stroke="#FB923C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path d="M4 3L5.6 18.6L12 20.5L18.4 18.6L20 3H4Z" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" fill="#38BDF8" fillOpacity="0.12" />
          <path d="M8.5 8H15.5L12 11.5H15.2L14.7 15.2L12 16L9.3 15.2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path
            d="M12 6C9.3 6 7.6 7.3 7 10C7.9 8.7 9 8.2 10.2 8.5C11 8.7 11.6 9.3 12.2 10C13.2 11 14.4 12.2 17 12.2C19.7 12.2 21.4 10.9 22 8.2C21.1 9.5 20 10 18.8 9.7C18 9.5 17.4 8.9 16.8 8.2C15.8 7.2 14.6 6 12 6ZM7 12.2C4.3 12.2 2.6 13.5 2 16.2C2.9 14.9 4 14.4 5.2 14.7C6 14.9 6.6 15.5 7.2 16.2C8.2 17.2 9.4 18.4 12 18.4C14.7 18.4 16.4 17.1 17 14.4C16.1 15.7 15 16.2 13.8 15.9C13 15.7 12.4 15.1 11.8 14.4C10.8 13.4 9.6 12.2 7 12.2Z"
            stroke="#22D3EE"
            strokeWidth="1.4"
            strokeLinejoin="round"
            fill="#22D3EE"
            fillOpacity="0.14"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="#4ADE80" strokeWidth="1.5" fill="#4ADE80" fillOpacity="0.1" />
          <path d="M9.5 15V9L14.5 15V9" stroke="#4ADE80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg {...ICON_PROPS} className={className}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" stroke="#94A3B8" strokeWidth="1.5" fill="#94A3B8" fillOpacity="0.1" />
          <path d="M6.5 14.5L10.5 9.5M6.5 9.5L10.5 14.5M13.5 14.5L17.5 9.5M13.5 9.5L17.5 14.5" stroke="#F1F5F9" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'api':
      return (
        <svg {...ICON_PROPS} className={className}>
          <circle cx="5" cy="12" r="2.5" stroke="#22D3EE" strokeWidth="1.5" />
          <circle cx="19" cy="6.5" r="2.5" stroke="#8B5CF6" strokeWidth="1.5" />
          <circle cx="19" cy="17.5" r="2.5" stroke="#4ADE80" strokeWidth="1.5" />
          <path d="M7.4 11L16.6 7.4M7.4 13L16.6 16.6" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path d="M6 12H16V15C16 17.5 14 19 11 19C8 19 6 17.5 6 15V12Z" stroke="#FB923C" strokeWidth="1.5" fill="#FB923C" fillOpacity="0.1" />
          <path d="M16 13H17.8C19 13 19.8 13.8 19.8 14.8C19.8 15.8 19 16.6 17.8 16.6H15.8" stroke="#FB923C" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M9.5 8.5C9.5 7.2 11 6.8 11 5.5M13 8.5C13 7.2 14.5 6.8 14.5 5.5" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path d="M12 2.5C12 2.5 17.5 7.5 17.5 13C17.5 16.8 14.8 19.5 12 21.5C9.2 19.5 6.5 16.8 6.5 13C6.5 7.5 12 2.5 12 2.5Z" stroke="#4ADE80" strokeWidth="1.5" fill="#4ADE80" fillOpacity="0.12" />
          <path d="M12 8.5V21" stroke="#4ADE80" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg {...ICON_PROPS} className={className}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#38BDF8" strokeWidth="1.5" fill="#38BDF8" fillOpacity="0.12" />
          <path d="M4.5 6.5V17.5C4.5 19.2 7.9 20.5 12 20.5C16.1 20.5 19.5 19.2 19.5 17.5V6.5" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M4.5 12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );
    case 'git':
      return (
        <svg {...ICON_PROPS} className={className}>
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" stroke="#F97316" strokeWidth="1.5" fill="#F97316" fillOpacity="0.1" />
          <circle cx="12" cy="8.5" r="1.4" fill="#F97316" />
          <circle cx="12" cy="15.5" r="1.4" fill="#F97316" />
          <circle cx="15.2" cy="12" r="1.4" fill="#F97316" />
          <path d="M12 9.9V14.1M12 10.5L14.2 11.6" stroke="#F97316" strokeWidth="1.4" />
        </svg>
      );
    case 'github':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path
            d="M12 2.8C6.9 2.8 2.8 6.9 2.8 12C2.8 16.1 5.4 19.5 9.1 20.7C9.6 20.8 9.8 20.5 9.8 20.2V18.4C7.2 19 6.7 17.2 6.7 17.2C6.3 16.1 5.7 15.8 5.7 15.8C4.8 15.2 5.8 15.2 5.8 15.2C6.8 15.3 7.3 16.2 7.3 16.2C8.1 17.7 9.5 17.3 9.9 17C10 16.4 10.3 15.9 10.6 15.6C8.5 15.4 6.3 14.6 6.3 11C6.3 10 6.7 9.1 7.3 8.5C7.2 8.2 6.9 7.2 7.4 5.9C7.4 5.9 8.2 5.6 9.8 6.7C10.5 6.5 11.2 6.4 12 6.4C12.8 6.4 13.5 6.5 14.2 6.7C15.8 5.6 16.6 5.9 16.6 5.9C17.1 7.2 16.8 8.2 16.7 8.5C17.3 9.1 17.7 10 17.7 11C17.7 14.6 15.5 15.4 13.4 15.6C13.7 15.9 14.1 16.6 14.1 17.6V20.2C14.1 20.5 14.3 20.8 14.8 20.7C18.5 19.5 21.2 16.1 21.2 12C21.2 6.9 17.1 2.8 12 2.8Z"
            stroke="#F1F5F9"
            strokeWidth="1.4"
            fill="#F1F5F9"
            fillOpacity="0.12"
          />
        </svg>
      );
    case 'docker':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path d="M3 13.5H19.5C20.5 13.5 21.2 12.6 21 11.6C20.8 10.6 19.6 10.3 19 10.8M4 13.5C4 17 6.8 19.5 11.5 19.5C16.2 19.5 19.3 17.1 20 13.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="6" y="10" width="2.6" height="2.4" stroke="#38BDF8" strokeWidth="1.3" />
          <rect x="9.5" y="10" width="2.6" height="2.4" stroke="#38BDF8" strokeWidth="1.3" />
          <rect x="13" y="10" width="2.6" height="2.4" stroke="#38BDF8" strokeWidth="1.3" />
          <rect x="9.5" y="6.8" width="2.6" height="2.4" stroke="#38BDF8" strokeWidth="1.3" />
        </svg>
      );
    case 'supabase':
      return (
        <svg {...ICON_PROPS} className={className}>
          <path
            d="M13.2 21.1C12.7 21.7 11.6 21.4 11.6 20.6V13.5H5.8C4.9 13.5 4.4 12.4 5 11.7L11.8 2.9C12.3 2.3 13.4 2.6 13.4 3.4V10.5H19.2C20.1 10.5 20.6 11.6 20 12.3L13.2 21.1Z"
            stroke="#4ADE80"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="#4ADE80"
            fillOpacity="0.14"
          />
        </svg>
      );
    default:
      return (
        <svg {...ICON_PROPS} className={className}>
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );
  }
}
