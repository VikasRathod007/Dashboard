import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectUserInfo } from '../Account/authHandle/authSlice';
import { Box, Typography, TextField, Button } from '@mui/material';
import * as styles from './dashboardStyles';

const AccountDetails = () => {
  const userInfo = useSelector(selectUserInfo);
  const [editing, setEditing] = useState(false);

  return (
    <Box sx={{ width: '100%', bgcolor: 'transparent' }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Account Details</Typography>

      {editing ? (
  <Box component="form" sx={{ display: 'grid', gap: 2, maxWidth: 560 }}>
          <TextField label="Full Name" defaultValue={userInfo?.name || ''} size="small" />
          <TextField label="Email" defaultValue={userInfo?.email || ''} size="small" />
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="contained" onClick={() => setEditing(false)}>Save</Button>
            <Button variant="outlined" onClick={() => setEditing(false)}>Cancel</Button>
          </Box>
        </Box>
      ) : (
        <Box sx={{ display: 'grid', gap: 1 }}>
          <Typography>Name: {userInfo?.name}</Typography>
          <Typography>Email: {userInfo?.email}</Typography>
          <Box>
            {(userInfo.addresses || []).map((address, idx) => (
              <Typography key={idx}>{[address.street, address.postalCode, address.city, address.country].filter(Boolean).join(' ')}</Typography>
            ))}
          </Box>
          <Button variant="contained" sx={{ mt: 1, width: 'max-content' }} onClick={() => setEditing(true)}>Edit</Button>
        </Box>
      )}
    </Box>
  );
};

export default AccountDetails;
