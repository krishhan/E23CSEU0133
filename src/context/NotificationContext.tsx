'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { AppNotification, NotificationType } from '@/types';
import { fetchNotifications } from '@/services/notificationService';
import { NotificationMinHeap } from '@/services/priorityQueue';
import { Log } from '@/middleware/logger';

interface NotificationContextProps {
  notifications: AppNotification[];
  priorityNotifications: AppNotification[];
  loading: boolean;
  error: string | null;
  priorityLimit: number;
  setPriorityLimit: (limit: number) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  refetch: () => Promise<void>;
  filterType: NotificationType | 'All';
  setFilterType: (type: NotificationType | 'All') => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [priorityNotifications, setPriorityNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [priorityLimit, setPriorityLimit] = useState<number>(10);
  const [filterType, setFilterType] = useState<NotificationType | 'All'>('All');

  // We keep a ref or state of the heap to process priority notifications
  const [heap] = useState(() => new NotificationMinHeap(10));

  const processPriorityQueue = useCallback((data: AppNotification[], limit: number) => {
    heap.setMaxSize(limit);
    heap.clear();
    data.forEach((item) => {
      if (!item.read) {
        heap.insert(item);
      }
    });
    setPriorityNotifications(heap.getTopNotifications());
  }, [heap]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotifications();
      // Since it's a mock we can just sort the full list by recency for the All page
      const sortedByRecency = data.sort((a, b) => new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime());
      setNotifications(sortedByRecency);
      processPriorityQueue(sortedByRecency, priorityLimit);
      Log('frontend', 'info', 'state', 'Successfully loaded and processed notifications');
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching notifications');
      Log('frontend', 'error', 'state', `Error loading notifications: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [priorityLimit, processPriorityQueue]);

  useEffect(() => {
    loadData();
    // In a real app, we might poll or use websockets here
  }, [loadData]);

  useEffect(() => {
    // Re-process if limit changes
    processPriorityQueue(notifications, priorityLimit);
  }, [priorityLimit, notifications, processPriorityQueue]);

  const markAsRead = (id: string) => {
    Log('frontend', 'info', 'state', `Marking notification ${id} as read`);
    setNotifications((prev) => 
      prev.map((n) => (n.ID === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    Log('frontend', 'info', 'state', 'Marking all notifications as read');
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        priorityNotifications,
        loading,
        error,
        priorityLimit,
        setPriorityLimit,
        markAsRead,
        markAllAsRead,
        refetch: loadData,
        filterType,
        setFilterType,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
