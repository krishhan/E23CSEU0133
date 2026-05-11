'use client';
import React from 'react';
import {
  Card, CardContent, Typography, Chip, Box, IconButton, Tooltip
} from '@mui/material';
import { AppNotification } from '@/types';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import { formatDistanceToNow } from 'date-fns';
import { useNotifications } from '@/context/NotificationContext';
import { Log } from '@/middleware/logger';

interface Props {
  notification: AppNotification;
}

export default function NotificationCard({ notification }: Props) {
  const { markAsRead } = useNotifications();

  const getTypeColor = (type: string): 'error' | 'warning' | 'info' | 'default' => {
    switch (type) {
      case 'Placement': return 'error';
      case 'Result': return 'warning';
      case 'Event': return 'info';
      default: return 'default';
    }
  };

  const isHighPriority = notification.Type === 'Placement';

  const handleMarkRead = () => {
    Log('frontend', 'info', 'component', `User marked notification ${notification.ID} (type: ${notification.Type}) as read`);
    markAsRead(notification.ID);
  };

  return (
    <Card
      sx={{
        mb: 2,
        borderLeft: 6,
        borderColor: notification.read ? 'grey.300' : `${getTypeColor(notification.Type)}.main`,
        bgcolor: notification.read ? 'grey.50' : 'background.paper',
        opacity: notification.read ? 0.75 : 1,
        transition: 'all 0.2s ease',
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip size="small" label={notification.Type} color={getTypeColor(notification.Type)} />
              {isHighPriority && !notification.read && (
                <Tooltip title="High Priority — Placement Notice">
                  <PriorityHighIcon color="error" fontSize="small" />
                </Tooltip>
              )}
              {!notification.read && (
                <Chip size="small" label="Unread" variant="outlined" color="primary" />
              )}
            </Box>
            <Typography variant="body1" sx={{ fontWeight: notification.read ? 'normal' : 'bold' }}>
              {notification.Message}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatDistanceToNow(new Date(notification.Timestamp), { addSuffix: true })}
            </Typography>
          </Box>

          {!notification.read && (
            <Tooltip title="Mark as read">
              <IconButton onClick={handleMarkRead} color="primary" size="small">
                <MarkEmailReadIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
