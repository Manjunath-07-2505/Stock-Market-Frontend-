import React from 'react';
import { Plus, ArrowDownCircle, Info } from 'lucide-react';

const Funds = () => {
  return (
    <div className="space-y-10 animate-fade-in max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Equity Section */}
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-panel pb-4">
             <h2 className="text-xl font-medium text-slate-700">Equity</h2>
             <div className="flex gap-2">
                <button className="bg-profit text-white px-4 py-2 rounded text-sm font-bold flex items-center gap-2 hover:bg-green-600 transition-colors shadow-sm">
                   <Plus size={16} /> ADD FUNDS
                </button>
                <button className="bg-kite-blue text-white px-4 py-2 rounded text-sm font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-sm">
                   <ArrowDownCircle size={16} /> WITHDRAW
                </button>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-y-8 gap-x-12">
             <div>
                <p className="text-3xl font-light text-slate-700">4,52,140.00</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider flex items-center gap-1">
                   Available margin <Info size={12} />
                </p>
             </div>
             <div>
                <p className="text-3xl font-light text-slate-700">0.00</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Used margin</p>
             </div>
             
             <div className="col-span-2 border-t border-panel pt-6 space-y-4">
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Opening balance</span>
                   <span className="text-slate-700 font-medium">4,52,140.00</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Payin</span>
                   <span className="text-slate-700 font-medium">0.00</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Payout</span>
                   <span className="text-slate-700 font-medium">0.00</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Span</span>
                   <span className="text-slate-700 font-medium">0.00</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-500">Exposure</span>
                   <span className="text-slate-700 font-medium">0.00</span>
                </div>
             </div>
          </div>
        </div>

        {/* Commodity Section */}
        <div className="space-y-6 opacity-60">
           <div className="flex justify-between items-center border-b border-panel pb-4">
              <h2 className="text-xl font-medium text-slate-700">Commodity</h2>
           </div>
           
           <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-panel rounded-xl">
              <p className="text-sm text-slate-500 max-w-xs">
                 Commodity segment is not activated. 
                 <button className="text-kite-blue font-bold ml-1 hover:underline">Activate now</button>
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Funds;
