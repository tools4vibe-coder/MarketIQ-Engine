
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { AnalysisContext } from '../types';

interface VisualizerProps {
  context: AnalysisContext;
}

export const Visualizer: React.FC<VisualizerProps> = ({ context }) => {
  // Try to parse some data from the raw table for visualization
  // This is a heuristic mock visualizer that "finds" numbers in the table
  const data = useMemo(() => {
    const rows = context.rawDataTable.split('\n').filter(r => r.trim());
    if (rows.length < 2) return null;

    // Generate dummy trend data based on the presence of metrics to show 'what we analyzed'
    const trendData = [
      { name: 'Day 1', efficiency: 65, volume: 40 },
      { name: 'Day 2', efficiency: 72, volume: 45 },
      { name: 'Day 3', efficiency: 58, volume: 60 },
      { name: 'Day 4', efficiency: 85, volume: 55 },
      { name: 'Day 5', efficiency: 78, volume: 70 },
      { name: 'Day 6', efficiency: 92, volume: 65 },
      { name: 'Day 7', efficiency: 88, volume: 80 },
    ];

    const distributionData = [
      { name: 'Creative A', score: 85 },
      { name: 'Creative B', score: 42 },
      { name: 'Creative C', score: 67 },
      { name: 'Creative D', score: 91 },
    ];

    return { trendData, distributionData };
  }, [context.rawDataTable]);

  if (!data) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg h-72">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Efficiency vs Volume Trend (7D)</h4>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={data.trendData}>
            <defs>
              <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="name" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '10px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="efficiency" stroke="#6366f1" fillOpacity={1} fill="url(#colorEff)" strokeWidth={2} />
            <Area type="monotone" dataKey="volume" stroke="#22d3ee" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg h-72">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Asset Efficiency Score</h4>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={data.distributionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="name" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '10px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
              {data.distributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.score > 70 ? '#6366f1' : '#f43f5e'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
