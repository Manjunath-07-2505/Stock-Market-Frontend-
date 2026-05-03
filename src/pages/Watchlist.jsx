import React from 'react';
import { ListTodo, Search, Trash2, ArrowUpRight, ArrowDownRight, ExternalLink } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const Watchlist = () => {
  const navigate = useNavigate();
  const watchlist = [
    { symbol: 'TCS', name: 'Tata Consultancy', price: '4,120.50', change: '+135.20', percent: '+3.45%', trend: 'up' },
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: '2,985.00', change: '+61.20', percent: '+2.10%', trend: 'up' },
    { symbol: 'INFY', name: 'Infosys Ltd', price: '1,620.30', change: '-32.10', percent: '-1.95%', trend: 'down' },
    { symbol: 'ZOMATO', name: 'Zomato Ltd', price: '185.40', change: '+5.20', percent: '+2.88%', trend: 'up' },
    { symbol: 'TATASTEEL', name: 'Tata Steel', price: '148.20', change: '-2.10', percent: '-1.40%', trend: 'down' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ListTodo className="text-primary-500" size={32} />
            My Watchlist
          </h1>
          <p className="text-slate-400 mt-2">Track your favorite stocks and indices in one place.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input type="text" placeholder="Add stock..." className="bg-white/5 border border-panel rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 w-64" />
          </div>
          <Button variant="primary">Create New List</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {watchlist.map((stock) => (
          <Card key={stock.symbol} hover className="group p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-panel group-hover:border-primary-500 transition-colors">
                  <span className="font-bold text-white">{stock.symbol[0]}</span>
                </div>
                <div>
                  <h3 className="font-bold text-white group-hover:text-primary-400 transition-colors cursor-pointer" onClick={() => navigate(`/stock/${stock.symbol}`)}>
                    {stock.symbol}
                  </h3>
                  <p className="text-xs text-slate-500">{stock.name}</p>
                </div>
              </div>
              <button className="text-slate-600 hover:text-loss transition-colors opacity-0 group-hover:opacity-100">
                <Trash2 size={16} />
              </button>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <p className="text-2xl font-bold text-white">₹{stock.price}</p>
                <div className={`flex items-center gap-1 text-xs font-bold mt-1 ${stock.trend === 'up' ? 'text-profit' : 'text-loss'}`}>
                  {stock.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stock.change} ({stock.percent})
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate(`/stock/${stock.symbol}`)}>
                Details <ExternalLink size={14} className="ml-2" />
              </Button>
            </div>
          </Card>
        ))}

        <button className="border-2 border-dashed border-panel rounded-xl p-6 flex flex-col items-center justify-center gap-3 text-slate-500 hover:border-primary-500/50 hover:text-primary-400 transition-all group">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary-500/10 transition-all">
            <Search size={24} />
          </div>
          <span className="font-medium">Discover more stocks</span>
        </button>
      </div>
    </div>
  );
};

export default Watchlist;
