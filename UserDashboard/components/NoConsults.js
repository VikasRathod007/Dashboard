import React from 'react';

const NoConsults = () => (
  <div className="no-consults" style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
      <button aria-label="back" style={{ background: 'transparent', border: 'none' }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="16" viewBox="0 0 24 16" fill="none">
          <path d="M0.292893 7.29289C-0.0976311 7.68342 -0.0976311 8.31658 0.292893 8.70711L6.65685 15.0711C7.04738 15.4616 7.68054 15.4616 8.07107 15.0711C8.46159 14.6805 8.46159 14.0474 8.07107 13.6569L2.41421 8L8.07107 2.34315C8.46159 1.95262 8.46159 1.31946 8.07107 0.928932C7.68054 0.538408 7.04738 0.538408 6.65685 0.928932L0.292893 7.29289ZM1 9H24V7H1V9Z" fill="#6B538C"></path>
        </svg>
      </button>
      <h3 style={{ margin: 0 }}>Your Consults</h3>
    </div>

    <div style={{ textAlign: 'center' }}>
      <figure>
        <img src="https://cdn.shopify.com/s/files/1/0532/0998/9283/files/no_consultation_icon_1.png?v=1719484929" alt="no consults" width="240" />
      </figure>
      <h2 style={{ fontWeight: 700, margin: '8px 0' }}>Sorry, no consultations found</h2>
      <p>You can start a new consultation with our qualified doctors!</p>

      <div style={{ marginTop: 12 }}>
        <a href="https://www.clinikally.com/products/video-consult-with-a-skin-hair-specialist" className="button button--primary">Consult Now</a>
      </div>
    </div>
  </div>
);

export default NoConsults;
