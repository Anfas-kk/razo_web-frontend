import React from 'react';

export default function LoadingSpinner({ size = 24, label = 'Loading', className = '' }) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 rounded-full border-2 border-[#E5C99B]/20 border-t-[#E5C99B] animate-spin ${className}`}
    />
  );
}
