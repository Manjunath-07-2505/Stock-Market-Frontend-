import React from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight, 
  PieChart as PieChartIcon, 
  BarChart,
  MoreVertical
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

import AssetPieChart from '../components/charts/AssetPieChart';

const Portfolio = () => {
  const investments = [
    { symbol: 'TCS', qty: 15, avgPrice: '3,850.00', current: '4,120.50', pnl: '+4,057.50', pnlPercent: '+7.02%', trend: 'up' },
    { symbol: 'RELIANCE', qty: 25, avgPrice: '2,750.00', current: '2,985.00', pnl: '+5,875.00', pnlPercent: '+8.55%', trend: 'up' },
    { symbol: 'INFY', qty: 40, avgPrice: '1,650.00', current: '1,620.30', pnl: '-1,188.00', pnlPercent: '-1.80%', trend: 'down' },
    { symbol: 'HDFCBANK', qty: 50, avgPrice: '1,520.00', current: '1,445.20', pnl: '-3,740.00', pnlPercent: '-4.92%', trend: 'down' },
  ];

  const allocationData = [
    { label: 'IT', value: 40 },
    { label: 'Banking', value: 30 },
    { label: 'Energy', value: 20 },
    { label: 'Pharma', value: 10 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white">Portfolio</h1>
          <p className="text-slate-400 mt-1">Manage your investments and track performance.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline"><BarChart size={18} className="mr-2" /> Analysis</Button>
          <Button variant="primary">Add Funds</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary-600 to-primary-800 border-none shadow-2xl shadow-primary-500/20 text-white p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-primary-100 text-sm font-medium uppercase tracking-wider mb-1">Total Portfolio Value</p>
              <h2 className="text-4xl font-black">₹4,12,580.00</h2>
            </div>
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
              <Wallet size={24} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-primary-100 text-xs mb-1 uppercase font-bold tracking-tight">Total P&L</p>
              <p className="text-xl font-bold text-white flex items-center gap-1">
                <ArrowUpRight size={20} /> ₹12,450.50
              </p>
            </div>
            <div>
              <p className="text-primary-100 text-xs mb-1 uppercase font-bold tracking-tight">Day's P&L</p>
              <p className="text-xl font-bold text-white flex items-center gap-1">
                <ArrowUpRight size={20} /> ₹1,850.20
              </p>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Asset Allocation</h3>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
             <div className="flex-1 w-full min-h-[280px]">
               <AssetPieChart data={allocationData} />
             </div>
             <div className="flex flex-row md:flex-col gap-8 md:gap-4 pr-4">
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Top Sector</p>
                  <p className="text-xl font-black text-white">Information Tech</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Status</p>
                  <span className="inline-block px-2 py-0.5 bg-terminal-green/10 text-terminal-green text-[10px] font-bold rounded border border-terminal-green/20 uppercase">Optimal Diversification</span>
                </div>
             </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Your Holdings</h2>
          <div className="relative">
            <input type="text" placeholder="Search holdings..." className="bg-white/5 border border-panel rounded-lg py-2 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-panel">
                <th className="pb-4 font-bold text-slate-400 text-sm">Instrument</th>
                <th className="pb-4 font-bold text-slate-400 text-sm">Qty.</th>
                <th className="pb-4 font-bold text-slate-400 text-sm">Avg. Cost</th>
                <th className="pb-4 font-bold text-slate-400 text-sm">LTP</th>
                <th className="pb-4 font-bold text-slate-400 text-sm">Cur. Val</th>
                <th className="pb-4 font-bold text-slate-400 text-sm">P&L</th>
                <th className="pb-4 font-bold text-slate-400 text-sm text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {investments.map((inv) => (
                <tr key={inv.symbol} className="group hover:bg-white/5 transition-colors">
                  <td className="py-4">
                    <span className="font-bold text-white block">{inv.symbol}</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">NSE</span>
                  </td>
                  <td className="py-4 text-white font-medium">{inv.qty}</td>
                  <td className="py-4 text-slate-300">₹{inv.avgPrice}</td>
                  <td className="py-4 text-white font-medium">₹{inv.current}</td>
                  <td className="py-4 text-white font-medium">₹{(parseFloat(inv.current.replace(',', '')) * inv.qty).toLocaleString()}</td>
                  <td className="py-4">
                    <div className={`flex items-center gap-1 font-bold ${inv.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                      {inv.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {inv.pnlPercent}
                    </div>
                    <div className={`text-[10px] font-bold ${inv.trend === 'up' ? 'text-profit/60' : 'text-loss/60'}`}>
                      ₹{inv.pnl}
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 text-slate-500 hover:text-white"><MoreVertical size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Portfolio;
