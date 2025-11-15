
import React, { useState, useCallback } from 'react';
import { StartupIdea } from './types';
import { generateStartupIdeas, generateStartupRoadmap } from './services/geminiService';
import { IdeaCard } from './components/IdeaCard';
import { Loader } from './components/Loader';
import { ErrorDisplay } from './components/ErrorDisplay';
import { RoadmapView } from './components/RoadmapView';
import { ChatInterface } from './components/ChatInterface';

const App: React.FC = () => {
  const [ideas, setIdeas] = useState<StartupIdea[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [industry, setIndustry] = useState<string>('');
  const [isGeneralChatOpen, setIsGeneralChatOpen] = useState(false);

  // State for roadmap functionality
  const [selectedIdea, setSelectedIdea] = useState<StartupIdea | null>(null);
  const [roadmap, setRoadmap] = useState<string | null>(null);
  const [isRoadmapLoading, setIsRoadmapLoading] = useState<boolean>(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  const fetchIdeas = useCallback(async () => {
    if (!industry.trim() || isLoading) {
      return;
    }
    setSelectedIdea(null);
    setRoadmap(null);
    setIsLoading(true);
    setError(null);
    try {
      const newIdeas = await generateStartupIdeas(industry);
      setIdeas(newIdeas);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [industry, isLoading]);

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    fetchIdeas();
  };
  
  const handleSelectIdea = useCallback(async (idea: StartupIdea) => {
    if (selectedIdea?.name === idea.name) {
      return;
    }

    setSelectedIdea(idea);
    setIsRoadmapLoading(true);
    setRoadmapError(null);
    setRoadmap(null);

    try {
      const newRoadmap = await generateStartupRoadmap(idea);
      setRoadmap(newRoadmap);
    } catch (err) {
      setRoadmapError(err instanceof Error ? err.message : 'An unknown error occurred while generating the roadmap.');
    } finally {
      setIsRoadmapLoading(false);
    }
  }, [selectedIdea]);

  const handleBackToIdeas = () => {
    setSelectedIdea(null);
    setRoadmap(null);
    setRoadmapError(null);
  };

  const InitialState = () => (
    <div className="text-center">
      <div className="mx-auto bg-slate-800 rounded-full p-4 w-24 h-24 flex items-center justify-center border-2 border-slate-700">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-indigo-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a7.5 7.5 0 0 1-7.5 0c-1.451.982-2.867 1.95-4.512 2.924a.75.75 0 0 1-1.06-.022L3.31 16.03a.75.75 0 0 1 .021-1.06l2.923-4.512A7.5 7.5 0 0 1 7.5 3.75m12 12.75a7.5 7.5 0 0 0-7.5 0c1.451.982 2.867 1.95 4.512 2.924a.75.75 0 0 0 1.06-.022l2.16-3.32a.75.75 0 0 0-.021-1.06l-2.923-4.512a7.5 7.5 0 0 0-3.286-2.07M7.5 3.75a7.5 7.5 0 0 0-3.286 2.07L1.29 10.439a.75.75 0 0 0-.021 1.06l2.16 3.32a.75.75 0 0 0 1.06.022l4.512-2.924A7.5 7.5 0 0 0 7.5 3.75Z" />
        </svg>
      </div>
      <h2 className="mt-6 text-2xl font-bold text-slate-100">Ready to build the future?</h2>
      <p className="mt-2 text-slate-400">Enter an industry below and let AI spark your next big idea.</p>
    </div>
  );
  
  const IdeasView = () => (
    <div className="w-full animate-fade-in-up">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map((idea, index) => (
          <IdeaCard 
            key={index} 
            idea={idea} 
            index={index} 
            isSelected={selectedIdea?.name === idea.name}
            onClick={() => handleSelectIdea(idea)}
          />
        ))}
      </div>
      <div className="text-center mt-12 space-y-4">
        {error && <div className="flex justify-center"><ErrorDisplay message={error} /></div>}
        <button
          onClick={fetchIdeas}
          disabled={isLoading}
          className="inline-flex items-center justify-center px-6 py-3 bg-slate-700/50 border border-slate-600 rounded-full font-semibold text-white hover:bg-slate-700 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-all duration-300 ease-in-out"
        >
          {isLoading ? 'Sparking...' : 'Generate More Ideas'}
          {!isLoading && (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 11.667 0l3.181-3.183m-4.991-2.691v4.992h-4.992m0 0-3.181-3.183a8.25 8.25 0 0 1 11.667 0l3.181 3.183" />
            </svg>
           )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="min-h-screen bg-slate-900 flex flex-col items-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-4xl mx-auto flex flex-col flex-grow">
          <header className="text-center my-8 md:my-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
              Startup Spark
            </h1>
            <p className="mt-4 text-lg text-slate-300">Your AI-powered launchpad for revolutionary startup ideas.</p>
          </header>

          <main className="flex-grow flex flex-col items-center justify-center">
            {selectedIdea ? (
              <RoadmapView
                idea={selectedIdea}
                roadmap={roadmap}
                isLoading={isRoadmapLoading}
                error={roadmapError}
                onBack={handleBackToIdeas}
              />
            ) : isLoading && ideas.length === 0 ? (
              <Loader />
            ) : !isLoading && error && ideas.length === 0 ? (
              <ErrorDisplay message={error} />
            ) : ideas.length > 0 ? (
              <IdeasView />
            ) : (
               <InitialState />
            )}
          </main>
          
          {!selectedIdea && (
              <footer className="w-full py-6 mt-12 sticky bottom-0 bg-slate-900/80 backdrop-blur-sm">
                 <form onSubmit={handleFormSubmit} className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-3">
                   <input
                      type="text"
                      value={industry}
                      onChange={(e) => {
                          setIndustry(e.target.value);
                          if (error) setError(null);
                      }}
                      placeholder="What industry are you interested in?"
                      disabled={isLoading}
                      className="w-full flex-grow px-6 py-4 bg-slate-800 border border-slate-700 rounded-full text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 disabled:opacity-50"
                      aria-label="Industry for startup ideas"
                   />
                   <button
                    type="submit"
                    disabled={isLoading || !industry.trim()}
                    className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center px-8 py-4 bg-indigo-600 border border-transparent rounded-full font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-600 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out shadow-lg shadow-indigo-500/30 transform hover:scale-105 disabled:scale-100"
                  >
                     {isLoading ? 'Sparking...' : 'Generate Ideas'}
                     {!isLoading && (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
                      </svg>
                     )}
                  </button>
                 </form>
              </footer>
          )}
        </div>
      </div>
      
      {/* General AI Mentor FAB */}
      {!selectedIdea && !isGeneralChatOpen && (
        <button
          onClick={() => setIsGeneralChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-110 animate-fade-in-up"
          aria-label="Ask general AI mentor"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
          </svg>
        </button>
      )}

      {/* General AI Chat Modal */}
      {isGeneralChatOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end justify-end p-4 sm:p-6 animate-fade-in-up">
            <div className="w-full max-w-lg">
               <ChatInterface onClose={() => setIsGeneralChatOpen(false)} />
            </div>
        </div>
      )}
    </>
  );
};

export default App;
