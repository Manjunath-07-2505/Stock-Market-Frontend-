import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TrendingUp, Mail, Lock, ArrowRight, Activity } from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    localStorage.setItem('token', 'mock-jwt-token');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 relative overflow-hidden">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-kite-blue rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm rotate-3 group hover:rotate-0 transition-transform duration-300">
            <TrendingUp className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-medium text-slate-700 mb-2 tracking-tight">Kite Login</h1>
          <p className="text-slate-400 text-sm">Sign in to your AI Trading account</p>
        </div>

        <Card className="p-10 shadow-sm border-panel bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full bg-slate-50 border border-panel rounded-lg py-3 pl-11 pr-4 text-slate-700 focus:outline-none focus:border-kite-blue transition-all text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Password</label>
                <Link to="/forgot-password" size="sm" className="text-xs text-kite-blue hover:underline">Forgot Password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-panel rounded-lg py-3 pl-11 pr-4 text-slate-700 focus:outline-none focus:border-kite-blue transition-all text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <Button type="submit" className="w-full py-4 text-sm font-bold shadow-sm uppercase tracking-widest">
              Login <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-panel"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-white px-4 text-slate-400 font-bold tracking-widest">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-2 py-3 border border-panel rounded-lg hover:bg-slate-50 transition-colors font-medium text-slate-600 text-xs">
                 <Activity size={16} /> GitHub
              </button>
              <button type="button" className="flex items-center justify-center gap-2 py-3 border border-panel rounded-lg hover:bg-slate-50 transition-colors font-medium text-slate-600 text-xs">
                 <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" /> Google
              </button>
            </div>
          </form>
        </Card>

        <p className="text-center mt-10 text-slate-400 text-sm">
          Don't have an account? <Link to="/register" className="text-kite-blue font-bold hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
