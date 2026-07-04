import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          let bgColor = 'bg-white text-[#2E2E2E] border-l-4 border-[#8B5E3C]';
          let icon = <Info className="w-5 h-5 text-[#8B5E3C]" />;

          if (toast.type === 'success') {
            bgColor = 'bg-white text-[#2E2E2E] border-l-4 border-[#6B8E7D]';
            icon = <CheckCircle className="w-5 h-5 text-[#6B8E7D]" />;
          } else if (toast.type === 'error') {
            bgColor = 'bg-white text-[#2E2E2E] border-l-4 border-red-500';
            icon = <AlertCircle className="w-5 h-5 text-red-500" />;
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-lg shadow-xl ${bgColor} text-sm font-medium`}
            >
              <div className="shrink-0 mt-0.5">{icon}</div>
              <div className="flex-1 text-[#2E2E2E] leading-snug">{toast.message}</div>
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
