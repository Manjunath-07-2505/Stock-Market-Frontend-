import React from 'react';
import {
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter
} from 'lucide-react';
import AssetPieChart from '../components/charts/AssetPieChart';

const Portfolio = () => {
  const investments = [
    { symbol: 'TCS', qty: 15, avgPrice: '3,850.00', current: '4,120.50', pnl: '+4,057.50', pnlPercent: '+7.02%', trend: 'up' },
    { symbol: 'RELIANCE', qty: 25, avgPrice: '2,750.00', current: '2,985.00', pnl: '+5,875.00', pnlPercent: '+8.55%', trend: 'up' },
    { symbol: 'INFY', qty: 40, avgPrice: '1,650.00', current: '1,620.30', pnl: '-1,188.00', pnlPercent: '-1.80%', trend: 'down' },
    { symbol: 'HDFCBANK', qty: 50, avgPrice: '1,520.00', current: '1,445.20', pnl: '-3,740.00', pnlPercent: '-4.92%', trend: 'down' },
    { symbol: 'ZOMATO', qty: 100, avgPrice: '120.00', current: '185.40', pnl: '+6,540.00', pnlPercent: '+54.5%', trend: 'up' },
  ];

  const summary = {
    totalInvestment: '3,85,420.00',
    currentValue: '4,24,560.00',
    totalPnl: '+39,140.00',
    totalPnlPercent: '+10.15%'
  };

  const allocationData = [
    { label: 'IT', value: 45, color: '#387ed1' },
    { label: 'Banking', value: 25, color: '#4caf50' },
    { label: 'Energy', value: 15, color: '#ff9800' },
    { label: 'Others', value: 15, color: '#9c27b0' },
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-medium text-slate-700">Holdings ({investments.length})</h1>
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-6 border-y border-panel">
        <div>
          <p className="text-sm text-slate-400 mb-1">Total Investment</p>
          <p className="text-2xl font-light text-slate-700">{summary.totalInvestment}</p>
        </div>
        <div>
          <p className="text-sm text-slate-400 mb-1">Current Value</p>
          <p className="text-2xl font-light text-slate-700">{summary.currentValue}</p>
        </div>
        <div>
          <p className="text-sm text-slate-400 mb-1">Total P&L</p>
          <p className="text-2xl font-medium text-profit">{summary.totalPnl} ({summary.totalPnlPercent})</p>
        </div>
        <div className="flex justify-end items-center">
          <div className="w-24 h-24">
            <AssetPieChart data={allocationData} />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-panel">
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider">Instrument</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Qty.</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Avg. Cost</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">LTP</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Cur. Val</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">P&L</th>
              <th className="py-4 font-medium text-slate-400 text-xs uppercase tracking-wider text-right">Net Chg.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-panel">
            {investments.map((inv) => (
              <tr key={inv.symbol} className="hover:bg-slate-50 transition-colors group">
                <td className="py-4">
                  <span className="font-medium text-slate-700 block">{inv.symbol}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-tighter">NSE</span>
                </td>
                <td className="py-4 text-right text-slate-600 font-medium">{inv.qty}</td>
                <td className="py-4 text-right text-slate-600">{inv.avgPrice}</td>
                <td className="py-4 text-right text-slate-600 font-medium">{inv.current}</td>
                <td className="py-4 text-right text-slate-600 font-medium">
                  {(parseFloat(inv.current.replace(',', '')) * inv.qty).toLocaleString()}
                </td>
                <td className={`py-4 text-right font-medium ${inv.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                  {inv.pnl}
                </td>
                <td className={`py-4 text-right font-medium ${inv.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                  {inv.pnlPercent}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Portfolio;
