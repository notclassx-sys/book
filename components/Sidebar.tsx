
import React, { useState } from 'react';
import { Book } from '../types';

interface SidebarProps {
  currentBook: Book;
  onSelectBook: (book: Book) => void;
  onSearch: (query: string) => void;
  searchResults: Book[];
}

const Sidebar: React.FC<SidebarProps> = ({ currentBook, onSelectBook, onSearch, searchResults }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  const library: Book[] = [
    { id: 'sLXZDwAAQBAJ', title: 'The Psychology of Money', author: 'Morgan Housel' },
    { id: '7yYnDwAAQBAJ', title: 'Atomic Habits', author: 'James Clear' },
    { id: 'zyTCAlS7QpAC', title: 'The Lean Startup', author: 'Eric Ries' },
  ];

  return (
    <aside className="w-80 h-full glass border-r border-slate-700/50 flex flex-col p-6 space-y-8 z-20">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <i className="fas fa-book-open text-white"></i>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white serif">Snipx</h1>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Explore library..."
          className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-200"
        />
        <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
      </form>

      <div className="flex-1 overflow-y-auto space-y-6">
        {searchResults.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Search Results</h3>
            <div className="space-y-1">
              {searchResults.map((book) => (
                <button
                  key={book.id}
                  onClick={() => onSelectBook(book)}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-start space-x-3 ${
                    currentBook.id === book.id ? 'bg-indigo-600/20 border border-indigo-500/30' : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${currentBook.id === book.id ? 'text-indigo-400' : 'text-slate-300'}`}>{book.title}</p>
                    <p className="text-xs text-slate-500 truncate">{book.author}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Your Library</h3>
          <div className="space-y-1">
            {library.map((book) => (
              <button
                key={book.id}
                onClick={() => onSelectBook(book)}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-start space-x-3 ${
                  currentBook.id === book.id ? 'bg-indigo-600/20 border border-indigo-500/30' : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${currentBook.id === book.id ? 'text-indigo-400' : 'text-slate-300'}`}>{book.title}</p>
                  <p className="text-xs text-slate-500 truncate">{book.author}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-800">
        <button className="flex items-center space-x-3 text-slate-400 hover:text-white transition-colors text-sm px-2">
          <i className="fas fa-cog"></i>
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
