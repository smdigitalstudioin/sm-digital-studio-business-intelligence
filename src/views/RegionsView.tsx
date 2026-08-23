import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { FilterBar } from '../components/layout/FilterBar';
import { RegionalBarChart } from '../components/charts/RegionalBarChart';
import { formatIndianCurrency, exportToCSV } from '../utils/formatters';
import { MapPin, TrendingUp, Building2, ShoppingBag, Download, ArrowUpRight } from 'lucide-react';

export const RegionsView: React.FC = () => {
  const { regions, setRegionFilter, filters } = useDashboard();

  const totalRegionalRevenue = regions.reduce((acc, r) => acc + r.revenue, 0);
  const totalRegionalProfit = regions.reduce((acc, r) => acc + r.profit, 0);

  const handleExportRegions = () => {
    exportToCSV(
      regions.map((r) => ({
        'State / Region': r.region,
        'Revenue (INR)': r.revenue,
        'Profit (INR)': r.profit,
        'Profit Margin (%)': `${((r.profit / r.revenue) * 100).toFixed(1)}%`,
        'Orders Count': r.orders,
        'Active Customers': r.customers,
        'Growth Rate (%)': `+${r.growthRate}%`,
        'Top Metro Hub': r.topCity,
      })),
      'SM_Digital_Regional_State_Performance'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
          Regional Sales Matrix
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
          Territory revenue distribution, top urban hubs and state expansion velocity
        </p>
      </div>

      <FilterBar />

      {/* Regional Top Line Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Aggregated Regional Rev</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
              <MapPin className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {formatIndianCurrency(totalRegionalRevenue, true)}
          </div>
          <p className="mt-1 text-xs text-[#22C55E] flex items-center gap-1 font-semibold">
            <ArrowUpRight className="h-3 w-3" />
            6 Core High-Growth States
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Regional Net Profit</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {formatIndianCurrency(totalRegionalProfit, true)}
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            30.1% Average Net Margin
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Primary Revenue Anchor</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20">
              <Building2 className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-lg font-bold text-[#F8FAFC]">
            Tamil Nadu (₹7.8L)
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            31.4% of total state revenue
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Fastest Growth Rate</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-lg font-bold text-[#22C55E]">
            Tamil Nadu (+22.4%)
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Karnataka close 2nd (+19.8%)
          </p>
        </div>
      </div>

      {/* Bar Chart Section */}
      <RegionalBarChart />

      {/* 6 Regional State Deep-Dive Cards */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">
              State Performance Breakdown & Urban Hubs
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Detailed sales performance across South and Western zones
            </p>
          </div>
          <button
            onClick={handleExportRegions}
            className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:bg-[#1E293B] transition-colors shadow-xs"
          >
            <Download className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span>Export Regional CSV</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {regions.map((reg) => {
            const isSelected = filters.region === reg.region;
            const margin = ((reg.profit / reg.revenue) * 100).toFixed(1);

            return (
              <div
                key={reg.region}
                onClick={() => setRegionFilter(isSelected ? 'All' : reg.region)}
                className={`rounded-xl border p-5 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#3B82F6]/10 shadow-md'
                    : 'border-[#1E293B] bg-[#111827] hover:border-[#334155] shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">
                      Regional Territory
                    </span>
                    <h4 className="text-lg font-bold text-[#F8FAFC] mt-0.5">
                      {reg.region}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-0.5 rounded-md bg-[#22C55E]/10 text-[#22C55E] px-2 py-0.5 text-xs font-bold border border-[#22C55E]/20">
                    <ArrowUpRight className="h-3 w-3" />
                    +{reg.growthRate}%
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-[#0F172A] border border-[#1E293B] p-2.5">
                    <span className="text-[9px] uppercase font-bold text-[#94A3B8]">Revenue</span>
                    <p className="text-sm font-bold text-[#F8FAFC]">
                      {formatIndianCurrency(reg.revenue, true)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#0F172A] border border-[#1E293B] p-2.5">
                    <span className="text-[9px] uppercase font-bold text-[#94A3B8]">Net Profit</span>
                    <p className="text-sm font-bold text-[#22C55E]">
                      {formatIndianCurrency(reg.profit, true)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1E293B] space-y-1.5 text-xs text-[#94A3B8]">
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-[#94A3B8]">
                      <Building2 className="h-3 w-3 text-[#3B82F6]" /> Primary Hub:
                    </span>
                    <span className="font-semibold text-[#F8FAFC]">{reg.topCity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1 text-[#94A3B8]">
                      <ShoppingBag className="h-3 w-3 text-[#06B6D4]" /> Total Orders:
                    </span>
                    <span className="font-medium text-[#F8FAFC]">{reg.orders} ({reg.customers} clients)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8]">Net Profit Margin:</span>
                    <span className="font-semibold text-[#22C55E]">{margin}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
