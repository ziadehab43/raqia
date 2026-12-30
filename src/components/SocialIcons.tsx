import React from 'react';

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.99a6.34 6.34 0 0 0-.96-.08A6.33 6.33 0 0 0 3 15.24a6.33 6.33 0 0 0 6.33 6.33 6.33 6.33 0 0 0 6.34-6.33V8.76a8.27 8.27 0 0 0 4.81 1.54V6.85a4.82 4.82 0 0 1-.89-.16Z" />
  </svg>
);
