
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ReaderHeader from './components/ReaderHeader';
import InsightsPanel from './components/InsightsPanel';
import { Book } from './types';
import { searchBooksAI } from './services/geminiService';

const App: React.FC = () => {
  const [currentBook, setCurrentBook] = useState<Book>({
    id: 'sLXZDwAAQBAJ',
    title: 'The Psychology of Money',
    author: 'Morgan Housel'
  });
  
  const [showInsights, setShowInsights] = useState(false);
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(async (query: string) => {
    setIsSearching(true);
    const results = await searchBooksAI(query);
    setSearchResults(results);
    setIsSearching(false);
  }, []);

  const selectBook = (book: Book) => {
    setCurrentBook(book);
    setShowInsights(false);
  };

  // The output=embed version of Google Books is very clean.
  // We wrap it in our Snipx environment to make it look like our own product.
  const embedUrl = `https://books.google.com/books?id=${currentBook.id}&lpg=PP1&pg=PP1&output=embed`;

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      <Sidebar 
        currentBook={currentBook} 
        onSelectBook={selectBook} 
        onSearch={handleSearch}
        searchResults={searchResults}
      />
      
      <main className="flex-1 flex flex-col relative bg-[#0f172a] overflow-hidden">
        {/* Decorative elements to break the "iframe" feel */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <ReaderHeader 
          book={currentBook} 
          showInsights={showInsights}
          onToggleInsights={() => setShowInsights(!showInsights)}
        />

        <div className="flex-1 p-8 pb-12 overflow-hidden flex justify-center">
          <div className="w-full max-w-5xl h-full flex flex-col relative group">
            {/* Custom Frame for the Iframe */}
            <div className="iframe-container shadow-2xl bg-white ring-1 ring-white/10">
              {/* Optional top mask to hide internal toolbars if necessary */}
              <div className="reader-mask-top opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <iframe 
                src={embedUrl}
                title={currentBook.title}
                key={currentBook.id}
                loading="lazy"
              />

              {/* Custom Bottom Bar to override iframe feel */}
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#f8f9fa] border-t border-slate-200 flex items-center justify-center z-10 pointer-events-none select-none">
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
                  Snipx Library Secure Reader &bull; {currentBook.title}
                </p>
              </div>
            </div>

            {/* Pagination / Controls Floating */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 glass px-6 py-2 rounded-full border border-slate-700/50 flex items-center space-x-8 shadow-xl shadow-black/50 z-20">
              <button className="text-slate-400 hover:text-white transition-colors"><i className="fas fa-chevron-left"></i></button>
              <div className="text-xs font-mono text-slate-500">SNIPX DIGITAL ARCHIVE</div>
              <button className="text-slate-400 hover:text-white transition-colors"><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </main>

      {showInsights && (
        <InsightsPanel 
          book={currentBook} 
          onClose={() => setShowInsights(false)} 
        />
      )}

      {/* Loading Overlay for Search */}
      {isSearching && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-6"></div>
          <h2 className="text-xl font-semibold text-white serif tracking-wide">Querying Snipx Global Archives</h2>
          <p className="text-slate-400 mt-2 text-sm">Please wait while our AI locates the manuscript...</p>
        </div>
      )}
    </div>
  );
};

export default App;
