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
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-panel">
            <span className="text-xl font-bold text-white">{stockInfo.symbol[0]}</span>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{stockInfo.symbol}</h1>
              <span className="px-2 py-0.5 rounded bg-white/5 text-xs text-slate-400 border border-panel">NSE</span>
            </div>
            <p className="text-slate-400">{stockInfo.name}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Bookmark size={16} className="mr-2" /> Watchlist</Button>
          <Button variant="outline" size="sm"><Share2 size={16} /></Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Price Chart */}
          <Card className="h-[500px] flex flex-col">
            <div className="flex justify-between items-end mb-6">
              <div>
                <div className="flex items-end gap-3 mb-1">
                  <h2 className="text-4xl font-bold text-white">₹{stockInfo.price}</h2>
                  <span className="text-profit font-medium flex items-center mb-1">
                    <TrendingUp size={16} className="mr-1" /> {stockInfo.change} ({stockInfo.percent})
                  </span>
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock size={12} /> Real-time price as of 15:30 IST
                </p>
              </div>
              <div className="flex bg-white/5 p-1 rounded-lg border border-panel">
                {['1D', '1W', '1M', '1Y', '5Y', 'ALL'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      timeRange === range 
                        ? 'bg-primary-600 text-white shadow-lg' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 min-h-0">
              <PriceChart data={mockChartData} color="#22c55e" />
            </div>
          </Card>

          {/* Key Stats */}
          <Card>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Info size={18} className="text-primary-400" /> Key Statistics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <p className="text-sm text-slate-400 mb-1">Prev Close</p>
                <p className="font-bold text-white">{stockInfo.prevClose}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Day High</p>
                <p className="font-bold text-white">{stockInfo.high}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Day Low</p>
                <p className="font-bold text-white">{stockInfo.low}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Volume</p>
                <p className="font-bold text-white">{stockInfo.volume}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Market Cap</p>
                <p className="font-bold text-white">{stockInfo.marketCap}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">P/E Ratio</p>
                <p className="font-bold text-white">{stockInfo.pe}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Dividend Yield</p>
                <p className="font-bold text-white">{stockInfo.dividend}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">52W High</p>
                <p className="font-bold text-white">4,250.00</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Action Card */}
          <Card className="border-t-4 border-t-primary-500">
            <h3 className="text-lg font-bold text-white mb-4">Trade {stockInfo.symbol}</h3>
            <div className="flex gap-2 mb-6">
              <button className="flex-1 py-3 rounded-xl bg-profit/10 border border-profit/20 text-profit font-bold hover:bg-profit/20 transition-all">
                BUY
              </button>
              <button className="flex-1 py-3 rounded-xl bg-loss/10 border border-loss/20 text-loss font-bold hover:bg-loss/20 transition-all">
                SELL
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 mb-1 block">QUANTITY</label>
                <div className="flex items-center bg-white/5 rounded-xl border border-panel">
                  <button className="p-3 text-slate-400 hover:text-white"><Minus size={16} /></button>
                  <input type="number" defaultValue="1" className="bg-transparent w-full text-center font-bold text-white focus:outline-none" />
                  <button className="p-3 text-slate-400 hover:text-white"><Plus size={16} /></button>
                </div>
              </div>
              <div className="pt-4 border-t border-white/5">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-400">Required Margin</span>
                  <span className="text-sm font-bold text-white">₹{stockInfo.price}</span>
                </div>
                <div className="flex justify-between mb-6">
                  <span className="text-sm text-slate-400">Available Balance</span>
                  <span className="text-sm font-bold text-primary-400">₹45,230.00</span>
                </div>
                <Button className="w-full py-4 text-lg shadow-lg shadow-primary-500/20">Place Order</Button>
              </div>
            </div>
          </Card>

          {/* AI Recommendation */}
          <Card className="bg-gradient-to-br from-primary-900/20 to-surface border-primary-500/20">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Activity size={18} className="text-primary-400" /> AI Insights
            </h3>
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-profit/10 border border-profit/20">
                <p className="text-sm font-bold text-profit mb-1 uppercase tracking-wider">Bullish Sentiment</p>
                <p className="text-xs text-slate-300">Our AI predicts a 2.4% upside potential in the next 7 days based on technical patterns and sentiment analysis.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-profit w-[78%]"></div>
                </div>
                <span className="text-xs font-bold text-slate-300">78% Confidence</span>
              </div>
              <Button variant="outline" className="w-full text-xs" onClick={() => window.location.href='/predictions'}>View Detailed Prediction</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StockDetails;
