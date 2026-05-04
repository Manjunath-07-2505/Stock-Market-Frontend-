import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import TerminalLayout from './components/layout/TerminalLayout';

// Lazy load pages
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Orders = lazy(() => import('./pages/Orders'));
const Positions = lazy(() => import('./pages/Positions'));
const Funds = lazy(() => import('./pages/Funds'));
const Bids = lazy(() => import('./pages/Bids'));
const News = lazy(() => import('./pages/News'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Prediction = lazy(() => import('./pages/Prediction'));

function App() {
  return (
    <Router>
      <Suspense fallback={
        <div className="h-screen w-screen flex items-center justify-center bg-white">
          <div className="w-8 h-8 border-2 border-kite-blue border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Main App Routes */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          
          <Route path="/dashboard" element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          } />

          <Route path="/orders" element={
            <MainLayout>
              <Orders />
            </MainLayout>
          } />

          <Route path="/portfolio" element={
            <MainLayout>
              <Portfolio />
            </MainLayout>
          } />

          <Route path="/positions" element={
            <MainLayout>
              <Positions />
            </MainLayout>
          } />

          <Route path="/funds" element={
            <MainLayout>
              <Funds />
            </MainLayout>
          } />

          <Route path="/bids" element={
            <MainLayout>
              <Bids />
            </MainLayout>
          } />

          <Route path="/news" element={
            <MainLayout>
              <News />
            </MainLayout>
          } />

          <Route path="/predictions" element={
            <MainLayout>
              <Prediction />
            </MainLayout>
          } />

          {/* Terminal Route (Redirect to Dashboard as the new layout handles it) */}
          <Route path="/terminal" element={<Navigate to="/dashboard" />} />

          {/* Redirects */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
