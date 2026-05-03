import React, { useState } from 'react';
import { Info, HelpCircle } from 'lucide-react';

const TradingPanel = ({ stock }) => {
  const [orderType, setOrderType] = useState('BUY');
  const [variety, setVariety] = useState('Regular');
  
  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-panel">
        <button
          onClick={() => setOrderType('BUY')}
          className={`flex-1 py-3 text-xs font-bold transition-all ${
            orderType === 'BUY' ? 'bg-terminal-blue text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'
          }`}
        >
          BUY {stock.symbol}
        </button>
        <button
          onClick={() => setOrderType('SELL')}
          className={`flex-1 py-3 text-xs font-bold transition-all ${
            orderType === 'SELL' ? 'bg-terminal-red text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'
          }`}
        >
          SELL {stock.symbol}
        </button>
      </div>

      <div className="p-4 space-y-4 flex-1 overflow-y-auto scrollbar-hide">
        {/* Variety Selection */}
        <div className="flex items-center gap-4 border-b border-panel/50 pb-2">
           {['Regular', 'AMO', 'Iceberg'].map(v => (
             <label key={v} className="flex items-center gap-1.5 cursor-pointer group">
               <input type="radio" name="variety" checked={variety === v} onChange={() => setVariety(v)} className="sr-only" />
               <span className={`w-3 h-3 rounded-full border-2 flex items-center justify-center transition-all ${variety === v ? 'border-terminal-blue' : 'border-slate-600 group-hover:border-slate-400'}`}>
                  {variety === v && <span className="w-1.5 h-1.5 bg-terminal-blue rounded-full"></span>}
               </span>
               <span className={`text-[10px] font-bold ${variety === v ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>{v}</span>
             </label>
           ))}
        </div>

        {/* Product Selection */}
        <div className="flex gap-2">
           <button className="flex-1 py-1.5 rounded border border-terminal-blue text-terminal-blue text-[10px] font-bold bg-terminal-blue/5">INTRADAY <span className="text-[8px] font-medium opacity-70 block">MIS</span></button>
           <button className="flex-1 py-1.5 rounded border border-panel text-slate-500 text-[10px] font-bold hover:bg-white/5">LONGTERM <span className="text-[8px] font-medium opacity-70 block">CNC</span></button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase">Qty</label>
            <input type="number" defaultValue="1" className="input-compact w-full text-center font-bold" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase">Price</label>
            <input type="text" defaultValue={stock.price} className="input-compact w-full text-center font-bold" />
          </div>
        </div>

        {/* Type Selection */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
           {['Market', 'Limit', 'SL', 'SL-M'].map(type => (
             <label key={type} className="flex items-center gap-1.5 cursor-pointer">
               <input type="radio" name="order-type" defaultChecked={type === 'Market'} className="sr-only" />
               <div className="w-3 h-3 rounded border border-slate-600 flex items-center justify-center peer-checked:border-terminal-blue"></div>
               <span className="text-[10px] font-medium text-slate-400">{type}</span>
             </label>
           ))}
        </div>

        {/* Margin Summary */}
        <div className="mt-8 p-3 rounded-lg bg-surface border border-panel">
          <div className="flex justify-between items-center mb-1">
             <span className="text-[10px] text-slate-500">Margin required</span>
             <span className="text-xs font-bold text-white">₹{(parseFloat(stock.price.replace(',', '')) * 0.2).toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
             <span className="text-[10px] text-slate-500">Available</span>
             <span className="text-xs font-bold text-terminal-blue">₹45,230.50</span>
          </div>
        </div>
      </div>

      {/* Market Depth Section (Small) */}
      <div className="border-t border-panel p-4 h-60 overflow-hidden flex flex-col">
        <h4 className="text-[10px] font-bold text-slate-400 mb-3 flex items-center justify-between">
          MARKET DEPTH
          <button className="text-terminal-blue"><Info size={12} /></button>
        </h4>
        <div className="flex-1 grid grid-cols-2 gap-4">
          {/* Bids */}
          <div className="space-y-1">
             {[1, 2, 3, 4, 5].map(i => (
               <div key={i} className="flex justify-between text-[10px] relative overflow-hidden group">
                  <div className="absolute inset-y-0 left-0 bg-terminal-green/5 h-full" style={{ width: `${80 - i*10}%` }}></div>
                  <span className="text-terminal-green z-10">{4120 - i}.00</span>
                  <span className="text-white z-10">{150 * i}</span>
               </div>
             ))}
          </div>
          {/* Asks */}
          <div className="space-y-1">
             {[1, 2, 3, 4, 5].map(i => (
               <div key={i} className="flex justify-between text-[10px] relative overflow-hidden group">
                  <div className="absolute inset-y-0 right-0 bg-terminal-red/5 h-full" style={{ width: `${60 + i*5}%` }}></div>
                  <span className="text-terminal-red z-10">{4120 + i}.00</span>
                  <span className="text-white z-10">{120 * i}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-panel bg-surface/50">
        <button className={`w-full py-3 rounded font-black text-sm tracking-wider shadow-xl transition-all active:scale-95 ${
          orderType === 'BUY' ? 'bg-terminal-blue shadow-blue-500/10' : 'bg-terminal-red shadow-red-500/10'
        }`}>
          {orderType}
        </button>
      </div>
    </div>
  );
};

export default TradingPanel;
