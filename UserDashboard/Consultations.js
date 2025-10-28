import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import ClipLoader from 'react-spinners/ClipLoader';
import { FaEye, FaVideo, FaComments, FaCalendarAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Box, Typography, Select, MenuItem, FormControl, InputLabel, Grid, Button, Dialog, DialogTitle, DialogContent, IconButton, Chip } from '@mui/material';
import {
  fetchUserConsultationsAsync,
  selectUserConsultations,
  fetchUnreadCountAsync,
  selectUnreadCount,
} from '../../redux/consultSlice';
import NoConsults from './components/NoConsults';
import * as styles from './dashboardStyles';

// Unread badge as MUI Chip
const UnreadBadge = ({ consultationId }) => {
  const dispatch = useDispatch();
  const unreadCountSelector = useSelector(selectUnreadCount);
  const unreadCount = unreadCountSelector ? unreadCountSelector(consultationId) : 0;

  useEffect(() => {
    if (consultationId) dispatch(fetchUnreadCountAsync(consultationId));
  }, [dispatch, consultationId]);

  if (!unreadCount) return null;
  return <Chip label={unreadCount > 9 ? '9+' : unreadCount} color="error" size="small" sx={{ ml: 1 }} />;
};

const Consultations = () => {
  const dispatch = useDispatch();
  const userConsultations = useSelector(selectUserConsultations) || [];
  const [loading, setLoading] = useState(true);
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        await dispatch(fetchUserConsultationsAsync()).unwrap();
      } catch (error) {
        toast.error('Failed to fetch consultations');
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, [dispatch]);

  const canJoinConsultation = (consultation) => {
    if (!consultation?.scheduledDate || !consultation?.scheduledTime) return false;
    const [hours, minutes] = consultation.scheduledTime.split(':').map(Number);
    const scheduledDateTime = new Date(consultation.scheduledDate);
    scheduledDateTime.setHours(hours, minutes, 0, 0);
    const now = new Date();
    const timeDiffMinutes = (scheduledDateTime - now) / (1000 * 60);
    if (consultation.consultationType === 'video') return timeDiffMinutes <= 15 && timeDiffMinutes >= -60 && consultation.meetingLink;
    if (consultation.consultationType === 'chat') return timeDiffMinutes <= 15 && timeDiffMinutes >= -60 && (consultation.chatRoomId || consultation.meetingLink);
    return false;
  };

  const filteredConsultations = userConsultations.filter((c) => {
    const statusMatch = statusFilter === 'all' || c.status === statusFilter;
    const typeMatch = typeFilter === 'all' || c.consultationType === typeFilter;
    return statusMatch && typeMatch;
  });

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 200 }}>
      <ClipLoader color="#007bff" size={40} />
    </Box>
  );

  if (!userConsultations || userConsultations.length === 0) return <NoConsults />;

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Your Consultations</Typography>

        <Grid container spacing={2} alignItems="center">
          <Grid item>
            <FormControl size="small">
              <InputLabel id="status-filter-label">Status</InputLabel>
              <Select labelId="status-filter-label" label="Status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} sx={{ minWidth: 180 }}>
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="Payment Pending">Payment Pending</MenuItem>
                <MenuItem value="Payment Completed">Payment Completed</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item>
            <FormControl size="small">
              <InputLabel id="type-filter-label">Type</InputLabel>
              <Select labelId="type-filter-label" label="Type" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} sx={{ minWidth: 140 }}>
                <MenuItem value="all">All Types</MenuItem>
                <MenuItem value="chat">Chat</MenuItem>
                <MenuItem value="video">Video</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      {filteredConsultations.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <FaComments size={64} color="#9CA3AF" />
          <Typography variant="h6" sx={{ mt: 2 }}>No consultations found</Typography>
          <Typography sx={{ color: '#6b7280' }}>You haven't booked any consultations yet.</Typography>
          <Box sx={{ mt: 2 }}>
            <Link to="/consult"><Button variant="contained">Book Your First Consultation</Button></Link>
          </Box>
        </Box>
      ) : (
        <Box sx={{ display: 'grid', gap: 2 }}>
          {filteredConsultations.map((consultation) => (
            <Box key={consultation._id} sx={{ ...styles.card, display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: '50%', overflow: 'hidden', bgcolor: '#eef2f7' }}>
                    <img src={consultation.doctor?.image || '/default-doctor.png'} alt={consultation.doctor?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 600 }}>{consultation.doctor?.name}</Typography>
                    <Typography sx={{ color: '#6b7280' }}>{consultation.doctor?.specialization}</Typography>
                  </Box>
                </Box>

                <Box sx={{ textAlign: 'right' }}>
                  <Chip label={consultation.status} size="small" sx={{ bgcolor: '#f3f4f6', mr: 1 }} />
                  <Typography sx={{ fontSize: 12, color: '#6b7280' }}>{formatDate(consultation.createdAt)}</Typography>
                </Box>
              </Box>

              <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid item xs={12} md={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {consultation.consultationType === 'video' ? <FaVideo color="#2563eb" /> : <FaComments color="#059669" />}
                  <Typography sx={{ textTransform: 'capitalize' }}>{consultation.consultationType} Consultation</Typography>
                </Grid>
                <Grid item xs={12} md={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FaCalendarAlt color="#6b7280" />
                  <Typography>₹{consultation.amount}</Typography>
                </Grid>
                <Grid item xs={12} md={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography sx={{ color: '#6b7280' }}>ID: {consultation._id.slice(-8).toUpperCase()}</Typography>
                </Grid>
              </Grid>

              <Box sx={{ mb: 1 }}>
                <Typography sx={{ color: '#374151' }}><strong>Symptoms:</strong> {consultation.symptoms.length > 100 ? `${consultation.symptoms.substring(0, 100)}...` : consultation.symptoms}</Typography>
              </Box>

              {consultation.images && consultation.images.length > 0 && (
                <Box sx={{ mb: 1, display: 'flex', gap: 1 }}>
                  {consultation.images.slice(0, 3).map((image, idx) => (
                    <Box key={idx} sx={{ width: 64, height: 64, borderRadius: 1, overflow: 'hidden', bgcolor: '#f3f4f6' }}>
                      <img src={image} alt={`img-${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                  ))}
                  {consultation.images.length > 3 && <Box sx={{ width: 64, height: 64, borderRadius: 1, bgcolor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+{consultation.images.length - 3}</Box>}
                </Box>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography sx={{ fontSize: 13, color: '#6b7280' }}>Patient: {consultation.patientDetails.age} years, {consultation.patientDetails.gender}</Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  {consultation.consultationType === 'video' && consultation.meetingLink && (
                    <Button size="small" variant={canJoinConsultation(consultation) ? 'contained' : 'outlined'} color={canJoinConsultation(consultation) ? 'success' : 'inherit'} component={Link} to={`/consultations/${consultation._id}/video`} onClick={(e) => { if (!canJoinConsultation(consultation)) { e.preventDefault(); toast.info('Meeting can be joined 15 minutes before scheduled time'); } }}>
                      <FaVideo />&nbsp;Join Meeting
                    </Button>
                  )}

                  {(consultation.chatRoomId || consultation.meetingLink) && (
                    <Button size="small" variant={canJoinConsultation(consultation) ? 'contained' : 'outlined'} color={canJoinConsultation(consultation) ? 'success' : 'inherit'} component={Link} to={`/consultations/${consultation._id}/chat`} onClick={(e) => { if (!canJoinConsultation(consultation)) { e.preventDefault(); toast.info('Chat can be joined 15 minutes before scheduled time'); } }}>
                      <FaComments />&nbsp;{consultation.status === 'Completed' ? 'View Chat' : 'Join Chat'}
                    </Button>
                  )}

                  <Button size="small" onClick={() => setSelectedConsultation(consultation)}>
                    <FaEye />&nbsp;View Details
                  </Button>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      <Dialog open={!!selectedConsultation} onClose={() => setSelectedConsultation(null)} maxWidth="lg" fullWidth>
        <DialogTitle>
          Consultation Details
          <IconButton aria-label="close" onClick={() => setSelectedConsultation(null)} sx={{ position: 'absolute', right: 8, top: 8 }}>
            <FaEye />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {selectedConsultation && (
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Box sx={{ width: 64, height: 64, borderRadius: '50%', overflow: 'hidden', bgcolor: '#eef2f7' }}>
                  <img src={selectedConsultation.doctor?.image || '/default-doctor.png'} alt={selectedConsultation.doctor?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Box>
                  <Typography variant="h6">{selectedConsultation.doctor?.name}</Typography>
                  <Typography sx={{ color: '#6b7280' }}>{selectedConsultation.doctor?.specialization}</Typography>
                </Box>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2">Consultation Type</Typography>
                  <Typography>{selectedConsultation.consultationType}</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2">Amount</Typography>
                  <Typography>₹{selectedConsultation.amount}</Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2">Status</Typography>
                  <Chip label={selectedConsultation.status} sx={{ mt: 1 }} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2">Date</Typography>
                  <Typography>{formatDate(selectedConsultation.createdAt)}</Typography>
                </Grid>
              </Grid>

              <Box>
                <Typography variant="subtitle2">Patient Details</Typography>
                <Typography>Age: {selectedConsultation.patientDetails.age} years</Typography>
                <Typography>Gender: {selectedConsultation.patientDetails.gender}</Typography>
                {selectedConsultation.patientDetails.medicalHistory && <Typography>Medical History: {selectedConsultation.patientDetails.medicalHistory}</Typography>}
                {selectedConsultation.patientDetails.currentMedications && <Typography>Current Medications: {selectedConsultation.patientDetails.currentMedications}</Typography>}
              </Box>

              {selectedConsultation.consultationType === 'video' && (
                <Box sx={{ bgcolor: '#eff6ff', borderRadius: 1, p: 2 }}>
                  <Typography variant="subtitle2">Video Consultation Details</Typography>
                  {selectedConsultation.scheduledDate && selectedConsultation.scheduledTime ? (
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Box>
                        <Typography>Scheduled Date</Typography>
                        <Typography>{new Date(selectedConsultation.scheduledDate).toLocaleDateString()}</Typography>
                      </Box>
                      <Box>
                        <Typography>Scheduled Time</Typography>
                        <Typography>{selectedConsultation.scheduledTime}</Typography>
                      </Box>
                    </Box>
                  ) : (
                    <Typography color="warning.main">Meeting scheduling is in progress. You will receive WhatsApp notification once scheduled.</Typography>
                  )}

                  {selectedConsultation.meetingLink && (
                    <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography>Meeting room is ready</Typography>
                      <Button component={Link} to={`/consultations/${selectedConsultation._id}/video`} variant="contained" color="success" onClick={(e) => { if (!canJoinConsultation(selectedConsultation)) { e.preventDefault(); toast.info('Meeting can be joined 15 minutes before scheduled time'); } }}>Join Meeting</Button>
                    </Box>
                  )}
                </Box>
              )}

              {selectedConsultation.consultationType === 'chat' && (
                <Box sx={{ bgcolor: '#ecfdf5', borderRadius: 1, p: 2 }}>
                  <Typography variant="subtitle2">Chat Consultation Details</Typography>
                  {selectedConsultation.scheduledDate && selectedConsultation.scheduledTime ? (
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Box>
                        <Typography>Scheduled Date</Typography>
                        <Typography>{new Date(selectedConsultation.scheduledDate).toLocaleDateString()}</Typography>
                      </Box>
                      <Box>
                        <Typography>Scheduled Time</Typography>
                        <Typography>{selectedConsultation.scheduledTime}</Typography>
                      </Box>
                    </Box>
                  ) : (
                    <Typography color="warning.main">Chat scheduling is in progress. You will receive WhatsApp notification once scheduled.</Typography>
                  )}

                  {(selectedConsultation.chatRoomId || selectedConsultation.meetingLink) && (
                    <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography>Chat room is ready</Typography>
                        <UnreadBadge consultationId={selectedConsultation._id} />
                      </Box>
                      <Button component={Link} to={`/consultations/${selectedConsultation._id}/chat`} variant="contained" color={canJoinConsultation(selectedConsultation) ? 'success' : 'inherit'} onClick={(e) => { if (!canJoinConsultation(selectedConsultation)) { e.preventDefault(); toast.info('Chat can be joined 15 minutes before scheduled time'); } }}>{selectedConsultation.status === 'Completed' ? 'View Chat' : 'Join Chat'}</Button>
                    </Box>
                  )}
                </Box>
              )}

              <Box>
                <Typography variant="subtitle2">Symptoms</Typography>
                <Typography sx={{ bgcolor: '#f8fafc', p: 1, borderRadius: 1 }}>{selectedConsultation.symptoms}</Typography>
              </Box>

              {selectedConsultation.images && selectedConsultation.images.length > 0 && (
                <Box>
                  <Typography variant="subtitle2">Uploaded Images ({selectedConsultation.images.length})</Typography>
                  <Grid container spacing={1} sx={{ mt: 1 }}>
                    {selectedConsultation.images.map((image, idx) => (
                      <Grid item xs={4} key={idx}>
                        <Box sx={{ width: '100%', aspectRatio: '1/1', borderRadius: 1, overflow: 'hidden', bgcolor: '#f3f4f6' }}>
                          <img src={image} alt={`img-${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}

              {selectedConsultation.doctorNotes && (
                <Box>
                  <Typography variant="subtitle2">Doctor's Notes</Typography>
                  <Typography sx={{ bgcolor: '#eff6ff', p: 1, borderRadius: 1 }}>{selectedConsultation.doctorNotes}</Typography>
                </Box>
              )}

              {selectedConsultation.prescription && (
                <Box>
                  <Typography variant="subtitle2">Prescription</Typography>
                  <Typography sx={{ bgcolor: '#ecfdf5', p: 1, borderRadius: 1 }}>{selectedConsultation.prescription}</Typography>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Consultations;
