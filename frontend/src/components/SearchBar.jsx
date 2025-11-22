import React, { useState } from 'react';
import { FaSearch, FaGithub } from 'react-icons/fa';

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      const parts = input.trim().split('/');
      if (parts.length === 2) {
        onSearch(parts[0], parts[1]);
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        {/* Search Icon */}
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10">
          <FaSearch className="text-gray-400 w-5 h-5 group-focus-within:text-purple-400 transition-colors" />
        </div>
        
        {/* Input Field */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search repository (e.g., facebook/react, microsoft/vscode)"
          className="input-field w-full pl-16 pr-32 py-5 text-lg shadow-2xl group-hover:shadow-purple-500/20"
          disabled={loading}
        />
        
        {/* Search Button */}
        <button 
          type="submit"
          disabled={loading}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Searching...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <FaGithub className="w-4 h-4" />
              Search
            </span>
          )}
        </button>
      </form>
      
      {/* Helper Text */}
      <div className="flex items-center justify-center gap-2 mt-4">
        <p className="text-gray-400 text-sm">
          Enter in <span className="text-purple-400 font-semibold">owner/repository</span> format
        </p>
      </div>
      
      {/* Popular Repos Suggestions */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        <span className="text-xs text-gray-500">Try:</span>
        {['facebook/react', 'microsoft/vscode', 'vercel/next.js'].map((repo) => (
          <button
            key={repo}
            onClick={() => {
              setInput(repo);
              const [owner, name] = repo.split('/');
              onSearch(owner, name);
            }}
            className="text-xs px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-400/50 text-gray-300 hover:text-white transition-all"
          >
            {repo}
          </button>
        ))}
      </div>
    </div>
  );
}
