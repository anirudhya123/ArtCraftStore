import React from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionPath?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionPath
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-[#FFF8F0]/30 rounded-2xl border border-dashed border-[#8B5E3C]/20 max-w-md mx-auto my-8">
      <div className="p-4 bg-[#FFF8F0] rounded-full text-[#8B5E3C] mb-4 shadow-sm">
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="font-serif text-xl font-medium text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 font-normal leading-relaxed mb-6">{description}</p>
      {actionLabel && actionPath && (
        <Link
          to={actionPath}
          className="inline-flex items-center justify-center px-6 py-2.5 bg-[#8B5E3C] text-white hover:bg-[#724C30] text-sm font-medium rounded-lg shadow-md transition-all duration-200"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
};
