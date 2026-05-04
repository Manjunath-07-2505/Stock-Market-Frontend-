import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TrendingUp, Mail, Lock, ArrowRight, User, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate registration
    localStorage.setItem('token', 'mock-jwt-token');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 relative overflow-hidden">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-kite-blue rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm -rotate-3 group hover:rotate-0 transition-transform duration-300">
            <TrendingUp className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-medium text-slate-700 mb-2 tracking-tight">Create Account</h1>
          <p className="text-slate-400 text-sm">Join the future of AI-powered trading</p>
        </div>

        <Card className="p-10 shadow-sm border-panel bg-white">
          <form onSubmit={handleSubmit} className="space-y-5">
             <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border border-panel rounded-lg py-3 pl-11 pr-4 text-slate-700 focus:outline-none focus:border-kite-blue transition-all text-sm"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full bg-slate-50 border border-panel rounded-lg py-3 pl-11 pr-4 text-slate-700 focus:outline-none focus:border-kite-blue transition-all text-sm"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-panel rounded-lg py-3 pl-11 pr-4 text-slate-700 focus:outline-none focus:border-kite-blue transition-all text-sm"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <div className="mt-1">
                <ShieldCheck size={16} className="text-kite-blue" />
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                By creating an account, you agree to our <span className="text-kite-blue cursor-pointer hover:underline">Terms of Service</span> and <span className="text-kite-blue cursor-pointer hover:underline">Privacy Policy</span>.
              </p>
            </div>

            <Button type="submit" className="w-full py-4 text-sm font-bold shadow-sm uppercase tracking-widest">
              Get Started <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>
          </form>
        </Card>

        <p className="text-center mt-10 text-slate-400 text-sm">
          Already have an account? <Link to="/login" className="text-kite-blue font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
