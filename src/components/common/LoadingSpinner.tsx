import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-[50vh]">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-[#8B5E3C]/15 animate-spin"></div>
        <div className="absolute top-0 left-0 w-12 h-12 rounded-full border-4 border-t-[#8B5E3C] border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
      </div>
      <p className="mt-4 font-serif text-sm italic text-[#8B5E3C]/80">Loading beautiful crafts...</p>
    </div>
  );
};
