
import React, { useState } from 'react';
import { Platform, AnalysisContext } from '../types';

interface InputFormProps {
  onAnalyze: (context: AnalysisContext) => void;
  isAnalyzing: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onAnalyze, isAnalyzing }) => {
  const [companyName, setCompanyName] = useState('');
  const [platform, setPlatform] = useState<Platform>(Platform.META);
  const [industry, setIndustry] = useState('');
  const [objective, setObjective] = useState('');
  const [budget, setBudget] = useState('');
  const [additionalContext, setAdditionalContext] = useState('');
  const [rawDataTable, setRawDataTable] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze({
      companyName,
      platform,
      industry,
      objective,
      budget,
      additionalContext,
      rawDataTable
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setRawDataTable(text);
    };
    reader.readAsText(file);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="space-y-1">
        <h3 className="text-lg font-bold text-white">Campaign Parameters</h3>
        <p className="text-xs text-slate-500">Provide high-level business context for the engine.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Company Name</label>
          <input 
            type="text" 
            placeholder="e.g. Acme Corp" 
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Platform</label>
          <select 
            value={platform} 
            onChange={(e) => setPlatform(e.target.value as Platform)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          >
            {Object.values(Platform).map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Industry</label>
            <input 
              type="text" 
              placeholder="e.g. SaaS, Ecom" 
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Daily Budget</label>
            <input 
              type="text" 
              placeholder="e.g. $500" 
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Objective</label>
          <input 
            type="text" 
            placeholder="e.g. Increase ROAS to 4x" 
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Raw Data (Table / CSV)</label>
          <div className="mt-1">
            <textarea 
              placeholder="Paste campaign exports or Excel data here..." 
              value={rawDataTable}
              onChange={(e) => setRawDataTable(e.target.value)}
              className="w-full h-48 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-indigo-300 font-mono focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] text-slate-500 italic">Or upload file</span>
            <label className="cursor-pointer text-xs text-indigo-400 hover:text-indigo-300 font-bold transition-colors">
              Browse CSV
              <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Additional Context (Optional)</label>
          <textarea 
            placeholder="e.g. Promo running, landing page changed last Tuesday..." 
            value={additionalContext}
            onChange={(e) => setAdditionalContext(e.target.value)}
            className="w-full h-24 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isAnalyzing}
        className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all shadow-xl
          ${isAnalyzing 
            ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
            : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/20 active:scale-[0.98]'
          }`}
      >
        {isAnalyzing ? 'Processing Intelligence...' : 'Execute Deep Analysis'}
      </button>
    </form>
  );
};
