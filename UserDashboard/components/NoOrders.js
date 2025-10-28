import React from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';

// Primary empty-orders component using MUI Box for sizing and Tailwind classes for responsive layout
const NoOrders = ({ count = 0 }) => {
  return (
    <Box className="pb-4 py-7">
      <Box className="flex justify-center">
        {/* Card: uses MUI sx for responsive width and sizing, Tailwind for spacing/text */}
        <Box
          component="section"
          className="bg-white"
          sx={{
            width: '100%',
            maxWidth: { xs: '100%', md: 775 },
            mx: 'auto',
            minHeight: 220,
            p: { xs: 4, sm: 7 },
            // borderRadius: 2,
            boxSizing: 'border-box',
            boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box className="text-center w-full">
            <div className="flex items-center justify-center gap-3">
              <h1 className="text-[20px] font-bold text-gray-900 m-0">Orders</h1>
              {/* <span className="inline-flex items-center justify-center bg-black text-white text-xs w-6 h-6 rounded-full">{count}</span> */}
            </div>

            <p className="text-gray-400 mt-2 mb-0 text-sm">You have not placed any orders yet.</p>

            <div className="mt-6">
              <Link
                to="/shop"
                className="inline-block text-white bg-gradient-to-r from-[#7c2ae8] to-[#ae54ff] px-6 py-2 rounded-full font-semibold shadow-[0_6px_18px_rgba(124,42,232,0.18)]"
              >
                Start shopping
              </Link>
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default NoOrders;
