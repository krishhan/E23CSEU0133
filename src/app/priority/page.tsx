'use client';

import React, { useEffect } from 'react';
import {
  Box, Typography,
  Select, MenuItem, FormControl, InputLabel,
  Skeleton, Alert
} from '@mui/material';
import { useNotifications } from '@/context/NotificationContext';
import NotificationCard from '@/components/NotificationCard';
import { Log } from '@/middleware/logger';

export default function PriorityInbox() {
  const { priorityNotifications, loading, error, priorityLimit, setPriorityLimit } = useNotifications();

  useEffect(() => {
    Log('frontend', 'info', 'page', 'Priority Inbox page mounted');
  }, []);

  const handleLimitChange = (event: any) => {
    const value = Number(event.target.value);
    setPriorityLimit(value);
    Log('frontend', 'info', 'page', `Priority inbox limit changed to top ${value} notifications`);
  };

  if (loading) {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>Priority Inbox</Typography>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} variant="rectangular" height={100} sx={{ mb: 2, borderRadius: 2 }} />
        ))}
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="error" variant="h6">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Priority Inbox</Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Top N Limit</InputLabel>
            <Select value={priorityLimit} label="Top N Limit" onChange={handleLimitChange}>
              <MenuItem value={5}>Top 5</MenuItem>
              <MenuItem value={10}>Top 10</MenuItem>
              <MenuItem value={20}>Top 20</MenuItem>
              <MenuItem value={50}>Top 50</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Showing the highest priority unread notifications computed dynamically using a Min-Heap (Placement &gt; Result &gt; Event, sorted by recency).
      </Alert>

      {priorityNotifications.length === 0 ? (
        <Box sx={{ textAlign: 'center', p: 5, bgcolor: 'background.paper', borderRadius: 2 }}>
          <Typography variant="h6" color="text.secondary">
            You are all caught up! No priority notifications.
          </Typography>
        </Box>
      ) : (
        <Box>
          {priorityNotifications.map((notification) => (
            <NotificationCard key={notification.ID} notification={notification} />
          ))}
        </Box>
      )}
    </Box>
  );
}
