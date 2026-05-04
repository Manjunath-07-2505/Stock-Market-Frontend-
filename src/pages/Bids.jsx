import React from 'react';
import { Search, ExternalLink } from 'lucide-react';

const Bids = () => {
  const ipos = [
    { name: 'Swiggy Limited', date: '04 Mar - 06 Mar', price: '₹371 - ₹390', status: 'OPEN', logo: 'S' },
    { name: 'NTPC Green Energy', date: '10 Mar - 12 Mar', price: '₹102 - ₹108', status: 'UPCOMING', logo: 'N' },
    { name: 'Sagility India', date: '25 Feb - 27 Feb', price: '₹28 - ₹30', status: 'CLOSED', logo: 'S' },
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-medium text-slate-700">IPOs</h1>
          <p className="text-sm text-slate-400 mt-1">Invest in new companies listing on the stock market.</p>
        </div>
        <button className="text-kite-blue text-sm font-bold flex items-center gap-1 hover:underline">
          IPO FAQ <ExternalLink size={14} />
        </button>
      </div>

      <div className="bg-white border border-panel rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-panel bg-slate-50">
              <th className="py-4 px-6 font-medium text-slate-500 text-xs uppercase tracking-wider">Company</th>
              <th className="py-4 px-6 font-medium text-slate-500 text-xs uppercase tracking-wider">Listing Date</th>
              <th className="py-4 px-6 font-medium text-slate-500 text-xs uppercase tracking-wider">Price Range</th>
              <th className="py-4 px-6 font-medium text-slate-500 text-xs uppercase tracking-wider text-right">Status / Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-panel">
            {ipos.map((ipo, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="py-6 px-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-600">
                       {ipo.logo}
                    </div>
                    <div>
                      <span className="font-medium text-slate-700 block">{ipo.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase tracking-tighter">MAINLINE IPO</span>
                    </div>
                  </div>
                </td>
                <td className="py-6 px-6 text-sm text-slate-600">{ipo.date}</td>
                <td className="py-6 px-6 text-sm text-slate-600 font-medium">{ipo.price}</td>
                <td className="py-6 px-6 text-right">
                  {ipo.status === 'OPEN' ? (
                    <button className="bg-kite-blue text-white px-6 py-2 rounded text-xs font-bold hover:bg-blue-600 shadow-sm transition-all">
                       APPLY
                    </button>
                  ) : (
                    <span className={`text-[10px] font-bold px-3 py-1 rounded border ${
                      ipo.status === 'UPCOMING' ? 'text-kite-blue border-blue-100 bg-blue-50' : 'text-slate-400 border-slate-100 bg-slate-50'
                    }`}>
                      {ipo.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-slate-50 p-6 rounded-xl border border-panel">
            <h3 className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-4">Government Securities</h3>
            <p className="text-sm text-slate-500">Invest in G-Secs, T-Bills, and State Development Loans.</p>
            <button className="mt-4 text-kite-blue text-xs font-bold hover:underline">LEARN MORE</button>
         </div>
         <div className="bg-slate-50 p-6 rounded-xl border border-panel">
            <h3 className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-4">Corporate Bonds</h3>
            <p className="text-sm text-slate-500">Invest in high-yielding corporate debt instruments.</p>
            <button className="mt-4 text-kite-blue text-xs font-bold hover:underline">LEARN MORE</button>
         </div>
      </div>
    </div>
  );
};

export default Bids;
