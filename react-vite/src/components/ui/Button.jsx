import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:   'bg-primary-500 hover:bg-primary-600 text-white focus:ring-primary-500/30',
  secondary: 'btn-secondary',
  accent:    'bg-accent-600 hover:bg-accent-500 text-white focus:ring-accent-500/30',
  danger:    'bg-rose-600 hover:bg-rose-700 text-white focus:ring-rose-500/30',
  ghost:     'text-primary-600 dark:text-primary-400 hover:bg-[var(--bg-subtle)] focus:ring-primary-500/20',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-xs rounded-[4px]',
  md: 'px-4 py-2 text-sm rounded-[4px]',
  lg: 'px-6 py-2.5 text-base rounded-[4px]',
};

export default function Button({
  children, variant = 'primary', size = 'md', isLoading = false,
  disabled = false, icon, onClick, className = '', type = 'button'
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-150
        focus:outline-none focus:ring-2 focus:ring-offset-1
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANTS[variant] || VARIANTS.primary}
        ${SIZES[size]} ${className}`}
    >
      {isLoading ? <Loader2 size={16} className="animate-spin" /> : icon}
      {children}
    </button>
  );
}
