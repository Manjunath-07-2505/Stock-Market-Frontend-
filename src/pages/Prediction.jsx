import React from 'react';
import { 
  BrainCircuit, 
  TrendingUp, 
  Target, 
  ShieldCheck, 
  Zap,
  Info
} from 'lucide-react';
import Card from '../components/ui/Card';
import PriceChart from '../components/charts/PriceChart';

const Prediction = () => {
  const predictions = [
    { 
      symbol: 'TCS', 
      current: '4,120.50', 
      target: '4,285.00', 
      upside: '+3.98%', 
      confidence: 84, 
      trend: 'Bullish',
      timeframe: '15 Days'
    },
    { 
      symbol: 'RELIANCE', 
      current: '2,985.00', 
      target: '3,150.00', 
      upside: '+5.53%', 
      confidence: 76, 
      trend: 'Bullish',
      timeframe: '30 Days'
    },
    { 
      symbol: 'HDFCBANK', 
      current: '1,445.20', 
      target: '1,380.00', 
      upside: '-4.51%', 
      confidence: 62, 
      trend: 'Bearish',
      timeframe: '7 Days'
    },
  ];

  const mockPredictionData = [
    { time: 'Day 1', price: 4120 },
    { time: 'Day 2', price: 4135 },
    { time: 'Day 3', price: 4150 },
    { time: 'Day 4', price: 4145 },
    { time: 'Day 5', price: 4180 },
    { time: 'Day 6', price: 4210 },
    { time: 'Day 7', price: 4250 },
    { time: 'Day 8', price: 4285 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-xl font-medium text-slate-700 flex items-center gap-3">
          <BrainCircuit className="text-kite-blue" size={24} />
          AI Price Predictions
        </h1>
        <p className="text-slate-400 text-sm mt-1">Advanced machine learning models analyzing 100+ indicators to predict market movements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 flex flex-col h-[520px]">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-lg font-medium text-slate-700">TCS Forecast (15-Day)</h2>
              <p className="text-xs text-slate-400 mt-1">Model: LSTM-RNN Neural Network v4.2</p>
            </div>
            <div className="flex gap-6">
              <div className="text-right">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Target Price</p>
                <p className="text-xl font-medium text-profit">₹4,285.00</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Confidence</p>
                <p className="text-xl font-medium text-kite-blue">84%</p>
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-0 bg-slate-50 rounded-lg p-4 mb-6">
            <PriceChart data={mockPredictionData} color="#387ed1" />
          </div>
          <div className="p-4 bg-blue-50/50 rounded border border-blue-100 flex items-center gap-4">
            <ShieldCheck className="text-kite-blue" size={24} />
            <div>
              <p className="text-sm font-bold text-slate-700">AI Verdict: Strong Buy</p>
              <p className="text-xs text-slate-500">TCS shows strong accumulation patterns with a breakout confirmed by RSI and MACD crossovers.</p>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Top AI Picks</h2>
          {predictions.map((pred) => (
            <Card key={pred.symbol} hover className="relative overflow-hidden group border-panel shadow-sm">
              <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-bl-lg ${pred.trend === 'Bullish' ? 'bg-green-50 text-profit' : 'bg-red-50 text-loss'}`}>
                {pred.trend}
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-slate-50 rounded flex items-center justify-center border border-panel group-hover:border-kite-blue transition-colors">
                  <span className="font-bold text-slate-600">{pred.symbol[0]}</span>
                </div>
                <div>
                  <h3 className="font-medium text-slate-700">{pred.symbol}</h3>
                  <p className="text-[10px] text-slate-400">Target in {pred.timeframe}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Target Price</p>
                  <p className={`text-lg font-medium ${pred.trend === 'Bullish' ? 'text-profit' : 'text-loss'}`}>₹{pred.target}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Confidence</p>
                  <p className="text-lg font-medium text-slate-700">{pred.confidence}%</p>
                </div>
              </div>
              <div className="mt-4 h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${pred.trend === 'Bullish' ? 'bg-profit' : 'bg-loss'}`} style={{ width: `${pred.confidence}%` }}></div>
              </div>
            </Card>
          ))}
          
          <div className="bg-slate-50 p-6 rounded border border-panel">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="text-kite-blue" size={20} />
              <h3 className="font-bold text-slate-600 text-sm">How it works?</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our AI engine processes historical data, global news sentiment, and technical indicators in real-time to generate probabilistic forecasts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
