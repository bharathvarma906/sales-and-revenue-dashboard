import React from 'react';

const KPICard = ({ title, value, format = 'number', icon = '📊' }) => {
  const formattedValue = format === 'currency' ? `$${value}` : value;

  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      flex: '1',
      minWidth: '200px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '28px', marginBottom: '10px' }}>{icon}</div>
      <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>{title}</div>
      <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>
        {formattedValue}
      </div>
    </div>
  );
};

export default KPICard;
