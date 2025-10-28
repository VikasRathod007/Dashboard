import React from 'react';
import { useSelector } from 'react-redux';
import { selectUserInfo } from '../Account/authHandle/authSlice';
import { Box, Typography } from '@mui/material';

// Full-bleed white bar with centered container implemented with MUI sx
const CustomerDetailBar = ({ userInfo: propUser }) => {
  const userFromStore = useSelector(selectUserInfo);
  const user = propUser || userFromStore || {};
  const name = user?.name || user?.fullName || 'User';

  return (
    <Box sx={{ width: '100%', bgcolor: '#fff', boxShadow: '0 1px 0 rgba(0,0,0,0.04)' }}>
      <Box sx={{ maxWidth: 1180, mx: 'auto', py: 2.5, px: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography component="h2" sx={{ m: 0, fontSize: { xs: 20, md: 28 }, fontWeight: 600, color: '#1f2937', fontFamily: "'Arial', sans-serif" }}>
            Hello,<Box component="span" sx={{ color: '#6B538C', pl: 0.75 }}>{name}</Box>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default CustomerDetailBar;
