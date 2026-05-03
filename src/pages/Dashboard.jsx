import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  LayoutDashboard,
  Activity,
  Globe,
  Zap
} from 'lucide-react';
import Card from '../components/ui/Card';

const Dashboard = () => {
  const marketIndices = [
    { name: 'NIFTY 50', value: '22,475.85', chg: '+125.40', pct: '+0.56%', trend: 'up' },
    { name: 'SENSEX', value: '74,119.39', chg: '+350.81', pct: '+0.48%', trend: 'up' },
    { name: 'NIFTY BANK', value: '47,835.80', chg: '-112.20', pct: '-0.23%', trend: 'down' },
    { name: 'NIFTY IT', value: '37,120.45', chg: '+445.10', pct: '+1.21%', trend: 'up' },
  ];

  const news = [
    { title: "Reliance's massive green energy push", impact: "High", time: "2h ago" },
    { title: "IT sector correction continues", impact: "Med", time: "4h ago" },
    { title: "HDFC Bank Q4 results overview", impact: "High", time: "1d ago" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-3">
            <LayoutDashboard className="text-terminal-blue" />
            Market Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">Global market pulse and key performance indicators.</p>
        </div>
        <div className="flex items-center gap-2 bg-surface p-1 rounded border border-panel">
           <button className="px-3 py-1 text-[10px] font-bold bg-terminal-blue text-white rounded">INDIA</button>
           <button className="px-3 py-1 text-[10px] font-bold text-slate-500 hover:text-white">US</button>
        </div>
      </div>

      {/* Indices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketIndices.map(idx => (
          <Card key={idx.name} className="p-4 border-l-2 border-l-terminal-blue hover:scale-[1.02] transition-transform">
             <div className="flex justify-between mb-3">
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{idx.name}</span>
               {idx.trend === 'up' ? <TrendingUp size={14} className="text-terminal-green" /> : <TrendingDown size={14} className="text-terminal-red" />}
             </div>
             <div className="flex items-end gap-3">
               <span className="text-xl font-black text-white tracking-tighter">{idx.value}</span>
               <span className={`text-xs font-bold ${idx.trend === 'up' ? 'text-terminal-green' : 'text-terminal-red'}`}>{idx.pct}</span>
             </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Activity Feed */}
         <div className="lg:col-span-2 space-y-6">
            <Card>
               <h2 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                  <Activity size={16} className="text-terminal-blue" />
                  Top Movers
               </h2>
               <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                     <h3 className="text-[10px] font-bold text-terminal-green uppercase tracking-widest">Gainers</h3>
                     {['TCS', 'RELIANCE', 'INFY'].map(s => (
                       <div key={s} className="flex justify-between items-center py-2 border-b border-panel/30">
                          <span className="text-xs font-bold text-white">{s}</span>
                          <div className="text-right">
                             <p className="text-xs font-bold text-terminal-green">+3.45%</p>
                             <p className="text-[8px] text-slate-600">4,120.50</p>
                          </div>
                       </div>
                     ))}
                  </div>
                  <div className="space-y-4">
                     <h3 className="text-[10px] font-bold text-terminal-red uppercase tracking-widest">Losers</h3>
                     {['HDFCBANK', 'ICICIBANK', 'AXISBANK'].map(s => (
                       <div key={s} className="flex justify-between items-center py-2 border-b border-panel/30">
                          <span className="text-xs font-bold text-white">{s}</span>
                          <div className="text-right">
                             <p className="text-xs font-bold text-terminal-red">-2.30%</p>
                             <p className="text-[8px] text-slate-600">1,445.20</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="bg-gradient-to-br from-primary-600/10 to-surface border-primary-500/20">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                     <Zap size={16} className="text-primary-400" />
                     AI Market Sentiment
                  </h3>
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 rounded-full border-4 border-terminal-green border-t-transparent animate-spin-slow flex items-center justify-center">
                        <span className="text-xs font-black text-terminal-green italic">BULL</span>
                     </div>
                     <div>
                        <p className="text-xs text-slate-300 font-medium">Market sentiment is currently Bullish (72%).</p>
                        <p className="text-[10px] text-slate-500 mt-1">High institutional buying detected in Large Cap IT stocks.</p>
                     </div>
                  </div>
               </Card>
               
               <Card>
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                     <Globe size={16} className="text-slate-400" />
                     Global Cues
                  </h3>
                  <div className="space-y-3">
                     <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-400">NASDAQ</span>
                        <span className="text-terminal-green font-bold">+1.25%</span>
                     </div>
                     <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-400">DAX</span>
                        <span className="text-terminal-red font-bold">-0.45%</span>
                     </div>
                     <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-400">NIKKEI</span>
                        <span className="text-terminal-green font-bold">+0.88%</span>
                     </div>
                  </div>
               </Card>
            </div>
         </div>

         {/* Sidebar: News */}
         <div className="space-y-6">
            <Card className="h-full">
               <h2 className="text-sm font-bold text-white mb-6">Market News</h2>
               <div className="space-y-6">
                  {news.map((n, i) => (
                    <div key={i} className="group cursor-pointer">
                       <div className="flex justify-between items-center mb-1">
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${n.impact === 'High' ? 'bg-terminal-red/10 text-terminal-red' : 'bg-terminal-blue/10 text-terminal-blue'}`}>
                             {n.impact} IMPACT
                          </span>
                          <span className="text-[8px] text-slate-600">{n.time}</span>
                       </div>
                       <h4 className="text-xs font-bold text-slate-300 group-hover:text-terminal-blue transition-colors leading-snug">
                          {n.title}
                       </h4>
                    </div>
                  ))}
               </div>
               <button className="w-full mt-8 py-2 border border-panel text-[10px] font-bold text-slate-500 hover:text-white transition-all rounded">View All News</button>
            </Card>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
