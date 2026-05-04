import React, { useState } from 'react';
import { Search, Filter, Download, Plus } from 'lucide-react';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('Orders');
  const tabs = ['Orders', 'GTT', 'Baskets', 'SIP', 'Alerts'];

  const orders = [
    { time: '10:15:20', type: 'BUY', instrument: 'TCS', product: 'CNC', qty: '10/10', avgPrice: '4,120.50', status: 'COMPLETE' },
    { time: '11:30:45', type: 'SELL', instrument: 'RELIANCE', product: 'MIS', qty: '0/25', avgPrice: '2,985.00', status: 'CANCELLED' },
    { time: '12:05:10', type: 'BUY', instrument: 'INFY', product: 'CNC', qty: '5/5', avgPrice: '1,620.30', status: 'COMPLETE' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div className="flex items-center gap-8 border-b border-panel">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 text-sm font-medium transition-colors relative ${
              activeTab === tab ? 'text-kite-blue' : 'text-slate-500 hover:text-kite-blue'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-kite-blue"></div>
            )}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center py-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search eg: infy bse, nifty fut, gold dec..." 
              className="bg-slate-50 border border-panel rounded py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:border-kite-blue w-64"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
           <button className="text-[10px] font-bold text-slate-500 border border-panel px-3 py-1.5 rounded hover:bg-slate-50">FILTER</button>
           <button className="text-[10px] font-bold text-slate-500 border border-panel px-3 py-1.5 rounded hover:bg-slate-50">VIEW HISTORY</button>
        </div>
      </div>

      {activeTab === 'Orders' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-panel">
                <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider">Time</th>
                <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider">Type</th>
                <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider">Instrument</th>
                <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider">Product</th>
                <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Qty.</th>
                <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Avg. Price</th>
                <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-panel">
              {orders.map((order, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors cursor-pointer group">
                  <td className="py-4 text-xs text-slate-400">{order.time}</td>
                  <td className="py-4">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      order.type === 'BUY' ? 'bg-blue-50 text-kite-blue' : 'bg-orange-50 text-kite-orange'
                    }`}>
                      {order.type}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="font-medium text-slate-700">{order.instrument}</span>
                  </td>
                  <td className="py-4 text-xs text-slate-500">{order.product}</td>
                  <td className="py-4 text-right text-sm text-slate-600">{order.qty}</td>
                  <td className="py-4 text-right text-sm text-slate-600">{order.avgPrice}</td>
                  <td className="py-4 text-right">
                    <span className={`text-[10px] font-bold ${
                      order.status === 'COMPLETE' ? 'text-profit' : 'text-loss'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab !== 'Orders' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300">
             <Plus size={32} />
          </div>
          <h3 className="text-lg font-medium text-slate-600">No {activeTab} yet</h3>
          <p className="text-sm text-slate-400 mt-1 max-w-xs">
            Create your first {activeTab.toLowerCase()} to see them listed here.
          </p>
          <button className="mt-6 bg-kite-blue text-white px-6 py-2 rounded font-medium text-sm hover:bg-blue-600 shadow-sm transition-all">
             Create {activeTab === 'GTT' ? 'GTT' : activeTab === 'Baskets' ? 'Basket' : activeTab === 'SIP' ? 'SIP' : 'Alert'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;
