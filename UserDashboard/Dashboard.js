import React from 'react';
import { useSelector } from 'react-redux';
import { selectUserInfo } from '../Account/authHandle/authSlice';
import { Box, Typography } from '@mui/material';
import * as styles from './dashboardStyles';

const UserProfile = () => {
  const userInfo = useSelector(selectUserInfo) || {};
  const { fullName, orderStats = {} } = userInfo;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h4">Welcome, {fullName || 'User'} 👋</Typography>
      <Typography variant="body1" sx={{ color: '#6b7280' }}>Manage your pharmacy orders, addresses, and account details here.</Typography>

      <Box sx={{ display: 'flex', gap: 2, mt: 1, flexWrap: 'wrap' }}>
        {[
          { label: 'Total Orders', value: orderStats.totalOrders || 0 },
          { label: 'Delivered', value: orderStats.delivered || 0 },
          { label: 'Pending', value: orderStats.pending || 0 },
        ].map((c) => (
          <Box key={c.label} sx={{ flex: 1, minWidth: 160, ...styles.smallCard, textAlign: 'center' }}>
            <Typography sx={{ color: '#6b7280' }}>{c.label}</Typography>
            <Typography variant="h5" sx={{ mt: 1, color: '#007bff' }}>{c.value}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default UserProfile;
