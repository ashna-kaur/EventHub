import React, { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { FiLogOut, FiUser, FiBell } from 'react-icons/fi';

const Navbar = ({ onNotificationClick }) => {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-blue-600">
              EventHub
            </a>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <a href="/events" className="text-gray-700 hover:text-blue-600 transition">
              Discover Events
            </a>
            {user?.role === 'admin' && (
              <a href="/admin" className="text-gray-700 hover:text-blue-600 transition">
                Admin
              </a>
            )}
          </div>

          {/* Right Side Menu */}
          {user ? (
            <div className="flex items-center space-x-6">
              {/* Notification Button */}
              <button
                onClick={onNotificationClick}
                className="relative text-gray-700 hover:text-blue-600"
              >
                <FiBell size={24} />
              </button>

              {/* User Profile Link */}
              <a
                href="/dashboard"
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
              >
                <FiUser size={20} />
                <span className="hidden sm:inline">{user.firstName || user.username}</span>
              </a>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="flex items-center space-x-2 text-red-600 hover:text-red-700"
              >
                <FiLogOut size={20} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <div className="space-x-4">
              <a href="/login" className="text-blue-600 hover:text-blue-700">
                Login
              </a>
              <a href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Sign Up
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
