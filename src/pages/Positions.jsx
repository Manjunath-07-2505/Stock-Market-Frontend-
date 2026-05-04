import React from 'react';
import { Search, Filter, Download } from 'lucide-react';

const Positions = () => {
  const positions = [
    { instrument: 'NIFTY 21MAR 22000 CE', product: 'NRML', qty: '50', avgPrice: '145.20', ltp: '168.50', pnl: '+1,165.00', pnlPercent: '+16.04%', trend: 'up' },
    { instrument: 'BANKNIFTY 21MAR 47000 PE', product: 'MIS', qty: '25', avgPrice: '210.30', ltp: '185.00', pnl: '-632.50', pnlPercent: '-12.03%', trend: 'down' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-medium text-slate-700">Positions ({positions.length})</h1>
        <div className="flex items-center gap-4">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search instrument..." 
                className="bg-slate-50 border border-panel rounded py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:border-kite-blue w-64"
              />
           </div>
           <button className="p-2 text-slate-400 hover:text-kite-blue border border-panel rounded"><Filter size={16} /></button>
           <button className="p-2 text-slate-400 hover:text-kite-blue border border-panel rounded"><Download size={16} /></button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-panel">
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider">Instrument</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider">Product</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Qty.</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Avg. Price</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">LTP</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">P&L</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Chg. %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-panel">
            {positions.map((pos, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors group">
                <td className="py-4">
                  <span className="font-medium text-slate-700 block">{pos.instrument}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-tighter">NFO</span>
                </td>
                <td className="py-4 text-xs text-slate-500">{pos.product}</td>
                <td className={`py-4 text-right font-medium ${parseInt(pos.qty) > 0 ? 'text-profit' : 'text-loss'}`}>{pos.qty}</td>
                <td className="py-4 text-right text-slate-600">{pos.avgPrice}</td>
                <td className="py-4 text-right text-slate-600 font-medium">{pos.ltp}</td>
                <td className={`py-4 text-right font-medium ${pos.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                  {pos.pnl}
                </td>
                <td className={`py-4 text-right font-medium ${pos.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                  {pos.pnlPercent}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
             <tr className="border-t-2 border-panel bg-slate-50/50">
                <td colSpan={5} className="py-4 px-4 font-medium text-slate-600">Total</td>
                <td className="py-4 text-right font-bold text-profit">+532.50</td>
                <td></td>
             </tr>
          </tfoot>
        </table>
      </div>

      <div className="pt-10">
         <div className="bg-slate-50 p-6 rounded-xl border border-panel">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Day's History</h3>
            <p className="text-sm text-slate-400 italic">No historical data available for today.</p>
         </div>
      </div>
    </div>
  );
};

export default Positions;
