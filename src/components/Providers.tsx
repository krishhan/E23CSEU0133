'use client';

import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from '@/theme';
import { NotificationProvider } from '@/context/NotificationContext';
import LayoutWrapper from '@/components/layout/Layout';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import type { ReactNode } from 'react';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <NotificationProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </NotificationProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
