import React, { useState } from 'react';
import { Maximize2, Settings, BarChart2, MousePointer2, Crosshair, Sparkles } from 'lucide-react';
import PriceChart from '../charts/PriceChart';

const ChartPanel = ({ stock }) => {
  const [timeframe, setTimeframe] = useState('15m');
  const [showAI, setShowAI] = useState(true);

  const mockData = Array.from({ length: 100 }, (_, i) => ({
    time: `${i}:00`,
    price: parseFloat(stock.price.replace(',', '')) + Math.random() * 20 - 10,
  }));

  const indicators = ['MA', 'RSI', 'MACD', 'VOL'];

  return (
    <div className="flex flex-col h-full bg-background relative">
      {/* Chart Header */}
      <div className="h-10 border-b border-panel flex items-center justify-between px-4 bg-surface/30">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-white uppercase">{stock.symbol}</span>
            <span className="text-[10px] text-slate-500">15m • NSE</span>
          </div>
          
          <div className="h-4 w-[1px] bg-border"></div>
          
          <div className="flex items-center gap-1">
            {['1m', '5m', '15m', '1h', '1D', '1W'].map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`text-[10px] font-bold px-2 py-1 rounded transition-colors ${
                  timeframe === tf ? 'bg-terminal-blue text-white' : 'text-slate-500 hover:bg-white/5'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-border"></div>

          <div className="flex items-center gap-1">
            <button className="p-1 text-slate-500 hover:text-white"><BarChart2 size={14} /></button>
            <button className="p-1 text-slate-500 hover:text-white"><Crosshair size={14} /></button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAI(!showAI)}
            className={`flex items-center gap-1 px-2 py-1 rounded border transition-all ${
              showAI ? 'border-primary-500/50 bg-primary-500/10 text-primary-400' : 'border-panel text-slate-500'
            }`}
          >
            <Sparkles size={12} />
            <span className="text-[10px] font-bold">AI PREDICT</span>
          </button>
          <button className="p-1 text-slate-500 hover:text-white"><Settings size={14} /></button>
          <button className="p-1 text-slate-500 hover:text-white"><Maximize2 size={14} /></button>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="flex-1 min-h-0 relative">
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1 pointer-events-none">
           <div className="flex items-center gap-2">
             <span className="text-[10px] font-bold text-terminal-green uppercase">MA(20)</span>
             <span className="text-[10px] text-slate-500">4,115.20</span>
           </div>
           <div className="flex items-center gap-2">
             <span className="text-[10px] font-bold text-terminal-orange uppercase">RSI(14)</span>
             <span className="text-[10px] text-slate-500">62.45</span>
           </div>
        </div>

        <PriceChart 
          data={mockData} 
          color={stock.change.includes('+') ? '#4caf50' : '#df5148'} 
        />

        {/* AI Overlay Mockup */}
        {showAI && (
          <div className="absolute top-1/2 right-20 -translate-y-1/2 pointer-events-none animate-fade-in">
            <div className="bg-surface/80 backdrop-blur-md border border-primary-500/30 p-3 rounded-lg shadow-2xl">
               <div className="flex items-center gap-2 mb-2">
                 <Sparkles size={14} className="text-primary-400" />
                 <span className="text-[10px] font-black uppercase text-white tracking-widest">Prediction</span>
               </div>
               <p className="text-xxs text-slate-400 mb-1">Target Price (1h)</p>
               <p className="text-lg font-black text-terminal-green tracking-tighter">₹{(parseFloat(stock.price.replace(',', '')) * 1.02).toFixed(2)}</p>
               <div className="flex items-center gap-2 mt-2">
                 <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-primary-500 w-[84%]"></div>
                 </div>
                 <span className="text-[8px] font-bold text-primary-400">84% CONF.</span>
               </div>
            </div>
            {/* Connection Line */}
            <div className="h-[2px] w-12 bg-gradient-to-r from-primary-500 to-transparent absolute top-1/2 right-full"></div>
          </div>
        )}
      </div>

      {/* Chart Toolbar Bottom (Price Info) */}
      <div className="h-8 border-t border-panel flex items-center justify-between px-4 bg-surface/30">
        <div className="flex items-center gap-4 text-[10px] font-medium">
          <span className="text-slate-500">O: <span className="text-white">4,010.20</span></span>
          <span className="text-slate-500">H: <span className="text-white">4,150.00</span></span>
          <span className="text-slate-500">L: <span className="text-white">3,995.00</span></span>
          <span className="text-slate-500">C: <span className="text-white">4,120.50</span></span>
          <span className="text-terminal-green font-bold">+110.30 (+2.45%)</span>
        </div>
        <div className="text-[10px] text-slate-500">Vol: 1.2M</div>
      </div>
    </div>
  );
};

export default ChartPanel;
