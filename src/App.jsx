import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import TerminalLayout from './components/layout/TerminalLayout';

// Lazy load pages
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const News = lazy(() => import('./pages/News'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Prediction = lazy(() => import('./pages/Prediction'));

function App() {
  return (
    <Router>
      <Suspense fallback={
        <div className="h-screen w-screen flex items-center justify-center bg-background">
          <div className="w-8 h-8 border-2 border-terminal-blue border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Terminal Route (3-Panel Layout) */}
          <Route path="/terminal" element={<TerminalLayout />} />

          {/* Dashboard, Portfolio, News (Main Layout with Sidebar) */}
          <Route path="/dashboard" element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          } />

          <Route path="/portfolio" element={
            <MainLayout>
              <Portfolio />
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

          {/* Redirects */}
          <Route path="/" element={<Navigate to="/terminal" />} />
          <Route path="*" element={<Navigate to="/terminal" />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
