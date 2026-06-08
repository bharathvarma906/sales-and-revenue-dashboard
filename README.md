# Sales & Revenue Analysis Dashboard

An interactive React dashboard for analyzing sales and revenue data with real-time KPI tracking, visual analytics, and advanced filtering capabilities.

## Features

- **📊 KPI Dashboard**: Track total sales, quantity sold, average order value, and total transactions
- **📈 Revenue Trends**: Visualize revenue over time with interactive line charts
- **🏆 Top Products Analysis**: Identify best-selling products by sales volume and quantity
- **🗺️ Regional Breakdown**: Analyze sales performance by geographic region using pie charts
- **📦 Category Insights**: View sales distribution across product categories
- **🔍 Advanced Filters**: Filter data by date range, product, region, and category
- **📁 CSV Import**: Upload your own sales data or use included sample data
- **🎯 Interactive Slicers**: Real-time filtering with instant dashboard updates

## Project Structure

```
sales-revenue-dashboard/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx           # Main dashboard container
│   │   ├── KPICard.jsx             # KPI metric cards
│   │   ├── RevenueChart.jsx        # Revenue trend chart
│   │   ├── TopProductsChart.jsx    # Top products bar chart
│   │   ├── RegionChart.jsx         # Regional breakdown pie chart
│   │   ├── CategoryChart.jsx       # Category analysis chart
│   │   ├── DataUpload.jsx          # CSV file upload component
│   │   └── FilterPanel.jsx         # Filter and slicer controls
│   ├── data/
│   │   └── sales_data.csv          # Sample sales data
│   ├── utils/
│   │   └── dataProcessor.js        # Data parsing and KPI calculations
│   ├── App.jsx                     # Root component
│   ├── main.jsx                    # Entry point
│   ├── index.css                   # Global styles
│   └── App.css                     # App-specific styles
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

## Data Format

Import CSV files with the following columns:
- **Date**: Transaction date (YYYY-MM-DD format)
- **Product**: Product name
- **Category**: Product category
- **Quantity**: Units sold
- **Unit Price**: Price per unit
- **Total Sales**: Total revenue from transaction
- **Region**: Geographic region

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Development Server

Start the development server:
```bash
npm run dev
```

The dashboard will open at `http://localhost:3000`

### Build for Production

Create an optimized build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Usage

1. **Load Sample Data**: The dashboard automatically loads sample sales data on startup
2. **Upload Your Data**: Click "Choose CSV File" to import your own sales data
3. **Apply Filters**: Use the filter panel to narrow down data by:
   - Date range (start and end dates)
   - Specific products
   - Geographic regions
   - Product categories
4. **View Analytics**: Charts and KPIs update in real-time as filters are applied
5. **Reset Filters**: Click "Reset Filters" to return to the full dataset

## Technology Stack

- **React 18.2**: UI framework
- **Recharts 2.10**: Data visualization library
- **Vite 5.0**: Build tool and dev server
- **Papa Parse 5.4**: CSV parsing library
- **Tailwind CSS 3.3**: Utility-first CSS framework (optional)

## Key Components

### Dashboard (Main Container)
- Manages state for raw and filtered data
- Handles data upload and filter changes
- Orchestrates all child components

### Data Processor
- Parses CSV files using Papa Parse
- Calculates KPIs (total sales, average order value, etc.)
- Aggregates data for top products, regions, and categories
- Provides revenue trend data

### Chart Components
- **RevenueChart**: Line chart showing daily revenue trends
- **TopProductsChart**: Dual-axis bar chart with sales and quantity
- **RegionChart**: Pie chart showing regional sales distribution
- **CategoryChart**: Bar chart comparing category performance

### Filter Panel
- Multi-select filters for products, regions, and categories
- Date range picker for temporal filtering
- Real-time filter application

## Sample Data

The dashboard includes 75 sample transactions spanning January to May 2024 covering:
- 5 products: Laptop Pro, Wireless Mouse, USB-C Cable, Monitor 4K, Keyboard Mechanical, Headphones Premium
- 2 categories: Electronics, Accessories
- 4 regions: North, South, East, West

## Insights You Can Generate

- Which products generate the most revenue?
- How does revenue trend over time?
- Which regions perform best?
- What's the average order value by product?
- Which category dominates sales?
- Seasonal revenue patterns
- Product performance by region

## Future Enhancements

- Excel file import support (.xlsx)
- Database connectivity for live data
- Export reports to PDF
- Advanced date range presets (Last 30 days, etc.)
- Drill-down analytics
- User authentication
- Dashboard saving and sharing
- Real-time data streaming

## Troubleshooting

**CSV Upload Not Working**
- Ensure CSV has correct column headers
- Verify Date format is YYYY-MM-DD
- Check that numeric fields contain valid numbers

**Charts Not Displaying**
- Verify data has at least one record
- Check browser console for errors
- Ensure data types are correct in CSV

## License

MIT License - feel free to use and modify for your projects.

## Support

For issues or questions, please refer to the code comments in individual components.
