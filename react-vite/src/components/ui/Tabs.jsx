import React from 'react';
import { motion } from 'framer-motion';

export default function Tabs({ tabs = [], activeTab, onChange }) {
  return (
    <div
      className="flex gap-1 p-1 rounded-xl"
      style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex-1 justify-center"
            style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
            onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)'; }}
            onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 rounded-lg"
                style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {Icon && <Icon size={15} />}
              {tab.label}
              {tab.count != null && (
                <span
                  className="text-xs px-1.5 py-0.5 rounded-full"
                  style={{
                    background: isActive ? 'rgba(99,102,241,0.25)' : 'var(--input-bg)',
                    color: isActive ? '#a5b4fc' : 'var(--text-muted)',
                  }}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
