
import React from 'react';
import { AnalysisOutput, ActionItem } from '../types';

interface AnalysisResultProps {
  analysis: AnalysisOutput;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis }) => {
  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'Excellent': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Average': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Risky': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Failing': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const getPriorityColor = (timeframe: string) => {
    switch (timeframe) {
      case 'Immediate': return 'text-red-400 border-red-500/30 bg-red-500/5';
      case 'Short-term': return 'text-indigo-400 border-indigo-500/30 bg-indigo-500/5';
      case 'Mid-term': return 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5';
      default: return 'text-slate-400 border-slate-400/30 bg-slate-400/5';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Executive Summary */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6">
           <span className={`px-4 py-2 rounded-full border text-xs font-black uppercase tracking-widest ${getVerdictColor(analysis.verdict)}`}>
             Verdict: {analysis.verdict}
           </span>
        </div>
        
        <div className="max-w-3xl">
          {analysis.companyName && (
            <div className="text-indigo-400 text-xs font-black uppercase tracking-[0.2em] mb-2">
              Diagnostic Audit: {analysis.companyName}
            </div>
          )}
          <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
            <span className="w-8 h-8 bg-indigo-500/20 rounded flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </span>
            Executive Summary
          </h2>
          <p className="text-slate-300 leading-relaxed text-lg italic">
            "{analysis.summary}"
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Key Insights */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-bold text-indigo-400 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            Key Insights
          </h3>
          <ul className="space-y-3">
            {analysis.keyInsights.map((insight, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-300">
                <span className="text-indigo-500 font-bold">•</span>
                {insight}
              </li>
            ))}
          </ul>
        </section>

        {/* Problems & Risks */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl border-l-4 border-l-red-500/50">
          <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Critical Blockers
          </h3>
          <ul className="space-y-3">
            {analysis.problems.map((problem, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-300">
                <span className="text-red-500 font-bold">!</span>
                {problem}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Action Plan */}
      <section className="space-y-6">
        <h3 className="text-2xl font-black text-white flex items-center gap-3">
          <span className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </span>
          Prioritized Action Plan
        </h3>
        
        <div className="grid grid-cols-1 gap-4">
          {analysis.actionPlan.map((item, i) => (
            <div key={i} className={`group border rounded-2xl p-6 transition-all hover:bg-slate-900/80 ${getPriorityColor(item.timeframe)}`}>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-current opacity-70">
                      {item.timeframe}
                    </span>
                    <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {item.action}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    <strong className="text-slate-200">Why:</strong> {item.reason}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    <strong className="text-slate-200">Impact:</strong> {item.expectedImpact}
                  </p>
                </div>
                <div className="flex items-center justify-center shrink-0">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-indigo-600 transition-all cursor-pointer">
                    <svg className="w-5 h-5 text-slate-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Optimization Loop */}
      <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
        <h3 className="text-lg font-bold text-indigo-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
          <svg className="w-5 h-5 animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Continuous Optimization Loop
        </h3>
        <div className="flex flex-wrap gap-4">
          {analysis.optimizationLoop.map((metric, i) => (
            <div key={i} className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl text-xs font-medium text-slate-300 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              {metric}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// Simple animation extension for Tailwind
const style = document.createElement('style');
style.textContent = `
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin-slow {
    animation: spin-slow 8s linear infinite;
  }
`;
document.head.appendChild(style);
