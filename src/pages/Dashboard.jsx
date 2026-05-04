import React from 'react';
import { 
  TrendingUp, 
  User,
  Activity,
  Briefcase,
  AlertCircle,
  FileText
} from 'lucide-react';
import PriceChart from '../components/charts/PriceChart';

const Dashboard = () => {
  return (
    <div className="animate-fade-in w-full px-8 py-2">
      {/* Top Section */}
      <div className="mb-10 bg-white border-b border-slate-100 p-6 -mx-8">
        <h1 className="text-2xl font-light text-slate-800">Hi, Manjunatha R</h1>
      </div>

      <div className="space-y-16">
        {/* Equity & Commodity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-slate-100 pb-12">
          {/* Equity */}
          <div className="pr-12">
            <div className="flex items-center gap-2 text-slate-400 mb-8">
               <User size={16} />
               <h2 className="text-xs font-medium uppercase tracking-wider">Equity</h2>
            </div>
            <div className="flex justify-between items-end">
               <div>
                  <p className="text-[44px] font-light text-slate-800 leading-none">1<span className="text-xl ml-1 text-slate-400 font-light">L</span></p>
                  <p className="text-[10px] text-slate-400 mt-3 uppercase tracking-widest font-bold">Margin available</p>
               </div>
               <div className="text-right">
                  <p className="text-[11px] text-slate-400">Margins used <span className="text-slate-800 font-medium ml-4">0</span></p>
                  <p className="text-[11px] text-slate-400 mt-2">Opening balance <span className="text-slate-800 font-medium ml-4">1L</span></p>
                  <p className="text-[10px] text-kite-blue mt-6 font-bold cursor-pointer hover:underline uppercase flex items-center justify-end gap-1">
                     <TrendingUp size={12} /> View statement
                  </p>
               </div>
            </div>
          </div>

          {/* Commodity */}
          <div className="pl-12 border-l border-slate-100">
            <div className="flex items-center gap-2 text-slate-400 mb-8">
               <Activity size={16} />
               <h2 className="text-xs font-medium uppercase tracking-wider">Commodity</h2>
            </div>
            <div className="flex justify-between items-end">
               <div>
                  <p className="text-[44px] font-light text-slate-800 leading-none">50<span className="text-xl ml-1 text-slate-400 font-light">k</span></p>
                  <p className="text-[10px] text-slate-400 mt-3 uppercase tracking-widest font-bold">Margin available</p>
               </div>
               <div className="text-right">
                  <p className="text-[11px] text-slate-400">Margins used <span className="text-slate-800 font-medium ml-4">0</span></p>
                  <p className="text-[11px] text-slate-400 mt-2">Opening balance <span className="text-slate-800 font-medium ml-4">50k</span></p>
                  <p className="text-[10px] text-kite-blue mt-6 font-bold cursor-pointer hover:underline uppercase flex items-center justify-end gap-1">
                     <TrendingUp size={12} /> View statement
                  </p>
               </div>
            </div>
          </div>
        </div>

        {/* Holdings Section */}
        <div className="relative border-b border-slate-100 pb-16">
          <div className="flex items-center gap-2 text-slate-400 mb-12">
             <Briefcase size={16} />
             <h2 className="text-xs font-medium uppercase tracking-wider">Holdings (17)</h2>
          </div>
          
          <div className="flex justify-between items-start">
             <div>
                <p className="text-[52px] font-light text-profit leading-none">2.24<span className="text-xl ml-1 opacity-70">k</span> <span className="text-sm ml-2 font-medium">+16.90%</span></p>
                <p className="text-[10px] text-slate-400 mt-3 uppercase tracking-widest font-bold">P&L</p>
             </div>
             <div className="text-right flex flex-col gap-2">
                <p className="text-xs text-slate-400">Current value <span className="text-slate-800 font-medium ml-12">15.46k</span></p>
                <p className="text-xs text-slate-400">Investment <span className="text-slate-800 font-medium ml-12">13.23k</span></p>
             </div>
          </div>

          {/* Multi-color Bar Chart */}
          <div className="mt-12">
             <div className="h-12 w-full rounded-sm overflow-hidden flex shadow-inner">
                <div className="h-full bg-[#4183c4]" style={{ width: '15%' }}></div>
                <div className="h-full bg-[#4facfe]" style={{ width: '12%' }}></div>
                <div className="h-full bg-[#00f2fe]" style={{ width: '10%' }}></div>
                <div className="h-full bg-[#667eea]" style={{ width: '13%' }}></div>
                <div className="h-full bg-[#764ba2]" style={{ width: '8%' }}></div>
                <div className="h-full bg-[#f093fb]" style={{ width: '10%' }}></div>
                <div className="h-full bg-[#f5576c]" style={{ width: '7%' }}></div>
                <div className="h-full bg-[#f093fb]" style={{ width: '5%' }}></div>
                <div className="h-full bg-[#f9d423]" style={{ width: '10%' }}></div>
                <div className="h-full bg-[#43e97b]" style={{ width: '10%' }}></div>
             </div>
             
             <div className="flex justify-between items-center mt-6">
                <p className="text-2xl font-medium text-slate-800 tracking-tight">₹15,463.77</p>
                <div className="flex gap-10">
                   <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-4 h-4 rounded-full border-2 border-kite-blue flex items-center justify-center p-[2px]">
                         <div className="w-full h-full rounded-full bg-kite-blue"></div>
                      </div>
                      <span className="text-xs text-slate-500 font-medium group-hover:text-kite-blue transition-colors">Current value</span>
                   </label>
                   <label className="flex items-center gap-2 cursor-pointer group opacity-40">
                      <div className="w-4 h-4 rounded-full border border-slate-300"></div>
                      <span className="text-xs text-slate-400 font-medium group-hover:text-slate-600 transition-colors">Investment value</span>
                   </label>
                   <label className="flex items-center gap-2 cursor-pointer group opacity-40">
                      <div className="w-4 h-4 rounded-full border border-slate-300"></div>
                      <span className="text-xs text-slate-400 font-medium group-hover:text-slate-600 transition-colors">P&L</span>
                   </label>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-24 pt-8">
           {/* Market Overview */}
           <div>
              <div className="flex items-center gap-2 text-slate-500 mb-10">
                 <TrendingUp size={16} />
                 <h2 className="text-xs font-medium uppercase tracking-wider">Market overview</h2>
              </div>
              <div className="relative h-[280px]">
                 <div className="absolute top-0 left-0 flex items-center gap-2 z-10">
                    <div className="w-3 h-3 bg-kite-blue"></div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nifty 50</span>
                 </div>
                 <div className="absolute top-[-30px] right-0 flex flex-col items-end z-10">
                    <p className="text-[11px] font-medium text-slate-600">17624.45 <span className="text-slate-400 ml-2">20 Apr 2023</span></p>
                    <div className="w-2.5 h-2.5 rounded-full bg-kite-blue mt-1 mr-[-5px] border-2 border-white"></div>
                 </div>
                 <PriceChart 
                    data={[
                      { time: 'Jul 22', price: 15500 },
                      { time: 'Aug 22', price: 16500 },
                      { time: 'Sep 22', price: 16200 },
                      { time: 'Oct 22', price: 16800 },
                      { time: 'Nov 22', price: 17200 },
                      { time: 'Dec 22', price: 17000 },
                      { time: 'Jan 23', price: 17300 },
                      { time: 'Feb 23', price: 16800 },
                      { time: 'Mar 23', price: 17100 },
                      { time: 'Apr 23', price: 17624.45 },
                    ]} 
                    color="#387ed1" 
                    showFill={false}
                 />
              </div>
           </div>

           {/* Positions */}
           <div>
              <div className="flex items-center gap-2 text-slate-500 mb-10">
                 <FileText size={16} />
                 <h2 className="text-xs font-medium uppercase tracking-wider">Positions (8)</h2>
              </div>
              <div className="space-y-6">
                 {[
                    { name: 'USDINR 23JUN FUT (NRML)', value: 230, color: 'bg-kite-orange' },
                    { name: '11th 23MAY 18700 CE (NRML)', value: 160, color: 'bg-kite-orange' },
                    { name: 'USDINR 23MAY FUT (NRML)', value: 140, color: 'bg-kite-orange' },
                    { name: '11th 23MAY 18750 CE (NRML)', value: 90, color: 'bg-kite-orange' },
                    { name: '11th 23MAY 17300 PE (MIS)', value: 85, color: 'bg-kite-orange' },
                    { name: 'IDFCFIRSTB (CNC)', value: 10, color: 'bg-kite-orange' },
                 ].map((pos, i) => (
                    <div key={i} className="flex items-center gap-4">
                       <div className="h-2 flex-1 flex justify-end">
                          <div className={`${pos.color} h-full rounded-sm`} style={{ width: `${pos.value}px` }}></div>
                       </div>
                       <span className="text-[10px] text-slate-400 font-medium truncate w-[150px]">{pos.name}</span>
                    </div>
                 ))}
                 
                 {[
                    { name: 'GOLDPETAL 23MAY FUT (NRML)', value: 50, color: 'bg-kite-blue' },
                    { name: '11th 23MAY 18650 CE (NRML)', value: 120, color: 'bg-kite-blue' },
                 ].map((pos, i) => (
                    <div key={i} className="flex items-center gap-4">
                       <span className="text-[10px] text-slate-400 font-medium text-right w-[150px]">{pos.name}</span>
                       <div className="h-2 flex-1">
                          <div className={`${pos.color} h-full rounded-sm`} style={{ width: `${pos.value}px` }}></div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
