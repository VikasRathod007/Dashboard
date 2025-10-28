import React, { useEffect, useState } from 'react';

// Public REST API for countries: https://restcountries.com/v3.1/all
// For states/provinces we'll use a simple placeholder API for India via https://countriesnow.space/api/v0.1/countries/states

const AddressTab = ({ onAddAddress, userInfo }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [states, setStates] = useState([]);
  const [form, setForm] = useState({ first_name: '', last_name: '', phone: '', address1: '', address2: '', city: '', zip: '', country: 'India', province: '' });

  useEffect(() => {
    // fetch countries list
    fetch('https://restcountries.com/v3.1/all')
      .then((r) => r.json())
      .then((data) => {
        const list = data
          .map((c) => ({ name: c.name.common, code: c.cca2 }))
          .sort((a, b) => a.name.localeCompare(b.name));
        setCountries(list);
      })
      .catch(() => setCountries([{ name: 'India', code: 'IN' }]));
  }, []);

  useEffect(() => {
    // fetch states for selected country using countriesnow.space (works for India)
    if (!selectedCountry) return;
    fetch('https://countriesnow.space/api/v0.1/countries/states', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ country: selectedCountry }),
    })
      .then((r) => r.json())
      .then((res) => {
        if (res && res.data && Array.isArray(res.data.states)) {
          setStates(res.data.states.map((s) => s.name));
        } else if (res && res.data && res.data.length) {
          setStates(res.data.map((s) => s.name));
        } else {
          setStates([]);
        }
      })
      .catch(() => setStates([]));
  }, [selectedCountry]);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  return (
    <div className="address-tab" style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
      {/* <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <button aria-label="back" style={{ background: 'transparent', border: 'none' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" viewBox="0 0 24 16" fill="none">
            <path d="M0.292893 7.29289C-0.0976311 7.68342 -0.0976311 8.31658 0.292893 8.70711L6.65685 15.0711C7.04738 15.4616 7.68054 15.4616 8.07107 15.0711C8.46159 14.6805 8.46159 14.0474 8.07107 13.6569L2.41421 8L8.07107 2.34315C8.46159 1.95262 8.46159 1.31946 8.07107 0.928932C7.68054 0.538408 7.04738 0.538408 6.65685 0.928932L0.292893 7.29289ZM1 9H24V7H1V9Z" fill="#6B538C"></path>
          </svg>
        </button>
        <h3 style={{ margin: 0 }}>My Address</h3>
      </div> */}

      <div>
        {/* show user's addresses if available */}
        {userInfo?.addresses?.length ? (
          <div className="account__addresses-list">
            {userInfo.addresses.map((a, idx) => (
              <div key={idx} style={{ padding: 12, border: '1px solid #F3F4F6', borderRadius: 8, marginBottom: 8 }}>
                <div style={{ fontWeight: 600 }}>{a.name}</div>
                <div style={{ color: '#6b7280' }}>{a.addressLine1}, {a.city} {a.zip}</div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <button onClick={openDrawer} className="account__address account__address--empty link text--subdued" aria-controls="drawer-new-address" aria-expanded={drawerOpen}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M12 5V19" stroke="#6B538C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              Add a new address
            </button>
          </div>
        )}
      </div>

      {/* Drawer */}
      {drawerOpen && (
        <div role="dialog" aria-modal="true" className="drawer" style={{ position: 'fixed', right: 0, top: 0, width: '420px', height: '100%', background: '#fff', boxShadow: '-6px 0 20px rgba(0,0,0,0.08)', zIndex: 60, padding: 20 }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0 }}>Add a new address</h3>
            <button onClick={closeDrawer} aria-label="Close" style={{ border: 'none', background: 'transparent' }}>✕</button>
          </header>

          <div style={{ marginTop: 12 }}>
            <form onSubmit={(e) => { e.preventDefault(); /* submit via existing flow or callback */ closeDrawer(); if (onAddAddress) onAddAddress(form); }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <div>
                  <input name="first_name" placeholder="First name" required onChange={handleChange} />
                </div>
                <div>
                  <input name="last_name" placeholder="Last name" onChange={handleChange} />
                </div>
              </div>

              <div style={{ marginTop: 8 }}>
                <input name="phone" placeholder="Phone number" required onChange={handleChange} />
              </div>

              <div style={{ marginTop: 8 }}>
                <input name="address1" placeholder="Address 1" required onChange={handleChange} />
              </div>

              <div style={{ marginTop: 8 }}>
                <input name="address2" placeholder="Address 2" onChange={handleChange} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
                <div>
                  <input name="city" placeholder="City" required onChange={handleChange} />
                </div>
                <div>
                  <input name="zip" placeholder="Zip code" required onChange={handleChange} />
                </div>
              </div>

              <div style={{ marginTop: 8 }}>
                <label>Country</label>
                <select value={selectedCountry} onChange={(e) => { setSelectedCountry(e.target.value); setForm((p) => ({ ...p, country: e.target.value })); }}>
                  {countries.map((c) => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              {states.length > 0 && (
                <div style={{ marginTop: 8 }}>
                  <label>Province</label>
                  <select name="province" onChange={handleChange}>
                    {states.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              )}

              <div style={{ marginTop: 12 }}>
                <button type="submit" className="button button--primary">Add a new address</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressTab;
