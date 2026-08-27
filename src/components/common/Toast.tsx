import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4">
      {toasts.map((toast) => {
        let borderColor = 'border-electric-blue shadow-neon-blue';
        let icon = <CheckCircle2 className="w-5 h-5 text-electric-blue flex-shrink-0" />;
        
        if (toast.type === 'error') {
          borderColor = 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]';
          icon = <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />;
        } else if (toast.type === 'warning') {
          borderColor = 'border-bright-yellow shadow-neon-yellow';
          icon = <AlertTriangle className="w-5 h-5 text-bright-yellow flex-shrink-0" />;
        } else if (toast.type === 'info') {
          borderColor = 'border-cyan-400 shadow-neon-blue-sm';
          icon = <Info className="w-5 h-5 text-cyan-400 flex-shrink-0" />;
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto bg-[#0A0B0E]/95 backdrop-blur-xl border ${borderColor} rounded-2xl p-4 flex items-start gap-3 transition-all transform translate-y-0 opacity-100 duration-300`}
          >
            {icon}
            <div className="flex-1 pr-2">
              <h4 className="text-sm font-bold text-white tracking-wide">{toast.title}</h4>
              <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
