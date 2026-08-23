import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { KPICard } from '../components/common/KPICard';
import { RevenueChart } from '../components/charts/RevenueChart';
import { CategoryDonutChart } from '../components/charts/CategoryDonutChart';
import { RegionalBarChart } from '../components/charts/RegionalBarChart';
import { CustomerSegmentationChart } from '../components/charts/CustomerSegmentationChart';
import { SalesTargetCard } from '../components/charts/SalesTargetCard';
import { ProductTable } from '../components/tables/ProductTable';
import { TransactionTable } from '../components/tables/TransactionTable';
import { FilterBar } from '../components/layout/FilterBar';
import { DateRangePicker } from '../components/common/DateRangePicker';
import { ExecutiveInsightsPanel } from '../components/common/ExecutiveInsightsPanel';
import { Filter, Download } from 'lucide-react';
import { exportToCSV } from '../utils/formatters';

export const OverviewView: React.FC = () => {
  const {
    kpis,
    isFilterDrawerOpen,
    toggleFilterDrawer,
    hasActiveFilters,
    products,
  } = useDashboard();

  const handleQuickExportReport = () => {
    exportToCSV(
      products.map((p) => ({
        'Product Name': p.name,
        'SKU': p.sku,
        'Category': p.category,
        'Revenue (INR)': p.revenue,
        'Profit (INR)': p.profit,
        'Units Sold': p.unitsSold,
        'Margin (%)': `${p.margin}%`,
        'Status': p.status,
      })),
      'SM_Digital_Studio_Executive_Summary'
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. Header / Top Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
            Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>

        {/* Right Controls: Date Range, Filters Toggle, Export Report */}
        <div className="flex flex-wrap items-center gap-2.5">
          <DateRangePicker />

          <button
            onClick={toggleFilterDrawer}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors shadow-xs ${
              isFilterDrawerOpen || hasActiveFilters
                ? 'bg-[#3B82F6]/15 border-[#3B82F6] text-[#3B82F6]'
                : 'bg-[#111827] border-[#1E293B] text-[#F8FAFC] hover:bg-[#1E293B]'
            }`}
            title="Toggle Filter Controls"
          >
            <Filter className="h-3.5 w-3.5" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
            )}
          </button>

          <button
            onClick={handleQuickExportReport}
            className="flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#2563EB] transition-colors"
            title="Export Executive Report"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Global Filter Bar */}
      {(isFilterDrawerOpen || hasActiveFilters) && (
        <div className="transition-all">
          <FilterBar />
        </div>
      )}

      {/* 2. Five KPI Cards in one responsive row on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* 3. Main Analytics Area (Three-column analytical section) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Large Left Card: Revenue & Profit Overview */}
        <div className="lg:col-span-6 xl:col-span-6">
          <RevenueChart />
        </div>

        {/* Middle Card: Sales by Category */}
        <div className="lg:col-span-6 xl:col-span-3">
          <CategoryDonutChart />
        </div>

        {/* Right Card: Sales by Region */}
        <div className="lg:col-span-12 xl:col-span-3">
          <RegionalBarChart />
        </div>
      </div>

      {/* Executive Insights Panel */}
      <ExecutiveInsightsPanel />

      {/* 4. Lower Analytics Section (Three-column layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Top Products */}
        <div className="lg:col-span-12 xl:col-span-5">
          <ProductTable limit={5} showPagination={true} title="Top Products" />
        </div>

        {/* Middle Column: Customer Segmentation + Sales Target */}
        <div className="lg:col-span-6 xl:col-span-4 space-y-5 flex flex-col justify-between">
          <CustomerSegmentationChart />
          <SalesTargetCard />
        </div>

        {/* Right Column: Recent Transactions */}
        <div className="lg:col-span-6 xl:col-span-3">
          <TransactionTable limit={5} showPagination={true} title="Recent Transactions" />
        </div>
      </div>
    </div>
  );
};
