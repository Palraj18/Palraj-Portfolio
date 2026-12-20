import React from 'react';

export function Monogram({ size = 36, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pt-monogram-grad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="10"
        fill="#0B0F19"
        stroke="url(#pt-monogram-grad)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M12 34V14H20.5C24.5 14 27 16.3 27 19.9C27 23.6 24.5 25.9 20.5 25.9H16V34H12ZM16 22.5H20.1C21.9 22.5 23 21.5 23 19.9C23 18.3 21.9 17.4 20.1 17.4H16V22.5Z"
        fill="#F1F5F9"
      />
      <path
        d="M27.5 14H39V17.4H35.1V34H31.3V17.4H27.5V14Z"
        fill="url(#pt-monogram-grad)"
      />
      <circle cx="38" cy="33.5" r="2" fill="#4ADE80" />
    </svg>
  );
}
