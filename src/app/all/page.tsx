'use client';

import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button,
  Select, MenuItem, FormControl, InputLabel,
  Pagination, Skeleton
} from '@mui/material';
import { useNotifications } from '@/context/NotificationContext';
import NotificationCard from '@/components/NotificationCard';
import { NotificationType } from '@/types';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { Log } from '@/middleware/logger';

export default function AllNotifications() {
  const { notifications, loading, error, markAllAsRead } = useNotifications();
  const [filterType, setFilterType] = useState<NotificationType | 'All'>('All');
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    Log('frontend', 'info', 'page', 'All Notifications page mounted');
  }, []);

  const handleFilterChange = (event: any) => {
    const value = event.target.value as NotificationType | 'All';
    setFilterType(value);
    setPage(1);
    Log('frontend', 'info', 'page', `Filter changed to notification type: ${value}`);
  };

  const filteredNotifications = React.useMemo(() => {
    if (filterType === 'All') return notifications;
    return notifications.filter((n) => n.Type === filterType);
  }, [notifications, filterType]);

  const pageCount = Math.ceil(filteredNotifications.length / itemsPerPage);
  const paginatedNotifications = filteredNotifications.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    Log('frontend', 'info', 'page', `Paginated to page ${value} with filter: ${filterType}`);
  };

  if (loading) {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>All Notifications</Typography>
        {[1, 2, 3, 4, 5].map((i) => (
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
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>All Notifications</Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Filter by Type</InputLabel>
            <Select value={filterType} label="Filter by Type" onChange={handleFilterChange}>
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Placement">Placement</MenuItem>
              <MenuItem value="Result">Result</MenuItem>
              <MenuItem value="Event">Event</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            startIcon={<DoneAllIcon />}
            onClick={markAllAsRead}
            disabled={notifications.every((n) => n.read)}
          >
            Mark all read
          </Button>
        </Box>
      </Box>

      {paginatedNotifications.length === 0 ? (
        <Box sx={{ textAlign: 'center', p: 5, bgcolor: 'background.paper', borderRadius: 2 }}>
          <Typography variant="h6" color="text.secondary">No notifications found.</Typography>
        </Box>
      ) : (
        <Box>
          {paginatedNotifications.map((notification) => (
            <NotificationCard key={notification.ID} notification={notification} />
          ))}

          {pageCount > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
