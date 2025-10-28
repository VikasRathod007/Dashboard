import React from 'react';

const NoDataCard = ({ title = 'No items found', message = '', ctaText, ctaHref }) => {
  return (
    <div className="text-center py-8 bg-transparent">
      <div className="mb-4">
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="90" height="90" rx="12" fill="#F3F0F8" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">{title}</h3>
      {message && <p className="text-gray-500 mb-4">{message}</p>}
      {ctaText && (
        <a href={ctaHref || '#'} className="inline-block px-6 py-2 rounded-full text-white" style={{ background: '#822DE4' }}>
          {ctaText}
        </a>
      )}
    </div>
  );
};

export default NoDataCard;
