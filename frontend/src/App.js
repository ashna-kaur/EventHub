import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { initializeSocket } from './services/socket';
import Navbar from './components/Navbar';
import NotificationPanel from './components/NotificationPanel';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EventsPage from './pages/EventsPage';
import './App.css';

function App() {
  const { token, user } = useAuthStore();
  const [showNotifications, setShowNotifications] = useState(false);

  // Initialize socket connection when user logs in
  useEffect(() => {
    if (token) {
      initializeSocket(token);
    }
  }, [token]);

  return (
    <Router>
      <div className="App">
        {/* Navigation Bar with Notification Toggle */}
        <Navbar onNotificationClick={() => setShowNotifications(!showNotifications)} />
        {/* Notification Panel - Conditionally Rendered */}
        {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}

        {/* Application Routes */}
        <Routes>
          {/* Public Authentication Routes */}
          <Route path="/login" element={!token ? <LoginPage /> : <Navigate to="/events" />} />
          <Route path="/register" element={!token ? <RegisterPage /> : <Navigate to="/events" />} />
          
          {/* Public Event Routes */}
          <Route path="/events" element={<EventsPage />} />

          {/* Protected User Routes */}
          <Route
            path="/dashboard"
            element={token ? <div>Dashboard</div> : <Navigate to="/login" />}
          />

          {/* Admin Only Routes */}
          {user?.role === 'admin' && (
            <Route path="/admin" element={<div>Admin Panel</div>} />
          )}

          {/* Default Routes */}
          <Route path="/" element={<Navigate to="/events" />} />
          <Route path="*" element={<Navigate to="/events" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
