
import React from 'react';
import { StartupIdea } from '../types';

interface IdeaCardProps {
  idea: StartupIdea;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

const icons = [
  // Icon 1
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>,
  // Icon 2
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-1.718-.69-3.325-1.838-4.473A4.5 4.5 0 009 0H6a4.5 4.5 0 00-4.5 4.5v3a4.5 4.5 0 004.5 4.5h3a4.5 4.5 0 004.472-4.162M14.25 6.087a4.5 4.5 0 014.271 4.162l.257 1.028a2.25 2.25 0 01-1.37 2.658l-2.885.962a2.25 2.25 0 00-1.37 2.658l.257 1.028a4.5 4.5 0 01-4.27 4.162H9.75a4.5 4.5 0 01-4.5-4.5v-3a4.5 4.5 0 014.5-4.5h3.028a4.5 4.5 0 014.222 2.913z" />
  </svg>,
  // Icon 3
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 15 7.5 7.5 0 000-15zM21 21L15.75 15.75" />
  </svg>
];

const gradientClasses = [
  'from-purple-500 to-indigo-500',
  'from-cyan-500 to-blue-500',
  'from-emerald-500 to-teal-500',
];

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, index, isSelected, onClick }) => {
  const animationDelay = `${index * 100}ms`;
  
  const borderClass = isSelected ? 'border-indigo-500 ring-2 ring-indigo-500/50' : 'border-slate-700 hover:border-indigo-500';
  const scaleClass = isSelected ? 'scale-105' : 'hover:scale-105';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left bg-slate-800/50 backdrop-blur-sm border rounded-xl p-6 flex flex-col gap-4 animate-fade-in-up transition-all duration-300 ${borderClass} ${scaleClass}`}
      style={{ animationDelay }}
      aria-pressed={isSelected}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white bg-gradient-to-br ${gradientClasses[index % gradientClasses.length]}`}>
          {icons[index % icons.length]}
        </div>
        <h2 className="text-xl font-bold text-slate-100">{idea.name}</h2>
      </div>
      
      <div>
        <h3 className="font-semibold text-sm uppercase tracking-wider text-indigo-400 mb-1">Problem</h3>
        <p className="text-slate-300 text-sm leading-relaxed">{idea.problem}</p>
      </div>
      
      <div>
        <h3 className="font-semibold text-sm uppercase tracking-wider text-cyan-400 mb-1">Solution</h3>
        <p className="text-slate-300 text-sm leading-relaxed">{idea.solution}</p>
      </div>

      <div>
        <h3 className="font-semibold text-sm uppercase tracking-wider text-emerald-400 mb-1">Monetization</h3>
        <p className="text-slate-300 text-sm leading-relaxed">{idea.monetization}</p>
      </div>
    </button>
  );
};
