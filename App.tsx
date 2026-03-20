
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { AnalysisResult } from './components/AnalysisResult';
import { Visualizer } from './components/Visualizer';
import { AnalysisContext, AnalysisOutput } from './types';
import { performAnalysis } from './services/geminiService';

const App: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentContext, setCurrentContext] = useState<AnalysisContext | null>(null);

  const handleRunAnalysis = async (context: AnalysisContext) => {
    setIsAnalyzing(true);
    setError(null);
    setCurrentContext(context);
    try {
      const result = await performAnalysis(context);
      setAnalysis(result);
      // Scroll to result
      setTimeout(() => {
        document.getElementById('analysis-result')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
    setCurrentContext(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 selection:bg-indigo-500/30">
      <Header onReset={handleReset} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 pb-24">
        {/* Intro Section */}
        {!analysis && !isAnalyzing && (
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Elite Performance Intelligence
            </h1>
            <p className="text-lg text-slate-400">
              Stop guessing. Start optimizing. Upload your Meta, Google, or LinkedIn data for a deep-dive diagnostic audit by our AI marketing brain.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar / Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <InputForm 
              onAnalyze={handleRunAnalysis} 
              isAnalyzing={isAnalyzing} 
            />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            {isAnalyzing && (
              <div className="flex flex-col items-center justify-center h-64 bg-slate-900/50 rounded-2xl border border-slate-800 animate-pulse">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-indigo-400 font-medium">Analyzing Campaign Efficiency...</p>
                <p className="text-xs text-slate-500 mt-2">Correlating spend patterns and attribution signals</p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-400 text-sm">
                <strong>Error:</strong> {error}
              </div>
            )}

            {analysis && (
              <div id="analysis-result" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Visualizer context={currentContext!} />
                <AnalysisResult analysis={analysis} />
              </div>
            )}

            {!analysis && !isAnalyzing && !error && (
              <div className="flex flex-col items-center justify-center h-64 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800 text-slate-500">
                <svg className="w-12 h-12 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p>Awaiting data input to generate intelligence report</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Sticky footer for quick action */}
      <footer className="fixed bottom-0 left-0 right-0 bg-slate-900/80 backdrop-blur-md border-t border-slate-800 py-3 px-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs text-slate-400 font-mono">ENGINE_READY_v2.5.0</span>
        </div>
        <p className="text-[10px] text-slate-600 uppercase tracking-widest hidden sm:block">
          Performance Marketing Intelligence Engine • Proprietary Decision Model
        </p>
      </footer>
    </div>
  );
};

export default App;
