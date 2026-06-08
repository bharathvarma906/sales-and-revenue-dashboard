import React from 'react';

const FilterPanel = ({ 
  data, 
  filters, 
  onFilterChange, 
  onReset 
}) => {
  const getUniqueValues = (key) => {
    if (!data) return [];
    return [...new Set(data.map((item) => item[key]))].sort();
  };

  const products = getUniqueValues('Product');
  const regions = getUniqueValues('Region');
  const categories = getUniqueValues('Category');
  const dates = getUniqueValues('Date');

  const handleProductChange = (product) => {
    const updatedProducts = filters.products.includes(product)
      ? filters.products.filter((p) => p !== product)
      : [...filters.products, product];
    onFilterChange({ ...filters, products: updatedProducts });
  };

  const handleRegionChange = (region) => {
    const updatedRegions = filters.regions.includes(region)
      ? filters.regions.filter((r) => r !== region)
      : [...filters.regions, region];
    onFilterChange({ ...filters, regions: updatedRegions });
  };

  const handleCategoryChange = (category) => {
    const updatedCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: updatedCategories });
  };

  const handleDateRangeChange = (type, value) => {
    onFilterChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        [type]: value,
      },
    });
  };

  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      marginBottom: '20px',
    }}>
      <h3 style={{ marginBottom: '20px', color: '#2c3e50' }}>Filters & Slicers</h3>

      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#34495e' }}>
          Date Range
        </h4>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="date"
            value={filters.dateRange.start}
            onChange={(e) => handleDateRangeChange('start', e.target.value)}
            style={{
              padding: '8px',
              border: '1px solid #bdc3c7',
              borderRadius: '4px',
              flex: 1,
            }}
          />
          <span>to</span>
          <input
            type="date"
            value={filters.dateRange.end}
            onChange={(e) => handleDateRangeChange('end', e.target.value)}
            style={{
              padding: '8px',
              border: '1px solid #bdc3c7',
              borderRadius: '4px',
              flex: 1,
            }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#34495e' }}>
            Products ({filters.products.length})
          </h4>
          <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
            {products.map((product) => (
              <label key={product} style={{ display: 'block', marginBottom: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={filters.products.includes(product)}
                  onChange={() => handleProductChange(product)}
                  style={{ marginRight: '8px' }}
                />
                {product}
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#34495e' }}>
            Regions ({filters.regions.length})
          </h4>
          <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
            {regions.map((region) => (
              <label key={region} style={{ display: 'block', marginBottom: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={filters.regions.includes(region)}
                  onChange={() => handleRegionChange(region)}
                  style={{ marginRight: '8px' }}
                />
                {region}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#34495e' }}>
          Categories ({filters.categories.length})
        </h4>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {categories.map((category) => (
            <label key={category} style={{ cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                style={{ marginRight: '5px' }}
              />
              {category}
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={onReset}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#95a5a6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterPanel;
