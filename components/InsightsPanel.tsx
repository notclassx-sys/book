
import React, { useEffect, useState } from 'react';
import { Book, AIInsight } from '../types';
import { getBookInsights } from '../services/geminiService';

interface InsightsPanelProps {
  book: Book;
  onClose: () => void;
}

const InsightsPanel: React.FC<InsightsPanelProps> = ({ book, onClose }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const data = await getBookInsights(book.title, book.author);
      setInsight(data);
      setLoading(false);
    };
    fetch();
  }, [book]);

  return (
    <div className="w-96 h-full glass border-l border-slate-700/50 flex flex-col z-20 overflow-hidden animate-in fade-in slide-in-from-right duration-300">
      <div className="p-6 border-b border-slate-700/50 flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <i className="fas fa-brain text-indigo-400"></i>
          Deep Insights
        </h3>
        <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
          <i className="fas fa-times"></i>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-4 text-slate-500">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm italic">Synthesizing intelligence...</p>
          </div>
        ) : insight ? (
          <>
            <section>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Executive Summary</h4>
              <p className="text-sm leading-relaxed text-slate-300">{insight.summary}</p>
            </section>

            <section>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Core Philosophy</h4>
              <p className="text-sm leading-relaxed text-slate-300">{insight.context}</p>
            </section>

            <section>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Key Themes</h4>
              <div className="flex flex-wrap gap-2">
                {insight.keyThemes.map((theme, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full text-xs">
                    {theme}
                  </span>
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="text-center py-10">
            <p className="text-slate-500 text-sm">Unable to generate insights for this title.</p>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-900/50 border-t border-slate-700/50">
        <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4">
          <p className="text-xs text-indigo-400 font-medium mb-1 flex items-center gap-1">
            <i className="fas fa-lightbulb"></i> AI Suggestion
          </p>
          <p className="text-xs text-slate-400 italic">"This book complements your interest in behavioral economics and wealth management."</p>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
