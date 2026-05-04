import React, { useState } from 'react';
import { Search, Trash2, BarChart2, MoreHorizontal, Settings } from 'lucide-react';

const WatchlistSidebar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const watchlist = [
    { symbol: 'SENSEX', price: '61560.64', change: '-371.83', percent: '-0.60%', trend: 'down' },
    { symbol: 'NIFTY 50', price: '18181.75', change: '-104.75', percent: '-0.57%', trend: 'down' },
    { symbol: 'ASTRON', price: '26.05', change: '-0.35', percent: '-1.33%', trend: 'down' },
    { symbol: 'ASIANPAINT', price: '3092.45', change: '-45.65', percent: '-1.45%', trend: 'down' },
    { symbol: 'RITES', price: '396.50', change: '8.15', percent: '2.10%', trend: 'up' },
    { symbol: 'BHEL', price: '82.30', change: '0.74', percent: '0.91%', trend: 'up' },
    { symbol: 'RELIANCE', price: '2439.30', change: '-14.50', percent: '-0.59%', trend: 'down' },
    { symbol: 'NIFTYBEES', price: '199.79', change: '-0.76', percent: '-0.38%', trend: 'down' },
    { symbol: 'SAIL', price: '82.85', change: '-1.19', percent: '-1.42%', trend: 'down' },
    { symbol: 'WIPRO', price: '382.30', change: '-4.65', percent: '-1.20%', trend: 'down' },
    { symbol: 'JPASSOCIAT', price: '7.07', change: '0.05', percent: '0.71%', trend: 'up' },
    { symbol: 'SOUTHBANK', price: '16.90', change: '-0.35', percent: '-2.03%', trend: 'down' },
  ];

  return (
    <aside className="w-[400px] h-screen bg-white border-r border-panel flex flex-col fixed left-0 top-0 z-40">
      {/* Market Indices (Moved from Navbar) */}
      <div className="px-4 py-3 border-b border-panel flex items-center justify-between bg-white">
        <div className="flex items-center gap-4 text-[10px] font-medium">
           <div className="flex items-center gap-1.5">
              <span className="text-slate-500 uppercase tracking-tight">Nifty 50</span>
              <span className="text-loss">18181.75</span>
              <span className="text-loss opacity-70">-104.75 (-0.57%)</span>
           </div>
           <div className="flex items-center gap-1.5">
              <span className="text-slate-500 uppercase tracking-tight">Sensex</span>
              <span className="text-loss">61560.64</span>
              <span className="text-loss opacity-70">-371.83 (-0.60%)</span>
           </div>
        </div>
      </div>

      {/* Search Header */}
      <div className="p-4 border-b border-panel">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
          <input
            type="text"
            placeholder="Search (infy bse, nifty fut, etc)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border-none focus:ring-0 rounded py-2 pl-10 pr-12 text-xs text-slate-600 placeholder-slate-300"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-300 font-medium">
            20 / 50
          </div>
        </div>
      </div>

      {/* Watchlist Items */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {watchlist.map((stock) => (
          <div 
            key={stock.symbol} 
            className="group flex items-center justify-between px-4 py-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <div className="flex-1 flex items-center justify-between">
              <div className="w-[120px]">
                <span className={`text-[11px] font-medium tracking-tight ${stock.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                  {stock.symbol}
                </span>
                <span className="text-[9px] text-slate-300 ml-1.5 uppercase font-bold">NSE</span>
              </div>

              <div className="flex-1 flex items-center justify-end pr-6 group-hover:hidden">
                <span className="text-[10px] text-slate-400 font-medium mr-3">{stock.change}</span>
                <span className="text-[10px] text-slate-400 font-medium">{stock.percent}</span>
                <span className="ml-1 text-[8px]">{stock.trend === 'up' ? '▲' : '▼'}</span>
              </div>

              <div className="w-[80px] flex justify-end">
                <span className={`text-[11px] font-medium group-hover:hidden ${stock.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                  {stock.price}
                </span>
                
                <div className="hidden group-hover:flex items-center gap-0.5">
                   <button className="bg-[#4184f3] text-white text-[9px] font-bold w-6 h-6 rounded-sm shadow-sm flex items-center justify-center">B</button>
                   <button className="bg-[#ff5722] text-white text-[9px] font-bold w-6 h-6 rounded-sm shadow-sm flex items-center justify-center">S</button>
                   <button className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-600 border border-slate-100 rounded-sm ml-1"><BarChart2 size={12} /></button>
                   <button className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-loss border border-slate-100 rounded-sm"><Trash2 size={12} /></button>
                   <button className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-600 border border-slate-100 rounded-sm"><MoreHorizontal size={12} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="h-12 border-t border-panel flex items-center justify-between px-4 bg-white">
        <div className="flex items-center gap-2">
           {[1, 2, 3, 4, 5, 6, 7].map((i) => (
             <button key={i} className={`w-6 h-6 flex items-center justify-center text-[10px] font-bold ${i === 1 ? 'text-kite-orange border-b-2 border-kite-orange' : 'text-slate-400 hover:text-slate-600'}`}>
               {i}
             </button>
           ))}
        </div>
        <button className="p-1 text-slate-400 hover:text-slate-600">
           <Settings size={14} />
        </button>
      </div>
    </aside>
  );
};

export default WatchlistSidebar;
