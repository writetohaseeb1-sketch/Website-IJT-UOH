import React, { useState } from 'react';

export default function IJTLogo({ className = "w-12 h-12" }) {
  const [error, setError] = useState(false);

  if (error) {
    // Beautiful SVG rendering of the official IJT Blue Shield Emblem with Crescent Moon & Star
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" rx="20" fill="#0F172A" />
        {/* Shield Border */}
        <path d="M50 12 C70 12, 85 18, 85 38 C85 65, 50 88, 50 88 C50 88, 15 65, 15 38 C15 18, 30 12, 50 12 Z" fill="#0284C7" stroke="#38BDF8" strokeWidth="3" />
        <path d="M50 16 C66 16, 79 21, 79 38 C79 61, 50 82, 50 82 C50 82, 21 61, 21 38 C21 21, 34 16, 50 16 Z" fill="#0F172A" />
        {/* Crescent Moon & Star */}
        <path d="M58 30 C51 30 45 36 45 44 C45 52 51 58 58 58 C54 58 48 54 48 44 C48 34 54 30 58 30 Z" fill="#38BDF8" />
        <polygon points="62,35 64,40 69,40 65,43 67,48 62,45 57,48 59,43 55,40 60,40" fill="#38BDF8" />
        {/* Flag Red Green Accents */}
        <path d="M30 45 L42 40 L42 60 L30 65 Z" fill="#16A34A" />
        <path d="M30 40 L42 35 L42 40 L30 45 Z" fill="#DC2626" />
      </svg>
    );
  }

  return (
    <img
      src="/logo-ijt.jpg"
      alt="Islami Jamiat-e-Talaba Emblem"
      className={`${className} object-contain rounded-lg bg-white p-1 border-2 border-brand-gold shadow-md`}
      onError={() => setError(true)}
    />
  );
}
