import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeAttendance from './pages/EmployeeAttendance';
import Header from './components/Header';
import api from './services/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await api.get('/auth/me');
        setUser(response.data.user);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        setIsAuthenticated(false);
      }
    }
    setLoading(false);
  };

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        {isAuthenticated && <Header user={user} onLogout={handleLogout} />}
        
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
                <Navigate to={user?.role === 'admin' ? '/admin' : '/attendance'} /> : 
                <Login onLogin={handleLogin} />
            } 
          />
          
          <Route 
            path="/admin" 
            element={
              isAuthenticated && user?.role === 'admin' ? 
                <AdminDashboard user={user} /> : 
                <Navigate to="/login" />
            } 
          />
          
          <Route 
            path="/attendance" 
            element={
              isAuthenticated ? 
                <EmployeeAttendance user={user} /> : 
                <Navigate to="/login" />
            } 
          />
          
          <Route 
            path="/" 
            element={
              <Navigate to={
                isAuthenticated ? 
                  (user?.role === 'admin' ? '/admin' : '/attendance') : 
                  '/login'
              } />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
