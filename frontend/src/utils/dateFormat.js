import { formatDistanceToNow, format } from 'date-fns';
import { enUS } from 'date-fns/locale';

// Format date as: DD MMM YYYY (e.g., 15 Mar 2024)
export const formatDate = (date) => {
  return format(new Date(date), 'dd MMM yyyy', { locale: enUS });
};

// Format date and time as: DD MMM YYYY HH:MM (e.g., 15 Mar 2024 14:30)
export const formatDateTime = (date) => {
  return format(new Date(date), 'dd MMM yyyy HH:mm', { locale: enUS });
};

// Format time relative to now (e.g., "2 hours ago")
export const formatTimeAgo = (date) => {
  return formatDistanceToNow(new Date(date), { 
    addSuffix: true,
    locale: enUS 
  });
};

// Check if event has not started yet
export const isEventUpcoming = (startDate) => {
  return new Date(startDate) > new Date();
};

// Check if event has already finished
export const isEventFinished = (endDate) => {
  return new Date(endDate) < new Date();
};
