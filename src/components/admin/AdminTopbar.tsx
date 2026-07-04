import React from 'react';
import { useStore } from '../../context/StoreContext';
import { User, Bell } from 'lucide-react';

interface AdminTopbarProps {
  title: string;
}

export const AdminTopbar: React.FC<AdminTopbarProps> = ({ title }) => {
  const { currentUser } = useStore();

  return (
    <header className="h-16 bg-white border-b border-gray-100 px-6 sm:px-8 flex items-center justify-between shrink-0">
      <h1 className="font-serif text-lg sm:text-xl font-bold text-gray-800">{title}</h1>
      
      <div className="flex items-center gap-4">
        {/* Simple Notification Indicator */}
        <button className="p-2 text-gray-400 hover:text-[#8B5E3C] transition-colors relative" title="Notifications">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User Badge */}
        <div className="flex items-center gap-2 border-l border-gray-100 pl-4">
          <div className="w-8 h-8 rounded-full bg-[#FFF8F0] text-[#8B5E3C] flex items-center justify-center font-bold text-xs shadow-sm">
            {currentUser?.name.charAt(0) || 'A'}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-gray-800 leading-none">{currentUser?.name || 'Administrator'}</p>
            <span className="text-[10px] text-gray-400 font-normal leading-none uppercase tracking-wider">Lead Artist</span>
          </div>
        </div>
      </div>
    </header>
  );
};
