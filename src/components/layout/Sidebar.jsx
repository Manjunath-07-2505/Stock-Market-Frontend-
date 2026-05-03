import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Briefcase, 
  ListTodo, 
  Newspaper, 
  BrainCircuit,
  Settings,
  LogOut
} from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

const Sidebar = () => {
  const dispatch = useDispatch();

  const menuItems = [
    { name: 'Terminal', icon: TrendingUp, path: '/terminal' },
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Portfolio', icon: Briefcase, path: '/portfolio' },
    { name: 'News', icon: Newspaper, path: '/news' },
    { name: 'Predictions', icon: BrainCircuit, path: '/predictions' },
  ];

  return (
    <aside className="w-64 h-screen glass border-r border-panel flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
            <TrendingUp className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            StockAI
          </span>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-primary-600/20 text-primary-400 border border-primary-600/30' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'}
              `}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-1">
        <NavLink
          to="/settings"
          className={({ isActive }) => `
            flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
            ${isActive 
              ? 'bg-white/10 text-white' 
              : 'text-slate-400 hover:bg-white/5 hover:text-white'}
          `}
        >
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </NavLink>
        <button
          onClick={() => dispatch(logout())}
          className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-loss hover:bg-loss/10 w-full"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
