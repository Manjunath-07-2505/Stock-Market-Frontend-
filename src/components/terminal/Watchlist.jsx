import React, { useState } from 'react';
import { Search, ChevronDown, Plus } from 'lucide-react';

const Watchlist = ({ onSelect, selectedSymbol }) => {
  const stocks = [
    { symbol: 'TCS', price: '4,120.50', change: '+3.45%', trend: 'up' },
    { symbol: 'RELIANCE', price: '2,985.00', change: '+2.10%', trend: 'up' },
    { symbol: 'INFY', price: '1,620.30', change: '-1.95%', trend: 'down' },
    { symbol: 'HDFCBANK', price: '1,445.20', change: '-2.30%', trend: 'down' },
    { symbol: 'ZOMATO', price: '185.40', change: '+2.88%', trend: 'up' },
    { symbol: 'TATASTEEL', price: '148.20', change: '-1.40%', trend: 'down' },
    { symbol: 'WIPRO', price: '485.10', change: '+0.45%', trend: 'up' },
    { symbol: 'ICICIBANK', price: '1,085.15', change: '-1.85%', trend: 'down' },
    { symbol: 'SBIN', price: '765.40', change: '+1.20%', trend: 'up' },
    { symbol: 'AXISBANK', price: '1,050.40', change: '-1.40%', trend: 'down' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-panel flex justify-between items-center bg-surface/50">
        <div className="flex items-center gap-1 cursor-pointer hover:text-terminal-blue transition-colors">
          <span className="text-xs font-bold uppercase tracking-tight">Watchlist 1</span>
          <ChevronDown size={14} />
        </div>
        <div className="flex items-center gap-2">
           <Search size={14} className="text-slate-500 cursor-pointer hover:text-white" />
           <Plus size={14} className="text-slate-500 cursor-pointer hover:text-white" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {stocks.map((stock) => (
          <div
            key={stock.symbol}
            onClick={() => onSelect(stock)}
            className={`flex justify-between items-center px-4 py-3 border-b border-panel/30 cursor-pointer transition-all relative group ${
              selectedSymbol === stock.symbol ? 'bg-terminal-blue/10 border-l-2 border-l-terminal-blue' : 'hover:bg-white/5'
            }`}
          >
            <div>
              <span className={`text-xs font-bold ${stock.trend === 'up' ? 'group-hover:text-terminal-green' : 'group-hover:text-terminal-red'} transition-colors`}>
                {stock.symbol}
              </span>
              <p className="text-[10px] text-slate-500 font-medium">NSE</p>
            </div>
            <div className="text-right">
              <span className={`text-xs font-bold ${stock.trend === 'up' ? 'text-terminal-green' : 'text-terminal-red'}`}>
                {stock.price}
              </span>
              <p className={`text-[10px] font-medium ${stock.trend === 'up' ? 'text-terminal-green/70' : 'text-terminal-red/70'}`}>
                {stock.change}
              </p>
            </div>
            
            {/* Hover Actions */}
            <div className="absolute inset-y-0 right-0 items-center gap-1 pr-4 bg-inherit hidden group-hover:flex">
              <button className="bg-terminal-blue text-white text-[10px] font-bold px-2 py-1 rounded">B</button>
              <button className="bg-terminal-red text-white text-[10px] font-bold px-2 py-1 rounded">S</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-2 border-t border-panel bg-surface/50">
        <div className="grid grid-cols-5 gap-1">
          {[1, 2, 3, 4, 5].map(i => (
            <button key={i} className={`text-[10px] font-bold py-1 rounded ${i === 1 ? 'bg-border text-white' : 'text-slate-500 hover:bg-white/5'}`}>
              {i}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Watchlist;
