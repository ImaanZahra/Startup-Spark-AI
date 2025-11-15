
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => (
  <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative text-center max-w-md">
    <strong className="font-bold block">Oops! Something went wrong.</strong>
    <span className="block sm:inline mt-1">{message}</span>
  </div>
);
