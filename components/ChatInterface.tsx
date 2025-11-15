
import React, { useState, useRef, useEffect } from 'react';
import { StartupIdea, ChatMessage } from '../types';
import { askMentor } from '../services/geminiService';

interface ChatInterfaceProps {
  idea?: StartupIdea;
  onClose?: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ idea, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: idea ? `Hi there! I'm your AI mentor. What questions do you have about "${idea.name}"?` : "Hi there! I'm your AI mentor. How can I help you with your startup journey today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const newUserMessage: ChatMessage = { role: 'user', content: input.trim() };
    // Filter out previous error messages from history sent to API
    const historyForApi = messages.filter(m => !(m.role === 'model' && m.content.startsWith('Sorry, I encountered an error:')));
    const updatedMessages = [...messages, newUserMessage];

    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const mentorResponse = await askMentor([...historyForApi, newUserMessage], newUserMessage.content, idea);
      setMessages(prev => [...prev, { role: 'model', content: mentorResponse }]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setMessages(prev => [...prev, { role: 'model', content: `Sorry, I encountered an error: ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full bg-slate-900/70 backdrop-blur-sm border border-slate-700 rounded-xl shadow-2xl animate-fade-in-up flex flex-col" style={{ height: '70vh', maxHeight: '700px' }}>
      <header className="flex items-center justify-between border-b border-slate-700 p-4 shrink-0 bg-slate-800/80 rounded-t-xl">
        <h3 className="font-bold text-lg text-slate-100">{idea?.name ?? "General AI Mentor"}</h3>
        {onClose && (
            <button
                onClick={onClose}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Close chat"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
            </button>
        )}
      </header>
      <div className="flex-grow p-4 sm:p-6 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 text-white font-bold text-sm" aria-hidden="true">AI</div>
            )}
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-end gap-2 justify-start">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 text-white font-bold text-sm" aria-hidden="true">AI</div>
            <div className="max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl bg-slate-700 text-slate-200 rounded-bl-none flex items-center gap-2">
               <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
               <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
               <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="border-t border-slate-700 p-4 bg-slate-800/50 rounded-b-xl">
        <form onSubmit={handleSendMessage} className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your mentor anything..."
            disabled={isLoading}
            className="w-full flex-grow px-4 py-2 bg-slate-800 border border-slate-600 rounded-full text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 disabled:opacity-50"
            aria-label="Chat with AI mentor"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 bg-indigo-600 rounded-full text-white hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300"
            aria-label="Send message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 transform rotate-90">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};
