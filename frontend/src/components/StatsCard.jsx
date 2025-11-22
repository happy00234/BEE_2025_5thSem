import React from 'react';

export default function StatsCard({ icon: Icon, label, value, color, trend }) {
  return (
    <div className="card-compact group hover:scale-105 transition-transform duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className={`p-3 rounded-xl ${color} shadow-lg group-hover:scale-110 transition-transform`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wide">{label}</p>
          </div>
          <p className="stat-value">
            {value?.toLocaleString() || 0}
          </p>
          {trend && (
            <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
              <span>↗</span> {trend}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
