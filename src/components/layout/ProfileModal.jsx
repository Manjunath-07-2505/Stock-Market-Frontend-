import React from 'react';
import { X, Mail, MapPin, Info } from 'lucide-react';
import Button from '../ui/Button';

const ProfileModal = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-[440px] bg-[#1a1a1a] border border-white/5 rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        {/* Header/Cover Area with Gradient */}
        <div className="h-32 bg-gradient-to-b from-[#3b82f6] to-[#1a1a1a] relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-1.5 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors backdrop-blur-md"
          >
            <X size={18} />
          </button>
        </div>

        {/* Profile Info Section */}
        <div className="px-10 pb-12 -mt-16 relative">
          <div className="flex flex-col items-center">
            {/* Profile Image with 'imgbb.com image not found' look as per user's image */}
            <div className="w-32 h-32 rounded-full border-[6px] border-[#1a1a1a] bg-[#1e293b] shadow-2xl overflow-hidden mb-6 flex flex-col items-center justify-center text-center">
              <div className="bg-[#387ed1] w-full h-full flex flex-col items-center justify-center p-4">
                <span className="text-white font-bold text-xs">imgbb.com</span>
                <span className="text-white/70 text-[10px] mt-1 italic leading-tight">image not found</span>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white mb-1">{user.name}</h2>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-[0.2em] mb-10">{user.role}</p>

            {/* Info Items */}
            <div className="w-full space-y-4 mb-12">
              {/* Email */}
              <div className="flex items-center gap-5 p-5 bg-[#262626] rounded-2xl border border-white/5 group hover:bg-[#2a2a2a] transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#333] flex items-center justify-center text-slate-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Email Address</p>
                  <p className="text-sm font-medium text-white">{user.email}</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-5 p-5 bg-[#262626] rounded-2xl border border-white/5 group hover:bg-[#2a2a2a] transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#333] flex items-center justify-center text-slate-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-sm font-medium text-white">{user.location}</p>
                </div>
              </div>

              {/* Bio */}
              <div className="flex items-start gap-5 p-5 bg-[#262626] rounded-2xl border border-white/5 group hover:bg-[#2a2a2a] transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#333] flex items-center justify-center text-slate-400 shrink-0">
                  <Info size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 leading-none">Bio</p>
                  <p className="text-sm font-medium text-white/80 leading-relaxed">
                    {user.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 w-full">
              <button className="flex-1 py-4 px-6 rounded-xl border border-white/10 text-white font-bold text-sm hover:bg-white/5 transition-colors">
                Edit Profile
              </button>
              <button 
                onClick={onClose}
                className="flex-1 py-4 px-6 rounded-xl border border-white/10 text-white font-bold text-sm hover:bg-white/5 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
