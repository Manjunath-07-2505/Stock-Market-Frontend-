import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bell } from 'lucide-react';
import UserProfile from './UserProfile';

const Navbar = () => {
  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Orders', path: '/orders' },
    { name: 'Holdings', path: '/portfolio' },
    { name: 'Positions', path: '/positions' },
    { name: 'Bids', path: '/bids' },
    { name: 'Funds', path: '/funds' },
  ];

  return (
    <header className="h-[60px] border-b border-slate-100 bg-white sticky top-0 z-30 px-6 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="flex items-center gap-10">
        <img 
          src="/logo_white.png" 
          alt="" 
          className="w-12 h-12 object-contain"
        />
      </div>

      {/* Middle/Right: Navigation & User */}
      <div className="flex items-center gap-10">
        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => `
                text-[13px] font-medium transition-colors
                ${isActive ? 'text-kite-orange' : 'text-slate-500 hover:text-kite-orange'}
              `}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5 border-l border-slate-100 pl-8">
          <button className="text-slate-400 hover:text-kite-orange transition-colors">
            <Bell size={18} />
          </button>
          <UserProfile name="Manjunatha R" role="Pro Trader" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
