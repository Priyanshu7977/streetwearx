import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors = {
    success: 'border-green-500 text-green-400',
    error: 'border-brand-red text-brand-red',
    info: 'border-brand-orange text-brand-orange',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 bg-brand-gray border-l-2 ${colors[type]} px-5 py-3 shadow-xl animate-slide-up`}>
      <p className="text-xs tracking-widest uppercase font-mono">{message}</p>
    </div>
  );
}
