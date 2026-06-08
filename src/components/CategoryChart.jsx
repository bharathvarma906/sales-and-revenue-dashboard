import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const CategoryChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>No data available</div>;
  }

  const chartData = data.map((category) => ({
    name: category.name,
    sales: category.sales,
    quantity: category.quantity,
  }));

  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    }}>
      <h3 style={{ marginBottom: '20px', color: '#2c3e50' }}>Sales by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip formatter={(value) => (typeof value === 'number' ? `$${value.toFixed(2)}` : value)} />
          <Legend />
          <Bar yAxisId="left" dataKey="sales" fill="#3498db" name="Sales ($)" />
          <Bar yAxisId="right" dataKey="quantity" fill="#f39c12" name="Quantity" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
