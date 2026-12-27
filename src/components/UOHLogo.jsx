import React, { useState } from 'react';

export default function UOHLogo({ className = "w-6 h-6" }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#064E3B" stroke="#D4AF37" strokeWidth="4" />
        <circle cx="50" cy="50" r="38" fill="#0B6E4F" />
        <path d="M50 25 L65 35 L65 55 L50 65 L35 55 L35 35 Z" fill="#D4AF37" />
        <text x="50" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontStyle="bold" fontFamily="sans-serif">UOH</text>
      </svg>
    );
  }

  return (
    <img
      src="/logo-uoh.jpg"
      alt="University of Haripur Emblem"
      className={`${className} object-cover rounded-full border-2 border-white shadow`}
      onError={() => setError(true)}
    />
  );
}
