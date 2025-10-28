// Shared sx style helpers for UserDashboard components
// container uses MUI sx for box sizing while Tailwind can be used for fine-grained CSS
export const container = { mx: 'auto', py: 6, px: { xs: 3, md: 4 }, maxWidth: 1200, width: '100%' };

// Main layout switches to a responsive grid-like flex that stacks on mobile
export const mainBox = {
  display: 'flex',
  gap: 4,
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  mt: 4,
  justifyContent: { xs: 'center', md: 'flex-start' },
};

export const aside = { width: { xs: '100%', md: 320 }, flexShrink: 0, display: 'flex', flexDirection: 'column' };

export const rightAside = { width: { xs: '100%', md: 420 }, flexShrink: 0, display: { xs: 'none', md: 'flex' }, flexDirection: 'column' };

export const sidebarContainer = {
  bgcolor: 'white',
  p: 3,
  borderRadius: 2,
  boxShadow: '0 6px 18px rgba(16,24,40,0.04)',
  position: 'sticky',
  top: { xs: 12, md: 96 },
};

export const sidebarItem = (active = false) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 2,
  width: '100%',
  textAlign: 'left',
  py: 1.5,
  px: 1.5,
  borderRadius: 1,
  transition: 'background-color 0.2s',
  backgroundColor: active ? 'rgba(107,83,140,0.12)' : 'transparent',
  color: active ? '#6B538C' : '#111827',
  '&:hover': { backgroundColor: active ? 'rgba(107,83,140,0.12)' : 'rgba(107,83,140,0.06)' },
  // Visible focus styles for keyboard users
  '&:focus': {
    outline: 'none',
  },
  '&:focus-visible': {
    boxShadow: `0 0 0 3px rgba(99,102,241,0.16)`,
    backgroundColor: active ? 'rgba(107,83,140,0.14)' : 'rgba(99,102,241,0.06)',
  },
  // Support programmatic focus state (useful for screen reader + JS focus management)
  '&.focus-visible': {
    boxShadow: `0 0 0 3px rgba(99,102,241,0.16)`,
    backgroundColor: active ? 'rgba(107,83,140,0.14)' : 'rgba(99,102,241,0.06)',
  },
});

export const card = { background: '#fff', p: { xs: 2, md: 3 }, borderRadius: 2, boxShadow: '0 6px 18px rgba(16,24,40,0.04)' };
export const smallCard = { bgcolor: '#fff', p: { xs: 2, md: 2 }, borderRadius: 2, boxShadow: '0 6px 18px rgba(16,24,40,0.04)' };

export const tableWrapper = { overflowX: 'auto', bgcolor: 'transparent' };
export const table = { width: '100%', borderCollapse: 'collapse', minWidth: 650 };
export const th = { p: 1, textAlign: 'left', color: '#374151' };
export const td = { p: 1, verticalAlign: 'top' };

export const orderDetailPopup = { position: 'relative', bgcolor: '#fff', p: 3, borderRadius: 1, boxShadow: 2, mb: 2 };

export const customerBar = { width: '100%', bgcolor: '#fff', boxShadow: '0 1px 0 rgba(0,0,0,0.04)' };
export const customerInner = { maxWidth: 1180, mx: 'auto', py: 2.5, px: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' };
