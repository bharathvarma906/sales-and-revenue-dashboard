import Papa from 'papaparse';

export const parseCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: {
        Quantity: true,
        'Unit Price': true,
        'Total Sales': true,
      },
      complete: (results) => {
        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

export const parseCSVText = (text) => {
  return new Promise((resolve, reject) => {
    Papa.parse(text, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: {
        Quantity: true,
        'Unit Price': true,
        'Total Sales': true,
      },
      complete: (results) => {
        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

export const calculateKPIs = (data) => {
  if (!data || data.length === 0) return null;

  const totalSales = data.reduce((sum, row) => sum + (row['Total Sales'] || 0), 0);
  const totalQuantity = data.reduce((sum, row) => sum + (row.Quantity || 0), 0);
  const avgOrderValue = totalSales / data.length;
  
  return {
    totalSales: totalSales.toFixed(2),
    totalQuantity,
    avgOrderValue: avgOrderValue.toFixed(2),
    totalTransactions: data.length,
  };
};

export const getTopProducts = (data, limit = 5) => {
  if (!data || data.length === 0) return [];

  const productMap = {};
  data.forEach((row) => {
    const product = row.Product;
    if (!productMap[product]) {
      productMap[product] = {
        name: product,
        sales: 0,
        quantity: 0,
        transactions: 0,
      };
    }
    productMap[product].sales += row['Total Sales'] || 0;
    productMap[product].quantity += row.Quantity || 0;
    productMap[product].transactions += 1;
  });

  return Object.values(productMap)
    .sort((a, b) => b.sales - a.sales)
    .slice(0, limit);
};

export const getRevenueTrend = (data) => {
  if (!data || data.length === 0) return [];

  const trendMap = {};
  data.forEach((row) => {
    const date = row.Date;
    if (!trendMap[date]) {
      trendMap[date] = 0;
    }
    trendMap[date] += row['Total Sales'] || 0;
  });

  return Object.keys(trendMap)
    .sort()
    .map((date) => ({
      date,
      revenue: trendMap[date],
    }));
};

export const getRegionBreakdown = (data) => {
  if (!data || data.length === 0) return [];

  const regionMap = {};
  data.forEach((row) => {
    const region = row.Region;
    if (!regionMap[region]) {
      regionMap[region] = {
        name: region,
        sales: 0,
        quantity: 0,
      };
    }
    regionMap[region].sales += row['Total Sales'] || 0;
    regionMap[region].quantity += row.Quantity || 0;
  });

  return Object.values(regionMap).sort((a, b) => b.sales - a.sales);
};

export const getCategoryBreakdown = (data) => {
  if (!data || data.length === 0) return [];

  const categoryMap = {};
  data.forEach((row) => {
    const category = row.Category;
    if (!categoryMap[category]) {
      categoryMap[category] = {
        name: category,
        sales: 0,
        quantity: 0,
      };
    }
    categoryMap[category].sales += row['Total Sales'] || 0;
    categoryMap[category].quantity += row.Quantity || 0;
  });

  return Object.values(categoryMap).sort((a, b) => b.sales - a.sales);
};
