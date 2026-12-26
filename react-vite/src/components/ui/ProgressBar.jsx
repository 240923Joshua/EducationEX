import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({ value = 0, color = 'bg-primary-500', label, showValue = true, size = 'md' }) {
  const heights = { sm: 'h-1', md: 'h-1.5', lg: 'h-2.5' };
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="space-y-1">
      {(label || showValue) && (
        <div className="flex justify-between items-center">
          {label && <span className="text-xs text-white/60">{label}</span>}
          {showValue && <span className="text-xs font-semibold text-white/80">{clamped}%</span>}
        </div>
      )}
      <div className={`w-full bg-white/10 rounded-full overflow-hidden ${heights[size]}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`${heights[size]} rounded-full ${color}`}
        />
      </div>
    </div>
  );
}
