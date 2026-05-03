import React, { useState } from 'react';

const OrdersPositions = () => {
  const [activeTab, setActiveTab] = useState('Positions');

  const positions = [
    { symbol: 'TCS', qty: 15, avg: '3,850.20', ltp: '4,120.50', pnl: '+4,054.50', chg: '+7.02%' },
    { symbol: 'RELIANCE', qty: 25, avg: '2,750.00', ltp: '2,985.00', pnl: '+5,875.00', chg: '+8.55%' },
  ];

  const orders = [
    { symbol: 'INFY', type: 'BUY', qty: '0/10', price: '1,610.00', status: 'OPEN', time: '11:24:05' },
    { symbol: 'HDFCBANK', type: 'SELL', qty: '50/50', price: '1,450.00', status: 'EXECUTED', time: '10:15:30' },
  ];

  return (
    <div className="flex flex-col h-full bg-surface/30">
      <div className="flex border-b border-panel bg-surface/50">
        {['Orders', 'Positions', 'Holdings', 'Funds'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all ${
              activeTab === tab ? 'border-terminal-blue text-terminal-blue bg-terminal-blue/5' : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            {tab} {tab === 'Positions' && <span className="ml-1 text-slate-600">(2)</span>}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <table className="terminal-table">
          <thead>
            <tr>
              {activeTab === 'Positions' ? (
                <>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Avg. Price</th>
                  <th>LTP</th>
                  <th>P&L</th>
                  <th className="text-right">Chg. %</th>
                </>
              ) : (
                <>
                  <th>Time</th>
                  <th>Type</th>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Price</th>
                  <th className="text-right">Status</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {activeTab === 'Positions' ? (
              positions.map((pos, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="font-bold text-white group-hover:text-terminal-blue">{pos.symbol} <span className="text-[9px] text-slate-600 ml-1">NSE</span></td>
                  <td className="text-white">{pos.qty}</td>
                  <td className="text-slate-400">{pos.avg}</td>
                  <td className="text-white">{pos.ltp}</td>
                  <td className={pos.pnl.startsWith('+') ? 'text-terminal-green font-bold' : 'text-terminal-red font-bold'}>{pos.pnl}</td>
                  <td className={`text-right ${pos.chg.startsWith('+') ? 'text-terminal-green' : 'text-terminal-red'}`}>{pos.chg}</td>
                </tr>
              ))
            ) : (
              orders.map((order, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="text-slate-500">{order.time}</td>
                  <td><span className={`px-1.5 py-0.5 rounded-[2px] text-[9px] font-bold ${order.type === 'BUY' ? 'bg-terminal-blue/10 text-terminal-blue' : 'bg-terminal-red/10 text-terminal-red'}`}>{order.type}</span></td>
                  <td className="font-bold text-white">{order.symbol}</td>
                  <td className="text-white">{order.qty}</td>
                  <td className="text-white">{order.price}</td>
                  <td className="text-right"><span className={`text-[9px] font-bold ${order.status === 'OPEN' ? 'text-terminal-orange' : 'text-slate-500'}`}>{order.status}</span></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        
        {/* Empty State Mock */}
        {activeTab === 'Holdings' && (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2 py-10">
            <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center">
               <span className="text-xl">!</span>
            </div>
            <p className="text-xs font-medium">No holdings yet.</p>
            <button className="text-[10px] text-terminal-blue font-bold hover:underline">Buy stocks to see them here</button>
          </div>
        )}
      </div>

      {/* Summary Row */}
      {activeTab === 'Positions' && (
        <div className="p-2 border-t border-panel bg-surface/50 flex justify-end gap-6 px-6">
           <div className="flex items-center gap-2">
             <span className="text-[10px] text-slate-500 uppercase font-bold">Total P&L</span>
             <span className="text-xs font-black text-terminal-green">₹9,929.50</span>
           </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPositions;
