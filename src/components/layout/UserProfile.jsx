import React, { useState } from 'react';
import { User, Settings, LogOut, ChevronDown } from 'lucide-react';
import profileImg from '../../assets/profile.jpg';
import ProfileModal from './ProfileModal';

const UserProfile = ({ name = "Manjunatha R", role = "Pro Trader" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const userData = {
    name: "Manjunatha R",
    role: "Pro Trader",
    email: "manjunatha.r@example.com",
    location: "Karnataka, India",
    bio: "AI & Stock Market Enthusiast. Focused on quantitative trading strategies and machine learning in finance.",
    imageUrl: profileImg
  };

  return (
    <div className="relative">
      <div 
        className="flex items-center gap-3 pl-2 cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="text-right hidden md:block">
          <p className="text-sm font-bold text-white group-hover:text-primary-400 transition-colors">{name}</p>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{role}</p>
        </div>
        
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center border-2 border-panel shadow-lg group-hover:ring-2 group-hover:ring-primary-500/50 transition-all duration-300 overflow-hidden">
             {userData.imageUrl ? (
               <img src={userData.imageUrl} alt={name} className="w-full h-full object-cover" />
             ) : (
               <User className="text-white" size={20} />
             )}
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-background border border-panel rounded-full flex items-center justify-center">
            <ChevronDown size={10} className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 mt-3 w-48 bg-surface border border-panel rounded-xl shadow-2xl z-50 py-2 animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => {
                setIsProfileModalOpen(true);
                setIsOpen(false);
              }}
              className="w-full px-4 py-2 text-left text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white flex items-center gap-3 transition-colors"
            >
              <User size={14} /> Profile
            </button>
            <button className="w-full px-4 py-2 text-left text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white flex items-center gap-3 transition-colors">
              <Settings size={14} /> Settings
            </button>
            <div className="my-2 border-t border-panel"></div>
            <button className="w-full px-4 py-2 text-left text-xs font-medium text-loss hover:bg-loss/10 flex items-center gap-3 transition-colors">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </>
      )}

      {/* Profile Detail Modal */}
      <ProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
        user={userData}
      />
    </div>
  );
};

export default UserProfile;
