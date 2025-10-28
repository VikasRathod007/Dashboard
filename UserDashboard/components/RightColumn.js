import React from 'react';
import NoOrders from './NoOrders';
import NoConsults from './NoConsults';
import SupportTab from './SupportTab';
import AddressTab from './AddressTab';
import { Box } from '@mui/material';
import * as styles from '../dashboardStyles';

const OrdersSummary = ({ orders = [] }) => {
  const count = orders.length;
  const recent = orders.slice(0, 3);
  return (
    <Box sx={styles.card} className="min-w-[220px]">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box component="h3" sx={{ m: 0, fontSize: 18, fontWeight: 600 }}>Your Orders</Box>
        <Box component="small" sx={{ color: '#6b7280' }}>{count} {count === 1 ? 'order' : 'orders'}</Box>
      </Box>

      {count === 0 ? (
        <Box sx={{ color: '#9CA3AF', fontSize: 14 }}>You have not placed any orders yet.</Box>
      ) : (
        <Box>
          <Box component="div" sx={{ display: 'grid', gap: 1 }}>
            {recent.map((o) => (
              <Box key={o.id || o._id} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderTop: '1px solid #F3F4F6' }}>
                <Box sx={{ fontSize: 13 }}>{o.id || o._id || o.orderId || '—'}</Box>
                <Box sx={{ fontSize: 13, color: '#6b7280' }}>{o.status || o.orderStatus || '—'}</Box>
                <Box sx={{ fontSize: 13 }}>{o.total ? `₹${o.total}` : o.totalPrice ? `₹${o.totalPrice}` : '—'}</Box>
              </Box>
            ))}
          </Box>
          {count > 3 && <Box sx={{ mt: 2 }}><a href="/user-profile#Orders" className="button">View all orders</a></Box>}
        </Box>
      )}
    </Box>
  );
};

const ConsultsSummary = ({ consultations = [] }) => {
  const count = consultations.length;
  const recent = consultations.slice(0, 3);
  return (
    <Box sx={styles.card} className="min-w-[220px]">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box component="h3" sx={{ m: 0, fontSize: 18, fontWeight: 600 }}>Your Consults</Box>
        <Box component="small" sx={{ color: '#6b7280' }}>{count} {count === 1 ? 'consult' : 'consults'}</Box>
      </Box>

      {count === 0 ? (
        <Box sx={{ color: '#9CA3AF', fontSize: 14 }}>You can start a new consultation with our qualified doctors.</Box>
      ) : (
        <Box>
          {recent.map((c, idx) => (
            <Box key={c.id || c._id || idx} sx={{ borderTop: idx === 0 ? 'none' : '1px solid #F3F4F6', py: 1 }}>
              <Box sx={{ fontWeight: 600 }}>{(c.doctor && (c.doctor.name || c.doctorName)) || c.doctorName || (typeof c.doctor === 'string' ? c.doctor : 'Doctor')}</Box>
              <Box sx={{ color: '#6b7280', fontSize: 13 }}>{c.type || c.consultType || 'Chat'} · {c.status || '—'}</Box>
            </Box>
          ))}
          {count > 3 && <Box sx={{ mt: 2 }}><a href="/user-profile#Consultations" className="button">View all consults</a></Box>}
        </Box>
      )}
    </Box>
  );
};

const RightColumn = ({ selectedSection, onAddAddress, userInfo, orders = [], consultations = [] }) => {
  // Prefer explicit props; fallback to userInfo fields when available to avoid mismatches
  const ordersList = (orders && orders.length > 0) ? orders : (userInfo && (userInfo.orders || userInfo.orderDetails) ? (userInfo.orders || userInfo.orderDetails) : []);
  const consultList = (consultations && consultations.length > 0) ? consultations : (userInfo && (userInfo.consultations || userInfo.consults) ? (userInfo.consultations || userInfo.consults) : []);

  // Dashboard: show both Orders and Consults summaries stacked
  if (selectedSection === 'Dashboard') {
    return (
      <Box sx={{ pt: 0.5, display: 'grid', gap: 1.5 }}>
        <OrdersSummary orders={ordersList} />
        <ConsultsSummary consultations={consultList} />
      </Box>
    );
  }
  // Do not render per-section UI in the right column. Those are rendered
  // in the main area by UserProfile. Return null for other sections.
  return null;
};

export default RightColumn;
