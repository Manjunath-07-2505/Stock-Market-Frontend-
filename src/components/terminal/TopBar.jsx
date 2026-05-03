import React from 'react';
import { Search, User, Bell, TrendingUp, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const TopBar = () => {
  return (
    <header className="h-12 border-b border-panel bg-surface flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-terminal-blue" size={20} />
          <span className="font-bold text-sm tracking-tighter">STOCK<span className="text-terminal-blue">AI</span> TERMINAL</span>
        </div>
        
        <div className="hidden md:flex items-center gap-4 text-xxs font-medium text-slate-500 uppercase tracking-widest">
          <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          <span className="text-white border-b-2 border-terminal-blue py-4">Terminal</span>
          <Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
          <Link to="/news" className="hover:text-white transition-colors">News</Link>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
          <input
            type="text"
            placeholder="Search stock (e.g. INF...)"
            className="bg-background border border-panel rounded py-1 pl-8 pr-3 text-xs w-64 focus:outline-none focus:border-terminal-blue focus:ring-1 focus:ring-terminal-blue/20 transition-all"
          />
        </div>

        <div className="flex items-center gap-3 ml-4 border-l border-panel pl-4">
          <button className="text-slate-500 hover:text-white relative">
            <Bell size={16} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-terminal-blue rounded-full"></span>
          </button>
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-7 h-7 rounded bg-terminal-blue/20 flex items-center justify-center text-terminal-blue font-bold text-xs border border-terminal-blue/30 group-hover:bg-terminal-blue/30 transition-all">
              JD
            </div>
            <span className="text-xs font-medium hidden sm:block">John Doe</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
