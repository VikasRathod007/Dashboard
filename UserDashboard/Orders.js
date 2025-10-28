import React, { useState, useEffect } from 'react';
import NoOrders from './components/NoOrders';
import { fetchOrders } from '../../services/orderService';
import { Box, Typography, Button } from '@mui/material';
import * as styles from './dashboardStyles';

const Orders = () => {
  const [userOrders, setUserOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderTrackingDetails, setOrderTrackingDetails] = useState({
    transactionId: '',
    mobileEmail: '',
    trackingDetails: '',
  });

  const fetchUserOrders = async () => {
    try {
      const response = await fetchOrders();
      setUserOrders(response.data || []);
    } catch (error) {
      console.error('Failed to fetch orders:', error.message);
    }
  };

  useEffect(() => { fetchUserOrders(); }, []);

  if (!userOrders || userOrders.length === 0) return <NoOrders />;

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Your Orders 🛒</Typography>

      {selectedOrder && (
        <Box sx={styles.orderDetailPopup}>
          <Button size="small" onClick={() => setSelectedOrder(null)} sx={{ position: 'absolute', top: 8, right: 8 }}>×</Button>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Order ID: {selectedOrder._id}</Typography>
          <Typography sx={{ mt: 1 }}>Status: {selectedOrder.status}</Typography>
          <Typography>Total: ₹{selectedOrder.totalPrice}</Typography>
          <Box sx={{ mt: 1 }}>
            <Typography variant="subtitle2">Shipping Address:</Typography>
            <Typography>{selectedOrder.shippingAddress?.address}</Typography>
            <Typography>{selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.postalCode}</Typography>
            <Typography>{selectedOrder.shippingAddress?.country}</Typography>
            <Typography>Tracking ID: {selectedOrder.transactionId || 'N/A'}</Typography>
          </Box>

          <Box component="form" sx={{ mt: 2 }}>
            <Button variant="contained" color="success" onClick={() => setOrderTrackingDetails({ ...orderTrackingDetails, trackingDetails: 'Tracking Details Fetched!' })}>Mail Order Details 🚚</Button>
            {orderTrackingDetails.trackingDetails && <Typography sx={{ mt: 1, color: '#007bff', fontWeight: 600 }}>{orderTrackingDetails.trackingDetails}</Typography>}
          </Box>
        </Box>
      )}

      <Box sx={styles.tableWrapper}>
        <Box component="table" sx={styles.table}>
          <Box component="thead">
            <Box component="tr" sx={{ textAlign: 'left', color: '#374151' }}>
              <Box component="th" sx={{ p: 1 }}>Order ID</Box>
              <Box component="th" sx={{ p: 1 }}>Product</Box>
              <Box component="th" sx={{ p: 1 }}>Status</Box>
              <Box component="th" sx={{ p: 1 }}>Total</Box>
              <Box component="th" sx={{ p: 1 }}>Tracking ID</Box>
              <Box component="th" sx={{ p: 1 }}>Track</Box>
            </Box>
          </Box>
          <Box component="tbody">
            {userOrders.map((order) => (
              <Box component="tr" key={order._id} sx={{ borderTop: '1px solid #F3F4F6' }}>
                <Box component="td" sx={{ p: 1, verticalAlign: 'top' }}>{order._id}</Box>
                <Box component="td" sx={{ p: 1 }}>
                  {order.items.map((item, index) => (
                    <Box key={index}>{item.medicine?.name} (x{item.quantity})</Box>
                  ))}
                </Box>
                <Box component="td" sx={{ p: 1 }}>{order.status}</Box>
                <Box component="td" sx={{ p: 1 }}>₹{order.totalPrice}</Box>
                <Box component="td" sx={{ p: 1 }}>{order.transactionId || 'N/A'}</Box>
                <Box component="td" sx={{ p: 1 }}>
                  <Button variant="contained" onClick={() => setSelectedOrder(order)}>🚚 Track</Button>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Orders;
