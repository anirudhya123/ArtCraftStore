import React from 'react';
import { LucideIcon } from 'lucide-react';

interface AdminStatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: {
    type: 'up' | 'down';
    label: string;
  };
}

export const AdminStatsCard: React.FC<AdminStatsCardProps> = ({
  title,
  value,
  icon: Icon,
  description,
  trend
}) => {
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between">
      <div className="space-y-1">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</span>
        <h3 className="font-serif text-2xl font-bold text-gray-800">{value}</h3>
        {description && <p className="text-xs text-gray-400 font-normal">{description}</p>}
        {trend && (
          <div className="flex items-center gap-1 mt-2">
            <span
              className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                trend.type === 'up' ? 'bg-[#6B8E7D]/10 text-[#6B8E7D]' : 'bg-red-50 text-red-500'
              }`}
            >
              {trend.type === 'up' ? '↑' : '↓'} {trend.label}
            </span>
            <span className="text-[10px] text-gray-400">vs last month</span>
          </div>
        )}
      </div>

      <div className="p-3 bg-[#FFF8F0] rounded-xl text-[#8B5E3C]">
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
};
