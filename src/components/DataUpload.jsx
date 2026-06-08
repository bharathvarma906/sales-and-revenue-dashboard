import React from 'react';

const DataUpload = ({ onDataUpload }) => {
  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const text = await file.text();
      onDataUpload(text);
    }
  };

  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      marginBottom: '20px',
    }}>
      <h3 style={{ marginBottom: '15px', color: '#2c3e50' }}>Import Data</h3>
      <label style={{
        display: 'inline-block',
        padding: '10px 20px',
        backgroundColor: '#3498db',
        color: 'white',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        transition: 'background-color 0.3s',
      }}>
        Choose CSV File
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </label>
      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        📄 Supported format: CSV files with columns: Date, Product, Category, Quantity, Unit Price, Total Sales, Region
      </p>
    </div>
  );
};

export default DataUpload;
