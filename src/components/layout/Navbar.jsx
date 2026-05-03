import React from 'react';
import { Search, Bell } from 'lucide-react';
import UserProfile from './UserProfile';

const Navbar = () => {
  return (
    <header className="h-16 border-b border-panel glass sticky top-0 z-30 px-8 flex items-center justify-between">
      <div className="w-96">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search stocks, indices, etc..."
            className="w-full bg-white/5 border border-panel rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full border-2 border-[#121212]"></span>
        </button>
        <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
        <UserProfile name="Manjunatha R" role="Pro Trader" />
      </div>
    </header>
  );
};

export default Navbar;
