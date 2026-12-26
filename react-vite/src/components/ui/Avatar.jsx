import React from 'react';
import { motion } from 'framer-motion';

export default function Avatar({ name = '', src, size = 'md', status }) {
  const sizes = { xs:'w-6 h-6 text-xs', sm:'w-8 h-8 text-xs', md:'w-10 h-10 text-sm', lg:'w-14 h-14 text-lg', xl:'w-20 h-20 text-2xl' };
  const statusSizes = { xs:'w-1.5 h-1.5', sm:'w-2 h-2', md:'w-2.5 h-2.5', lg:'w-3 h-3', xl:'w-4 h-4' };
  const statusColors = { online:'bg-emerald-400', offline:'bg-white/30', away:'bg-amber-400' };

  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const colors = ['bg-primary-600', 'bg-violet-600', 'bg-pink-600', 'bg-amber-600', 'bg-teal-600', 'bg-rose-600'];
  const colorIdx = name.charCodeAt(0) % colors.length;

  return (
    <div className="relative inline-flex shrink-0">
      {src ? (
        <img src={src} alt={name} className={`${sizes[size]} rounded-full object-cover ring-2 ring-white/10`} />
      ) : (
        <div className={`${sizes[size]} ${colors[colorIdx]} rounded-full flex items-center justify-center font-bold text-white ring-2 ring-white/10`}>
          {initials}
        </div>
      )}
      {status && (
        <span className={`absolute bottom-0 right-0 ${statusSizes[size]} ${statusColors[status]} rounded-full ring-2 ring-surface-900`} />
      )}
    </div>
  );
}
