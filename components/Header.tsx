
import React from 'react';

interface HeaderProps {
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={onReset}>
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-black tracking-tight">Market<span className="text-indigo-400">IQ</span></span>
            <div className="text-[10px] text-indigo-400/70 font-bold uppercase tracking-widest leading-none">Intelligence Engine</div>
          </div>
        </div>

        <nav className="flex items-center gap-6">
          <button 
            onClick={onReset}
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            New Analysis
          </button>
          <div className="h-6 w-px bg-slate-800"></div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs text-slate-500">Mode:</span>
            <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-500/20">ELITE ADVISOR</span>
          </div>
        </nav>
      </div>
    </header>
  );
};
