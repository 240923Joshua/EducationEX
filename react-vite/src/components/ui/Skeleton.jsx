import React from 'react';

export default function Skeleton({ variant = 'text', rows = 3, className = '' }) {
  const base = 'bg-white/8 animate-pulse rounded';

  if (variant === 'avatar') return <div className={`${base} rounded-full w-10 h-10 ${className}`} />;

  if (variant === 'card') return (
    <div className={`bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 ${className}`}>
      <div className="flex items-center gap-3">
        <div className={`${base} rounded-full w-10 h-10`} />
        <div className="space-y-2 flex-1">
          <div className={`${base} h-3 w-2/3`} />
          <div className={`${base} h-2.5 w-1/2`} />
        </div>
      </div>
      <div className={`${base} h-24 w-full rounded-xl`} />
      <div className="space-y-2">
        <div className={`${base} h-3 w-full`} />
        <div className={`${base} h-3 w-4/5`} />
      </div>
    </div>
  );

  if (variant === 'table') return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4">
          <div className={`${base} h-10 w-10 rounded-full shrink-0`} />
          <div className={`${base} h-10 flex-1 rounded-xl`} />
          <div className={`${base} h-10 w-24 rounded-xl`} />
          <div className={`${base} h-10 w-16 rounded-xl`} />
        </div>
      ))}
    </div>
  );

  return (
    <div className={`space-y-2.5 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className={`${base} h-3 rounded-full`} style={{ width: `${100 - (i % 3) * 15}%` }} />
      ))}
    </div>
  );
}
