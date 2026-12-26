import React from 'react';

export default function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`glass-card ${hover ? 'hover:border-[var(--border-strong)]' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
