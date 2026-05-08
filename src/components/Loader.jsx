import React from 'react';

export function Loader({ size = 'md', text = '' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizes[size]} border-2 border-brand-gray-border border-t-brand-red animate-spin`} />
      {text && <p className="text-xs tracking-widest uppercase text-brand-muted font-mono">{text}</p>}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Loader size="lg" text="Loading..." />
    </div>
  );
}

export function FullScreenLoader() {
  return (
    <div className="fixed inset-0 bg-brand-dark z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="font-display text-4xl tracking-widest text-white">STREETWEARX</div>
        <Loader size="md" />
      </div>
    </div>
  );
}
