import axios from 'axios';
import { Notification, AppNotification } from '@/types';
import { Log } from '@/middleware/logger';

const TYPE_WEIGHTS: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const calculatePriorityScore = (type: string, timestampStr: string): number => {
  const weight = TYPE_WEIGHTS[type] || 0;
  const timestamp = new Date(timestampStr).getTime() / 1000;
  return (weight * 1000000) + timestamp;
};

export const transformNotification = (notification: Notification): AppNotification => {
  return {
    ...notification,
    priorityScore: calculatePriorityScore(notification.Type, notification.Timestamp),
    read: false,
  };
};

export const fetchNotifications = async (): Promise<AppNotification[]> => {
  try {
    Log('frontend', 'info', 'service', 'Fetching notifications from internal API route /api/notifications');

    // Call internal Next.js API route to avoid CORS — the route proxies to the external service
    const response = await axios.get<{ success: boolean; notifications: Notification[]; error?: string }>('/api/notifications');

    if (!response.data.success || !Array.isArray(response.data.notifications)) {
      throw new Error(response.data.error || 'Invalid API response format: expected a notifications array');
    }

    const transformed = response.data.notifications.map(transformNotification);
    Log('frontend', 'info', 'service', `Successfully fetched and transformed ${transformed.length} notifications from API`);

    return transformed;
  } catch (error: any) {
    Log('frontend', 'error', 'service', `Failed to fetch notifications: ${error.message}`);
    throw error;
  }
};

