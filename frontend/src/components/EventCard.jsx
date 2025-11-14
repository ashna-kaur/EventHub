import React from 'react';
import { FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';
import { formatDate } from '../utils/dateFormat';

const EventCard = ({ event, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer overflow-hidden"
    >
      {/* Event Image */}
      {event.image && (
        <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
      )}

      <div className="p-4">
        {/* Event Title */}
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{event.title}</h3>

        {/* Category Badge */}
        <div className="mb-3">
          <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold capitalize">
            {event.category}
          </span>
        </div>

        {/* Event Details Section */}
        <div className="space-y-2 text-sm text-gray-600">
          {/* Event Date */}
          <div className="flex items-center space-x-2">
            <FiCalendar size={16} />
            <span>{formatDate(event.startDate)}</span>
          </div>

          {/* Event Location */}
          {event.location?.city && (
            <div className="flex items-center space-x-2">
              <FiMapPin size={16} />
              <span>{event.location.city}, {event.location.country}</span>
            </div>
          )}

          {/* Attendance Count */}
          <div className="flex items-center space-x-2">
            <FiUsers size={16} />
            <span>{event.registrationCount}/{event.capacity} attending</span>
          </div>
        </div>

        {/* Event Description */}
        <p className="text-gray-700 text-sm mt-3 line-clamp-2">{event.description}</p>
      </div>
    </div>
  );
};

export default EventCard;
