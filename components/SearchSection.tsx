import React, { useState } from 'react';
import { Search, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { LoadingState } from '../types';

interface SearchSectionProps {
  onSearch: (query: string) => void;
  loadingState: LoadingState;
}

const SearchSection: React.FC<SearchSectionProps> = ({ onSearch, loadingState }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const isLoading = loadingState !== LoadingState.IDLE && loadingState !== LoadingState.COMPLETE && loadingState !== LoadingState.ERROR;

  return (
    <div className="w-full max-w-3xl mx-auto mb-6 md:mb-10">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          {isLoading ? (
            <Loader2 className="h-5 w-5 md:h-6 md:w-6 text-sky-500 animate-spin" />
          ) : (
            <Search className="h-5 w-5 md:h-6 md:w-6 text-slate-400 group-focus-within:text-sky-500 transition-colors" />
          )}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
          // Mobile: text-base, pr-16 (smaller padding). Desktop: text-lg, pr-36 (larger padding).
          className="block w-full pl-11 md:pl-12 pr-16 md:pr-36 py-3 md:py-4 bg-slate-800 border border-slate-700 rounded-2xl text-base md:text-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all shadow-lg hover:bg-slate-750 disabled:opacity-50 disabled:cursor-not-allowed"
          placeholder="Enter stock symbol..."
        />
        <button
          type="submit"
          disabled={!query.trim() || isLoading}
          // Mobile: Icon only. Desktop: Full text.
          className="absolute inset-y-1.5 right-1.5 md:inset-y-2 md:right-2 px-3 md:px-6 bg-sky-600 hover:bg-sky-500 text-white font-medium rounded-xl transition-colors disabled:opacity-0 disabled:pointer-events-none flex items-center justify-center min-w-[3rem] md:min-w-fit"
        >
          {/* Mobile Icon */}
          <span className="md:hidden">
            {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
          </span>
          {/* Desktop Text */}
          <span className="hidden md:flex items-center gap-2">
            {isLoading ? 'Analyzing...' : <>Analyze <Sparkles className="w-4 h-4" /></>}
          </span>
        </button>
      </form>
      
      {/* Suggestions/Tags - Hide some on mobile to save space if needed, or keeping wrapping */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {['NVDA', 'Bitcoin', 'Renewable Energy', 'Gold', 'Tesla vs BYD'].map((tag) => (
          <button
            key={tag}
            onClick={() => {
              setQuery(tag);
              onSearch(tag);
            }}
            disabled={isLoading}
            className="px-3 py-1.5 bg-slate-800/50 hover:bg-slate-700 border border-slate-700 rounded-full text-xs text-slate-400 hover:text-sky-400 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchSection;