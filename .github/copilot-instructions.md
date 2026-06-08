# Copilot Instructions - Sales & Revenue Dashboard

This project is a React-based Sales and Revenue Analysis Dashboard with the following setup and development guidelines.

## Project Overview
- **Type**: React + Vite Web Application
- **Purpose**: Interactive data visualization dashboard for sales and revenue analysis
- **Key Features**: CSV data import, KPI tracking, advanced filtering, interactive charts

## Project Structure
- `src/components/` - React components (Dashboard, Charts, Filters, Upload)
- `src/utils/` - Data processing functions (CSV parsing, KPI calculations)
- `src/data/` - Sample CSV data files
- `index.html` - Entry HTML file
- `vite.config.js` - Vite configuration
- `package.json` - Dependencies and scripts

## Development Commands
- `npm install` - Install dependencies
- `npm run dev` - Start development server (port 3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Dependencies
- react ^18.2.0 - UI framework
- recharts ^2.10.0 - Charting library
- papaparse ^5.4.1 - CSV parsing
- vite ^5.0.0 - Build tool
- tailwindcss ^3.3.0 - CSS framework (optional)

## Key Implementation Details
1. **Data Flow**: CSV Upload → Parse → Apply Filters → Calculate KPIs → Update Charts
2. **State Management**: React hooks (useState, useEffect) for data and filter state
3. **Visualization**: Recharts components for charts and graphs
4. **Styling**: Inline styles for component styling, CSS files for globals
5. **Data Processing**: Papa Parse for CSV, custom functions for KPI calculation

## Customization Notes
- Modify `src/data/sales_data.csv` to change sample data
- Edit chart colors in component files (COLORS array)
- Adjust KPI thresholds in `dataProcessor.js`
- Add new filters in FilterPanel component

## Verification Checklist
- All components render without errors
- CSV upload functionality works
- Filters update charts in real-time
- Charts display correctly with sample data
- Responsive layout works on different screen sizes
