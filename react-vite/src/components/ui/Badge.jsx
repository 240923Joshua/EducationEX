import React from 'react';

const VARIANTS = {
  primary: 'bg-primary-500/20 text-primary-300 border border-primary-500/30',
  success: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  warning: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  danger:  'bg-rose-500/20 text-rose-300 border border-rose-500/30',
  gray:    'bg-white/10 text-white/60 border border-white/10',
  blue:    'bg-blue-500/20 text-blue-300 border border-blue-500/30',
  purple:  'bg-violet-500/20 text-violet-300 border border-violet-500/30',
};

const SIZES = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-xs',
};

export default function Badge({ children, variant = 'gray', size = 'md', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-semibold ${VARIANTS[variant]} ${SIZES[size]} ${className}`}>
      {children}
    </span>
  );
}
