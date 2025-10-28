import React, { useEffect, useState } from 'react';
// Tailwind inline classes are used below to replace the external stylesheet for this page
import { useLocation, useNavigate } from 'react-router-dom';
import Orders from './Orders';
import Consultations from './Consultations';
import AccountDetails from './AccountDetails';
import NoOrders from './components/NoOrders';
// Address UI moved to RightColumn/AddressTab. Keep old import commented for reference.
// import Address from './Address';
import AddressTab from './components/AddressTab';
import Sidebar from './components/Sidebar';
import RightColumn from './components/RightColumn';
import SupportTab from './components/SupportTab';
import CustomerDetailBar from './CustomerDetailBar';
import { toast } from 'react-toastify';
import { checkAuthAsync, selectUserInfo, logoutUserAsync } from '../Account/authHandle/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { ClipLoader } from 'react-spinners';
import { fetchOrders } from '../../services/orderService';
import { Box, useMediaQuery } from '@mui/material';
import * as styles from './dashboardStyles';
import { useSelector as useReduxSelector } from 'react-redux';
import { selectUserConsultations } from '../../redux/consultSlice';

const UserProfile = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector(selectUserInfo);
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  // Start with empty/default user placeholders — no static demo data
  const [user, setUser] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    city: '',
    country: '',
    orderStats: { totalOrders: 0, delivered: 0, pending: 0 },
    address: { billing: null, shipping: null },
    orderDetails: [],
  });

  const [selectedSection, setSelectedSection] = useState('Dashboard');
  const [editingAddress, setEditingAddress] = useState({ billing: false, shipping: false });
  const [editingAccount, setEditingAccount] = useState(false);
  const [changePassword, setChangePassword] = useState(false);
  const [passwordFields, setPasswordFields] = useState({ old: '', new: '', confirm: '' });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderTrackingDetails, setOrderTrackingDetails] = useState({ trackingId: '', mobileEmail: '', trackingDetails: '' });
  const [orders, setOrders] = useState([]);
  const [deliveredCount, setDeliveredCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);
  const consultationsFromStore = useReduxSelector(selectUserConsultations) || [];

  const handleLogout = async () => {
    try {
      await dispatch(logoutUserAsync());
      toast.success('Logged out successfully!');
      navigate('/signin');
    } catch (error) {
      toast.error('Logout failed. Please try again.');
      console.error('Logout error:', error);
    }
  };

  const getQueryParams = (queryString) => {
    const params = new URLSearchParams(queryString);
    return Object.fromEntries(params.entries());
  };

  const checkAuth = async () => {
    const result = await dispatch(checkAuthAsync());
    if (result?.payload?.status === 401) {
      toast.error('You must be logged in to access this page');
      navigate('/signin');
      return;
    }

    const user = result?.payload?.user || result?.payload?.data?.user;
    const role = String(user?.role || '').toUpperCase();
    if (role === 'ADMIN' || role === 'SUPERADMIN') {
      toast.info('Redirecting to admin dashboard');
      navigate('/dashboard');
      return;
    }

    setLoading(false);
  };

  useEffect(() => {
    const params = getQueryParams(location.search);
    if (params.section) setSelectedSection(params.section);
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const countOrders = (orders) => {
    const delivered = orders.filter((order) => order.status === 'Delivered').length;
    const others = orders.filter((order) => order.status !== 'Delivered').length;
    setDeliveredCount(delivered);
    setOtherCount(others);
  };

  const fetchUserOrders = async () => {
    try {
      const response = await fetchOrders();
      setOrders(response.data || []);
      countOrders(response.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleAddAddress = (address) => {
    setUser((u) => ({ ...u, addresses: [...(u.addresses || []), address] }));
    toast.success('Address added');
  };

  useEffect(() => {
    if (userInfo && !loading) fetchUserOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo, loading]);

  const isMobile = useMediaQuery('(max-width:767px)');
  const [mobileShowContent, setMobileShowContent] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) setSelectedSection(hash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSelect = (tab) => {
    setSelectedSection(tab);
    window.history.replaceState(null, '', `${window.location.pathname}#${tab}`);
    if (isMobile) setMobileShowContent(true);
  };

  const renderSection = () => {
    switch (selectedSection) {
      case 'Dashboard':
        return <NoOrders count={orders.length} />;
      case 'Orders':
        return <Orders />;
      case 'Chat':
        return <SupportTab />;
      case 'Consultations':
        return <Consultations />;
      case 'Address':
        return <AddressTab/>; // Address UI is in RightColumn (AddressTab)
      case 'AccountDetails':
        return <AccountDetails />;
      default:
        return null;
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <ClipLoader size={50} color="#007bff" />
    </div>
  );

  return (
    <div className="bg-[#F5F5F7] pb-[30px] w-full">
      {/* full-bleed white bar (CustomerDetailBar handles its own inner container) */}
      <CustomerDetailBar userInfo={userInfo} />

  <Box sx={styles.container}>
  <Box sx={styles.mainBox} className="w-full">
          <Box component="aside" sx={{ width: { xs: '100%', md: 340 }, flexShrink: 0, display: 'flex', flexDirection: 'column', height: '100%' }} className="left-column">
            <Sidebar selectedSection={selectedSection} onSelect={onSelect} userInfo={userInfo} onLogout={handleLogout} />
          </Box>

          <Box component="main" sx={{ flex: { xs: '1 1 100%', md: '0 1 auto' }, width: { xs: '100%', md: 'auto' }, minWidth: { xs: '100%', md: 0 }, display: 'flex', flexDirection: 'column', height: '100%', alignItems: { xs: 'stretch', md: 'center' }, justifyContent: 'flex-start' }} className="flex-1">
            {/* renderSection components should stretch their inner card to match sidebar height */}
            {renderSection()}
          </Box>

          <Box component="aside" sx={styles.rightAside}>
            <RightColumn selectedSection={selectedSection} onAddAddress={handleAddAddress} userInfo={userInfo} orders={orders} consultations={consultationsFromStore} />
          </Box>
        </Box>
      </Box>
    </div>
  );
};

export default UserProfile;
