
import React from 'react';

export const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center gap-4">
     <div className="w-16 h-16 border-4 border-slate-600 border-t-indigo-400 rounded-full animate-spin"></div>
     <p className="text-slate-300 font-medium">Generating brilliant ideas...</p>
  </div>
);
