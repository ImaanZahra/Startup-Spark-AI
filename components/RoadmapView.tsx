import React, { useState } from 'react';
import { StartupIdea } from '../types';
import { Loader } from './Loader';
import { ErrorDisplay } from './ErrorDisplay';
import { ChatInterface } from './ChatInterface';

interface RoadmapViewProps {
  idea: StartupIdea;
  roadmap: string | null;
  isLoading: boolean;
  error: string | null;
  onBack: () => void;
}

const renderFormattedRoadmap = (text: string) => {
  const lines = text.split('\n');
  return lines.map((line, index) => {
    const trimmedLine = line.trim();
    // Phase headings
    if (/^Phase \d+:/i.test(trimmedLine)) {
      return <h3 key={index} className="text-xl font-bold text-indigo-300 mt-6 mb-3">{trimmedLine}</h3>;
    }
    // Subheadings
    if (trimmedLine.endsWith(':') && trimmedLine.length < 100) {
      return <h4 key={index} className="text-lg font-semibold text-cyan-300 mt-4 mb-2">{trimmedLine}</h4>;
    }
    // Unordered list items
    if (/^(\s*-\s+|\s*\*\s+)/.test(line)) {
      return (
        <p key={index} className="ml-4 pl-4 text-slate-300 relative before:content-['•'] before:absolute before:left-0 before:text-indigo-400">
          {line.replace(/^(\s*-\s+|\s*\*\s+)/, '')}
        </p>
      );
    }
    // Numbered list items
    if (/^\s*\d+\.\s+/.test(line)) {
        return <p key={index} className="ml-4 pl-4">{line.trim()}</p>;
    }
    // Regular paragraphs
    if (trimmedLine) {
      return <p key={index} className="text-slate-300 mb-2 leading-relaxed">{trimmedLine}</p>;
    }
    return null; // Don't render empty lines
  });
};


export const RoadmapView: React.FC<RoadmapViewProps> = ({ idea, roadmap, isLoading, error, onBack }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">
      <header className="w-full text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">{idea.name}</h2>
        <p className="mt-2 text-lg text-indigo-300">Your Personal Startup Roadmap</p>
      </header>
      
      <div className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 sm:p-8">
        {isLoading && <Loader />}
        {error && !isLoading && <ErrorDisplay message={error} />}
        {roadmap && !isLoading && !error && (
          <div className="max-w-none text-slate-300">
            {renderFormattedRoadmap(roadmap)}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 mt-8">
        <button
          onClick={onBack}
          className="inline-flex items-center px-6 py-3 bg-slate-700 border border-transparent rounded-full font-semibold text-white hover:bg-slate-600 transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to Ideas
        </button>
         <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="inline-flex items-center px-6 py-3 bg-indigo-600 border border-transparent rounded-full font-semibold text-white hover:bg-indigo-700 transition-all duration-300 ease-in-out shadow-lg shadow-indigo-500/30 transform hover:scale-105"
            aria-expanded={isChatOpen}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
            </svg>
            {isChatOpen ? 'Close Mentor Chat' : 'Ask AI Mentor'}
          </button>
      </div>

      {isChatOpen && (
        <div className="w-full mt-8">
            <ChatInterface idea={idea} />
        </div>
      )}
    </div>
  );
};
