# SM DIGITAL STUDIO — Sales & Business Intelligence Dashboard

A modern **Sales & Business Intelligence Dashboard** built for **SM DIGITAL STUDIO** to monitor revenue, sales performance, products, customers, regional performance, transactions, and business KPIs through an interactive analytics interface.

---

## 📊 Dashboard Overview

The application provides a centralized business intelligence platform with interactive filters, KPI cards, charts, analytics views, tables, reports, and configurable business settings.

It is designed to transform business data into clear and actionable insights for decision-making.

---

## ✨ Key Features

### Executive Overview

* Revenue and profit KPIs
* Monthly performance trends
* Sales target tracking
* Category distribution
* Regional performance
* Customer segmentation
* Recent transactions

### Sales Analytics

* Month-over-month performance
* Revenue and sales volume analysis
* 12-month financial matrix
* Interactive charts
* CSV data export

### Products

* Product/catalog breakdown
* Product performance
* Growth momentum
* Inventory/status tracking
* Search and filtering
* CSV export

### Customers

* Customer segmentation
* New vs Returning customers
* Premium and Business customer groups
* Customer CRM list
* Customer performance analysis

### Regional Analytics

* State-level sales performance
* Regional comparison
* City-level business hubs
* Interactive regional charts

### Reports

* Business intelligence reports
* Interactive report previews
* Report cards
* CSV export functionality

### Settings

* Agency preferences
* Business target benchmarks
* Dashboard theme settings
* Configurable dashboard preferences

---

## 🎛️ Interactive Filtering

The dashboard includes centralized filtering for:

* Date Range
* State / Region
* Category
* Customer Type
* Payment Status
* Search Query

Changes to the filters dynamically update the dashboard's KPIs, charts, and tables.

---

## 🏗️ Technology Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS

### Data Visualization

* Recharts
* Interactive charts
* Responsive chart containers
* Custom tooltips

### State Management

* React Context API
* Centralized `DashboardContext`

### Data & Utilities

* TypeScript interfaces
* Indian Rupee formatting
* ₹ Lakhs / Crores formatting
* Percentage formatting
* Date formatting
* Client-side CSV export

---

## 📁 Project Structure

```text
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
│
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    │
    ├── types/
    │   └── dashboard.ts
    │
    ├── utils/
    │   └── formatters.ts
    │
    ├── data/
    │   └── mockData.ts
    │
    ├── context/
    │   └── DashboardContext.tsx
    │
    ├── views/
    │   ├── OverviewView.tsx
    │   ├── SalesAnalyticsView.tsx
    │   ├── ProductsView.tsx
    │   ├── CustomersView.tsx
    │   ├── RegionsView.tsx
    │   ├── ReportsView.tsx
    │   └── SettingsView.tsx
    │
    └── components/
        ├── layout/
        │   ├── Sidebar.tsx
        │   ├── Header.tsx
        │   ├── FilterBar.tsx
        │   └── SearchModal.tsx
        │
        ├── common/
        │   ├── KPICard.tsx
        │   ├── Badge.tsx
        │   └── DateRangePicker.tsx
        │
        ├── charts/
        │   ├── RevenueChart.tsx
        │   ├── CategoryDonutChart.tsx
        │   ├── RegionalBarChart.tsx
        │   ├── SalesTargetCard.tsx
        │   └── CustomerSegmentationChart.tsx
        │
        └── tables/
            ├── ProductTable.tsx
            └── TransactionTable.tsx
```

---

## 🧠 Application Architecture

The dashboard follows a modular architecture with three primary layers.

### 1. State & Filter Layer

`DashboardContext.tsx`

Handles:

* Active dashboard tab
* Search
* Date filters
* Regional filters
* Category filters
* Customer filters
* Payment status
* Theme state
* Filtered datasets
* KPI recalculation

### 2. Data & Formatting Layer

The `types`, `data`, and `utils` directories provide:

* Type-safe dashboard models
* Business datasets
* Currency formatting
* Date formatting
* Percentage calculations
* CSV generation

### 3. Presentation Layer

The `views` and `components` directories provide:

* Dashboard pages
* KPI cards
* Charts
* Tables
* Filters
* Navigation
* Search
* Responsive UI

---

## 🚀 Run Locally

### Prerequisites

Make sure you have:

* Node.js
* npm
* VS Code

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:3000/
```

### 3. Create a production build

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

---

## 📱 Responsive Design

The dashboard is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

The interface uses responsive layouts and responsive chart containers to adapt to different screen sizes.

---

## 📈 Business Intelligence Modules

| Module          | Purpose                       |
| --------------- | ----------------------------- |
| Overview        | Executive business summary    |
| Sales Analytics | Revenue and sales performance |
| Products        | Product/catalog analysis      |
| Customers       | Customer segmentation and CRM |
| Regions         | Geographic performance        |
| Reports         | Business intelligence reports |
| Settings        | Dashboard configuration       |

---

## 📤 Data Export

Selected dashboard datasets can be exported as CSV files directly from the application.

Supported areas include:

* Sales analytics
* Product data
* Transaction data
* Business reports

---

## 🎯 Dashboard Goals

The primary objectives of this application are to:

1. Centralize business information.
2. Monitor sales and revenue performance.
3. Identify high-performing products and categories.
4. Understand customer behavior.
5. Compare regional performance.
6. Track business targets.
7. Provide actionable business intelligence.
8. Reduce manual spreadsheet-based analysis.

---

## 🔮 Future Improvements

Potential future enhancements include:

* Live database integration
* Real-time sales synchronization
* Authentication and role-based access
* Admin dashboard
* Cloud data storage
* Automated report generation
* PDF report export
* Email report delivery
* Advanced forecasting
* Sales prediction
* Automated KPI alerts
* Power BI integration
* CRM integration

---

## 🌐 Deployment

The application can be deployed using modern frontend hosting platforms such as:

* Vercel
* Netlify
* Google Cloud
* Other Vite-compatible hosting platforms

For Vercel deployment:

```bash
npm run build
```

Then connect the GitHub repository to Vercel and configure the project as a Vite application.

---

## 🏢 About SM DIGITAL STUDIO

**SM DIGITAL STUDIO**

**Design • Develop • Analyze**

SM DIGITAL STUDIO is a digital studio focused on:

* Website Development
* Dashboard Development
* Poster & Graphic Design
* Video Editing & Motion Graphics

This Business Intelligence Dashboard is part of the studio's internal digital analytics and business management ecosystem.

---

## 👨‍💻 Project

**Project:** SM DIGITAL STUDIO Sales & Business Intelligence Dashboard

**Category:** Business Intelligence / Sales Analytics / Data Visualization

**Frontend:** React + TypeScript + Vite

**Visualization:** Recharts

**Styling:** Tailwind CSS

---

## 📄 License

This project is developed for **SM DIGITAL STUDIO**.

All rights reserved unless otherwise specified.

