# E-commerce Admin Dashboard

A comprehensive admin dashboard for managing luxury custom fashion e-commerce operations, specializing in tailored products (áo dài, suits, wedding dresses) targeting the US market.

## 🌟 Features

### Dashboard Overview ✅
- **Real-time KPIs**: Today's revenue, orders count, new customers, and conversion rate
- **Revenue Analytics**: Interactive line chart showing revenue trends over the last 7 days
- **Recent Orders**: Quick view of the latest order activities with status indicators
- **Top Selling Products**: Performance ranking of best-selling items
- **Status Indicators**: Color-coded chips for easy status recognition

### Order Management ✅
- **Comprehensive Order Table**: Complete order listing with customer details, payment status, and fulfillment tracking
- **Advanced Filtering**: Search by order ID, customer name, date range, and order status
- **Status Management**: Easy order status updates with tracking number integration
- **Multi-carrier Support**: USPS, UPS, and FedEx shipping integration
- **Quick Actions**: View details, update status, print invoices, and track shipments
- **Export Functionality**: Export orders for reporting and analysis

## 🚀 Quick Start

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn package manager

### Installation & Setup

**The development server is already running at `http://localhost:3000`**

To set up from scratch:
1. Install dependencies: `npm install`
2. Start development server: `npm start`
3. Build for production: `npm run build`

## 📁 Project Structure

```
src/
├── components/
│   └── Layout/Layout.tsx       # Main layout with sidebar navigation
├── pages/
│   ├── Dashboard/DashboardSimple.tsx  # Dashboard overview page
│   └── Orders/OrdersClean.tsx         # Order management page
├── store/                      # Redux state management
├── services/api.ts             # API service layer
├── types/index.ts              # TypeScript definitions
└── utils/theme.ts              # MUI theme configuration
```

## 🎨 Design System
- **UI Framework**: Material-UI (MUI) with custom professional theme
- **Colors**: Primary blue (#1976d2), Success green, Warning orange
- **Typography**: Inter font family for modern readability
- **Components**: Rounded cards, subtle shadows, hover effects

## 📊 Modules Status

### ✅ Completed Modules
1. **Dashboard Module** - Real-time KPIs, revenue charts, recent activities
2. **Order Management** - Full order lifecycle with status tracking

### 🚧 Planned Modules
3. **Product Management** - Catalog with custom measurements support
4. **Customer Management** - Customer profiles and order history  
5. **Marketing & Promotions** - Discount codes and campaigns
6. **Analytics & Reporting** - Advanced business intelligence

## 🛡️ Technology Stack
- **Frontend**: React 18 + TypeScript
- **State**: Redux Toolkit
- **UI**: Material-UI (MUI)
- **Charts**: Recharts
- **Routing**: React Router
- **Build**: Create React App

## 🌐 Deployment Ready
Built for static hosting on Netlify, Vercel, AWS S3, or GitHub Pages.

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner in interactive watch mode

---
**Built with ❤️ for the luxury fashion industry**