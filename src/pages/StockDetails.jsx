import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Activity, 
  BarChart3, 
  Info,
  Plus,
  Minus,
  Share2,
  Bookmark
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import PriceChart from '../components/charts/PriceChart';

const StockDetails = () => {
  const { symbol } = useParams();
  const [timeRange, setTimeRange] = useState('1D');

  const mockChartData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    price: 4000 + Math.random() * 200 - 100,
  }));

  const stockInfo = {
    symbol: symbol || 'TCS',
    name: 'Tata Consultancy Services Ltd.',
    price: '4,120.50',
    change: '+135.20',
    percent: '+3.45%',
    prevClose: '3,985.30',
    open: '4,010.00',
    high: '4,150.00',
    low: '3,995.00',
    volume: '2.5M',
    marketCap: '14.8T',
    pe: '28.5',
    dividend: '1.2%',
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center border border-panel">
            <span className="text-xl font-bold text-slate-700">{stockInfo.symbol[0]}</span>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-medium text-slate-700">{stockInfo.symbol}</h1>
              <span className="px-2 py-0.5 rounded bg-slate-50 text-[10px] text-slate-400 border border-panel">NSE</span>
            </div>
            <p className="text-slate-400 text-sm">{stockInfo.name}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Bookmark size={16} className="mr-2" /> Watchlist</Button>
          <Button variant="outline" size="sm"><Share2 size={16} /></Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Price Chart */}
          <Card className="h-[520px] flex flex-col">
            <div className="flex justify-between items-end mb-8">
              <div>
                <div className="flex items-end gap-3 mb-1">
                  <h2 className="text-4xl font-light text-slate-700">₹{stockInfo.price}</h2>
                  <span className="text-profit font-medium flex items-center mb-2 text-sm">
                    <TrendingUp size={16} className="mr-1" /> {stockInfo.change} ({stockInfo.percent})
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 flex items-center gap-1 uppercase tracking-wider">
                  <Clock size={12} /> Real-time price as of 15:30 IST
                </p>
              </div>
              <div className="flex bg-slate-50 p-1 rounded border border-panel">
                {['1D', '1W', '1M', '1Y', '5Y', 'ALL'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1.5 rounded text-[10px] font-bold transition-all ${
                      timeRange === range 
                        ? 'bg-kite-blue text-white shadow-sm' 
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 min-h-0 bg-slate-50/50 rounded-lg p-4">
              <PriceChart data={mockChartData} color="#387ed1" />
            </div>
          </Card>

          {/* Key Stats */}
          <Card>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Info size={16} className="text-slate-400" /> Key Statistics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-12">
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">Prev Close</p>
                <p className="font-medium text-slate-700">{stockInfo.prevClose}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">Day High</p>
                <p className="font-medium text-slate-700">{stockInfo.high}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">Day Low</p>
                <p className="font-medium text-slate-700">{stockInfo.low}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">Volume</p>
                <p className="font-medium text-slate-700">{stockInfo.volume}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">Market Cap</p>
                <p className="font-medium text-slate-700">{stockInfo.marketCap}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">P/E Ratio</p>
                <p className="font-medium text-slate-700">{stockInfo.pe}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">Dividend</p>
                <p className="font-medium text-slate-700">{stockInfo.dividend}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 uppercase">52W High</p>
                <p className="font-medium text-slate-700">4,250.00</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Action Card */}
          <Card className="border-t-4 border-t-kite-blue">
            <h3 className="text-sm font-bold text-slate-600 mb-6 uppercase tracking-wider">Trade {stockInfo.symbol}</h3>
            <div className="flex gap-2 mb-8">
              <button className="flex-1 py-3 rounded bg-blue-50 text-kite-blue font-bold text-xs hover:bg-blue-100 transition-all border border-blue-100 shadow-sm">
                BUY
              </button>
              <button className="flex-1 py-3 rounded bg-orange-50 text-kite-orange font-bold text-xs hover:bg-orange-100 transition-all border border-orange-100 shadow-sm">
                SELL
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-bold text-slate-400 mb-2 block uppercase tracking-widest">QUANTITY</label>
                <div className="flex items-center bg-white rounded border border-panel focus-within:border-kite-blue transition-colors overflow-hidden">
                  <button className="p-3 text-slate-400 hover:text-kite-blue hover:bg-slate-50"><Minus size={14} /></button>
                  <input type="number" defaultValue="1" className="bg-transparent w-full text-center font-bold text-slate-700 focus:outline-none text-sm" />
                  <button className="p-3 text-slate-400 hover:text-kite-blue hover:bg-slate-50"><Plus size={14} /></button>
                </div>
              </div>
              <div className="pt-6 border-t border-panel">
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-slate-400">Required Margin</span>
                  <span className="text-xs font-medium text-slate-700">₹{stockInfo.price}</span>
                </div>
                <div className="flex justify-between mb-8">
                  <span className="text-xs text-slate-400">Available Balance</span>
                  <span className="text-xs font-bold text-kite-blue">₹45,230.00</span>
                </div>
                <Button className="w-full py-4 text-sm uppercase tracking-widest font-bold shadow-sm">Place Order</Button>
              </div>
            </div>
          </Card>

          {/* AI Recommendation */}
          <div className="bg-slate-50 p-6 rounded-lg border border-panel">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Activity size={16} className="text-kite-blue" /> AI Insights
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded bg-white border border-panel shadow-sm">
                <p className="text-[10px] font-bold text-profit mb-2 uppercase tracking-wider">Bullish Sentiment</p>
                <p className="text-xs text-slate-500 leading-relaxed">Our AI predicts a 2.4% upside potential in the next 7 days based on technical patterns and sentiment analysis.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-profit w-[78%]"></div>
                </div>
                <span className="text-[10px] font-bold text-slate-500">78% Confidence</span>
              </div>
              <Button variant="ghost" className="w-full text-[10px] font-bold tracking-wider" onClick={() => window.location.href='/predictions'}>VIEW PREDICTIONS <ChevronRight size={12} /></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockDetails;
