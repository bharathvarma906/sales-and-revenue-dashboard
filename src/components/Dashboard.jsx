import React, { useState, useEffect } from 'react';
import KPICard from './KPICard';
import RevenueChart from './RevenueChart';
import TopProductsChart from './TopProductsChart';
import RegionChart from './RegionChart';
import CategoryChart from './CategoryChart';
import DataUpload from './DataUpload';
import FilterPanel from './FilterPanel';
import {
  parseCSVText,
  calculateKPIs,
  getTopProducts,
  getRevenueTrend,
  getRegionBreakdown,
  getCategoryBreakdown,
} from '../utils/dataProcessor';

const Dashboard = () => {
  const [rawData, setRawData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [filters, setFilters] = useState({
    products: [],
    regions: [],
    categories: [],
    dateRange: { start: '', end: '' },
  });
  const [kpis, setKpis] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [revenueTrend, setRevenueTrend] = useState([]);
  const [regionBreakdown, setRegionBreakdown] = useState([]);
  const [categoryBreakdown, setCategoryBreakdown] = useState([]);

  // Load sample data on component mount
  useEffect(() => {
    const loadSampleData = async () => {
      try {
        const response = await fetch('src/data/sales_data.csv');
        const csvText = await response.text();
        await handleDataUpload(csvText);
      } catch (error) {
        console.log('Sample data will be available after upload');
      }
    };
    loadSampleData();
  }, []);

  const handleDataUpload = async (csvText) => {
    try {
      const data = await parseCSVText(csvText);
      setRawData(data);
      setFilters({
        products: [],
        regions: [],
        categories: [],
        dateRange: { start: '', end: '' },
      });
      applyFilters(data, {
        products: [],
        regions: [],
        categories: [],
        dateRange: { start: '', end: '' },
      });
    } catch (error) {
      console.error('Error parsing CSV:', error);
      alert('Error parsing CSV file. Please ensure it has the correct format.');
    }
  };

  const applyFilters = (data, appliedFilters) => {
    let filtered = data;

    // Date range filter
    if (appliedFilters.dateRange.start || appliedFilters.dateRange.end) {
      filtered = filtered.filter((row) => {
        const rowDate = new Date(row.Date);
        if (appliedFilters.dateRange.start) {
          const startDate = new Date(appliedFilters.dateRange.start);
          if (rowDate < startDate) return false;
        }
        if (appliedFilters.dateRange.end) {
          const endDate = new Date(appliedFilters.dateRange.end);
          if (rowDate > endDate) return false;
        }
        return true;
      });
    }

    // Product filter
    if (appliedFilters.products.length > 0) {
      filtered = filtered.filter((row) =>
        appliedFilters.products.includes(row.Product)
      );
    }

    // Region filter
    if (appliedFilters.regions.length > 0) {
      filtered = filtered.filter((row) =>
        appliedFilters.regions.includes(row.Region)
      );
    }

    // Category filter
    if (appliedFilters.categories.length > 0) {
      filtered = filtered.filter((row) =>
        appliedFilters.categories.includes(row.Category)
      );
    }

    setFilteredData(filtered);
    updateVisualizations(filtered);
  };

  const updateVisualizations = (data) => {
    setKpis(calculateKPIs(data));
    setTopProducts(getTopProducts(data, 5));
    setRevenueTrend(getRevenueTrend(data));
    setRegionBreakdown(getRegionBreakdown(data));
    setCategoryBreakdown(getCategoryBreakdown(data));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (rawData) {
      applyFilters(rawData, newFilters);
    }
  };

  const handleResetFilters = () => {
    setFilters({
      products: [],
      regions: [],
      categories: [],
      dateRange: { start: '', end: '' },
    });
    if (rawData) {
      applyFilters(rawData, {
        products: [],
        regions: [],
        categories: [],
        dateRange: { start: '', end: '' },
      });
    }
  };

  return (
    <div style={{ backgroundColor: '#f5f7fa', minHeight: '100vh', padding: '20px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>
            📊 Sales & Revenue Analysis Dashboard
          </h1>
          <p style={{ color: '#666', fontSize: '14px' }}>
            Interactive data visualization and business intelligence insights
          </p>
        </div>

        {/* Data Upload */}
        <DataUpload onDataUpload={handleDataUpload} />

        {/* Filters */}
        {rawData && (
          <FilterPanel
            data={rawData}
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        )}

        {/* KPI Cards */}
        {kpis && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginBottom: '30px',
          }}>
            <KPICard
              title="Total Sales"
              value={kpis.totalSales}
              format="currency"
              icon="💰"
            />
            <KPICard
              title="Total Quantity"
              value={kpis.totalQuantity}
              format="number"
              icon="📦"
            />
            <KPICard
              title="Average Order Value"
              value={kpis.avgOrderValue}
              format="currency"
              icon="🎯"
            />
            <KPICard
              title="Total Transactions"
              value={kpis.totalTransactions}
              format="number"
              icon="🔄"
            />
          </div>
        )}

        {/* Charts Grid */}
        {filteredData && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
            gap: '20px',
            marginBottom: '20px',
          }}>
            <RevenueChart data={revenueTrend} />
            <TopProductsChart data={topProducts} />
            <RegionChart data={regionBreakdown} />
            <CategoryChart data={categoryBreakdown} />
          </div>
        )}

        {/* Empty State */}
        {!filteredData && (
          <div style={{
            backgroundColor: '#fff',
            padding: '40px',
            borderRadius: '8px',
            textAlign: 'center',
            color: '#666',
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>📁</div>
            <p>Upload a CSV file to begin analysis. Use the sample data button above to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
