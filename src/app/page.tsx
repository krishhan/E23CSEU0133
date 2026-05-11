'use client';

import React, { useEffect } from 'react';
import { Box, Card, CardContent, Typography, CircularProgress, Button } from '@mui/material';

import { useNotifications } from '@/context/NotificationContext';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import MailIcon from '@mui/icons-material/Mail';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Log } from '@/middleware/logger';

export default function Dashboard() {
  const { notifications, priorityNotifications, loading, error, refetch } = useNotifications();

  useEffect(() => {
    Log('frontend', 'info', 'page', 'Dashboard page mounted — rendering summary statistics');
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="error" variant="h6" sx={{ mb: 2 }}>Failed to load notifications: {error}</Typography>
        <Button variant="contained" onClick={refetch} startIcon={<RefreshIcon />}>Retry</Button>
      </Box>
    );
  }

  const unreadTotal = notifications.filter((n) => !n.read).length;
  const unreadPriority = priorityNotifications.filter((n) => !n.read).length;

  const stats = [
    { label: 'Total Notifications', value: notifications.length, icon: <MailIcon sx={{ fontSize: 60, opacity: 0.8 }} />, bgcolor: 'primary.main' },
    { label: 'Unread Notifications', value: unreadTotal, icon: <NotificationsActiveIcon sx={{ fontSize: 60, opacity: 0.8 }} />, bgcolor: 'secondary.main' },
    { label: 'Priority Action Needed', value: unreadPriority, icon: <PriorityHighIcon sx={{ fontSize: 60, opacity: 0.8 }} />, bgcolor: 'error.main' },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Dashboard</Typography>
        <Button variant="outlined" onClick={refetch} startIcon={<RefreshIcon />}>
          Refresh
        </Button>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        {stats.map((stat) => (
          <Box key={stat.label} sx={{ flex: '1 1 250px', minWidth: 220 }}>
            <Card sx={{ bgcolor: stat.bgcolor, color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6">{stat.label}</Typography>
                    <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{stat.value}</Typography>
                  </Box>
                  {stat.icon}
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
