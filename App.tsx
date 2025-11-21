import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Events } from './components/Events';
import { Attendance } from './components/Attendance';
import { Finance } from './components/Finance';
import { UserRole } from './types';

// Mock Auth Provider Context would go here in a real app
// For this demo, we manage simple auth state locally

const AppContent: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.STUDENT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking local storage for token
    const storedAuth = localStorage.getItem('sc_auth');
    if (storedAuth) {
      setIsAuthenticated(true);
      setUserRole(localStorage.getItem('sc_role') as UserRole || UserRole.STUDENT);
    }
    setLoading(false);
  }, []);

  const handleLogin = (role: UserRole) => {
    localStorage.setItem('sc_auth', 'true');
    localStorage.setItem('sc_role', role);
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    localStorage.removeItem('sc_auth');
    localStorage.removeItem('sc_role');
    setIsAuthenticated(false);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen text-primary">Loading ERP System...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={
        !isAuthenticated ? <Auth onLogin={handleLogin} /> : <Navigate to="/" replace />
      } />
      
      <Route path="/" element={
        isAuthenticated ? <Layout onLogout={handleLogout} userRole={userRole} /> : <Navigate to="/login" replace />
      }>
        <Route index element={<Dashboard userRole={userRole} />} />
        <Route path="events" element={<Events userRole={userRole} />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="finance" element={<Finance userRole={userRole} />} />
      </Route>
    </Routes>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}