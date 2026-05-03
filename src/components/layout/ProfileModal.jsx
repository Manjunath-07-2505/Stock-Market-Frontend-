import React from 'react';
import { X, Mail, MapPin, Briefcase, Info, ExternalLink } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ProfileModal = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-surface border border-panel rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        {/* Header/Cover Area */}
        <div className="h-32 bg-gradient-to-r from-primary-600 to-primary-900 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
          >
            <X size={20} />
          </button>
        </div>

        {/* Profile Info Section */}
        <div className="px-8 pb-8 -mt-16 relative">
          <div className="flex flex-col items-center text-center">
            {/* Profile Image */}
            <div className="w-32 h-32 rounded-full border-4 border-surface bg-surface shadow-2xl overflow-hidden mb-4 ring-4 ring-primary-500/20">
              <img
                src={user.imageUrl || "https://via.placeholder.com/150"}
                alt={user.name}
                className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
              />
            </div>

            <h2 className="text-2xl font-black text-white mb-1">{user.name}</h2>
            <p className="text-primary-400 font-bold text-sm uppercase tracking-widest mb-6">{user.role}</p>

            {/* Info Grid */}
            <div className="w-full space-y-4 text-left mb-8">
              <div className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl border border-panel">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Email Address</p>
                  <p className="text-sm font-medium text-white">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl border border-panel">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Location</p>
                  <p className="text-sm font-medium text-white">{user.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl border border-panel">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400">
                  <Info size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Bio</p>
                  <p className="text-sm font-medium text-white leading-relaxed">{user.bio}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 w-full">
              <Button variant="outline" className="flex-1">Edit Profile</Button>
              <Button variant="primary" className="flex-1 group" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
