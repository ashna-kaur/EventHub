import React from 'react';
import { useNotificationStore } from '../store/authStore';
import { FiX } from 'react-icons/fi';

const NotificationPanel = ({ onClose }) => {
  const { notifications } = useNotificationStore();

  const getNotificationIcon = (type) => {
    const icons = {
      registration: '👤',
      cancellation: '❌',
      event_approved: '✅',
      event_rejected: '⛔',
      chat_message: '💬'
    };
    return icons[type] || '🔔';
  };

  return (
    <div className="fixed right-0 top-16 w-96 h-screen bg-white shadow-lg z-40 overflow-y-auto">
      {/* Notification Panel Header */}
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="font-bold text-lg">Notifications</h2>
        {/* Close Button */}
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <FiX size={24} />
        </button>
      </div>

      {/* Notifications List */}
      <div className="divide-y">
        {notifications.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            {/* Empty State - No Notifications */}
            No notifications
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification._id}
              className={`p-4 hover:bg-gray-50 transition ${
                !notification.isRead ? 'bg-blue-50' : ''
              }`}
            >
              {/* Notification Content */}
              <div className="flex items-start space-x-3">
                {/* Notification Icon */}
                <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                
                {/* Notification Details */}
                <div className="flex-1">
                  <p className="font-medium text-sm">{notification.message}</p>
                  {notification.event && (
                    <p className="text-xs text-gray-500 mt-1">
                      {notification.event.title}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
