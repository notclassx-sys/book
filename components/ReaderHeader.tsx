
import React from 'react';
import { Book } from '../types';

interface ReaderHeaderProps {
  book: Book;
  onToggleInsights: () => void;
  showInsights: boolean;
}

const ReaderHeader: React.FC<ReaderHeaderProps> = ({ book, onToggleInsights, showInsights }) => {
  return (
    <header className="h-16 flex items-center justify-between px-8 glass border-b border-slate-700/50 z-20">
      <div className="flex items-center space-x-4">
        <div className="flex flex-col">
          <h2 className="text-sm font-semibold text-white tracking-tight leading-tight">{book.title}</h2>
          <span className="text-xs text-slate-400 leading-tight">by {book.author}</span>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-1 bg-slate-900/80 rounded-lg p-1 border border-slate-700">
          <button className="p-2 px-4 text-xs font-medium text-slate-300 hover:bg-slate-800 rounded-md transition-all">
            <i className="fas fa-minus mr-2"></i> Zoom
          </button>
          <div className="h-4 w-[1px] bg-slate-700"></div>
          <button className="p-2 px-4 text-xs font-medium text-slate-300 hover:bg-slate-800 rounded-md transition-all">
            100%
          </button>
          <div className="h-4 w-[1px] bg-slate-700"></div>
          <button className="p-2 px-4 text-xs font-medium text-slate-300 hover:bg-slate-800 rounded-md transition-all">
            <i className="fas fa-plus mr-2"></i>
          </button>
        </div>

        <button 
          onClick={onToggleInsights}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            showInsights 
            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
            : 'text-slate-300 hover:bg-slate-800 border border-slate-700'
          }`}
        >
          <i className="fas fa-wand-sparkles text-xs"></i>
          <span>AI Insights</span>
        </button>

        <button className="text-slate-400 hover:text-white transition-colors">
          <i className="fas fa-share-alt"></i>
        </button>
      </div>
    </header>
  );
};

export default ReaderHeader;
