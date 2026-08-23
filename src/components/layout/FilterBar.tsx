import React, { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { RegionName, CategoryName, CustomerSegmentType, PaymentStatus } from '../../types/dashboard';
import { Filter, X, RotateCcw, MapPin, Layers, Users, CreditCard, Bug, ChevronDown, ChevronUp } from 'lucide-react';

const regions: (RegionName | 'All')[] = [
  'All',
  'Tamil Nadu',
  'Karnataka',
  'Kerala',
  'Telangana',
  'Andhra Pradesh',
  'Maharashtra',
];

const categories: (CategoryName | 'All')[] = [
  'All',
  'Electronics',
  'Software',
  'Accessories',
  'Services',
  'Other',
];

interface TierOption {
  label: string;
  value: CustomerSegmentType | string | 'All';
}

const tierOptions: TierOption[] = [
  { label: 'All Tiers', value: 'All' },
  { label: 'Premium Tier', value: 'Premium' },
  { label: 'Business Tier', value: 'Business' },
  { label: 'Returning / Standard', value: 'Returning Customers' },
  { label: 'New / Basic', value: 'New Customers' },
];

const paymentStatuses: (PaymentStatus | 'All')[] = ['All', 'Paid', 'Pending', 'Failed'];

export const FilterBar: React.FC = () => {
  const {
    filters,
    setRegionFilter,
    setCategoryFilter,
    setCustomerTypeFilter,
    setPaymentStatusFilter,
    resetFilters,
    hasActiveFilters,
    originalRecordsCount,
    filteredRecordsCount,
  } = useDashboard();

  const [showDebugPanel, setShowDebugPanel] = useState(true);

  return (
    <div className="space-y-2.5">
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Filter Title & Icon */}
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
              <Filter className="h-3.5 w-3.5" />
            </div>
            <span className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
              Global Filters
            </span>
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Region Filter */}
            <div className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1 text-xs">
              <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
              <label className="text-[11px] font-medium text-[#94A3B8]">Region:</label>
              <select
                value={filters.region}
                onChange={(e) => setRegionFilter(e.target.value as RegionName | 'All')}
                className="bg-transparent font-medium text-[#F8FAFC] focus:outline-none cursor-pointer"
              >
                {regions.map((r) => (
                  <option key={r} value={r} className="bg-[#111827] text-[#F8FAFC]">
                    {r === 'All' ? 'All Regions' : r}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1 text-xs">
              <Layers className="h-3.5 w-3.5 text-[#06B6D4]" />
              <label className="text-[11px] font-medium text-[#94A3B8]">Category:</label>
              <select
                value={filters.category}
                onChange={(e) => setCategoryFilter(e.target.value as CategoryName | 'All')}
                className="bg-transparent font-medium text-[#F8FAFC] focus:outline-none cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-[#111827] text-[#F8FAFC]">
                    {c === 'All' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>

            {/* Customer / Package Tier Filter */}
            <div className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1 text-xs">
              <Users className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <label className="text-[11px] font-medium text-[#94A3B8]">Tier / Cohort:</label>
              <select
                value={filters.tier || filters.customerType}
                onChange={(e) => setCustomerTypeFilter(e.target.value)}
                className="bg-transparent font-medium text-[#F8FAFC] focus:outline-none cursor-pointer"
              >
                {tierOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-[#111827] text-[#F8FAFC]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Payment Status Filter */}
            <div className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1 text-xs">
              <CreditCard className="h-3.5 w-3.5 text-[#22C55E]" />
              <label className="text-[11px] font-medium text-[#94A3B8]">Status:</label>
              <select
                value={filters.paymentStatus}
                onChange={(e) => setPaymentStatusFilter(e.target.value as PaymentStatus | 'All')}
                className="bg-transparent font-medium text-[#F8FAFC] focus:outline-none cursor-pointer"
              >
                {paymentStatuses.map((st) => (
                  <option key={st} value={st} className="bg-[#111827] text-[#F8FAFC]">
                    {st === 'All' ? 'All Statuses' : st}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear / Reset Filters button */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 px-2.5 py-1 text-xs font-semibold text-[#EF4444] hover:bg-[#EF4444]/20 transition-colors"
                title="Reset all filters"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}

            {/* Toggle Debug View */}
            <button
              onClick={() => setShowDebugPanel(!showDebugPanel)}
              className="flex items-center gap-1 rounded-lg border border-[#334155] bg-[#0F172A] px-2 py-1 text-[11px] font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              title="Toggle filter debugger"
            >
              <Bug className="h-3 w-3 text-[#EAB308]" />
              <span>Debug</span>
              {showDebugPanel ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>
          </div>
        </div>

        {/* Active Filter Tags */}
        {hasActiveFilters && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#1E293B]">
            <span className="text-[11px] font-medium text-[#94A3B8]">Active criteria:</span>
            {filters.region !== 'All' && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#3B82F6]/15 px-2 py-0.5 text-xs text-[#3B82F6] border border-[#3B82F6]/30">
                Region: {filters.region}
                <X
                  className="h-3 w-3 cursor-pointer hover:text-[#F8FAFC]"
                  onClick={() => setRegionFilter('All')}
                />
              </span>
            )}
            {filters.category !== 'All' && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#06B6D4]/15 px-2 py-0.5 text-xs text-[#06B6D4] border border-[#06B6D4]/30">
                Category: {filters.category}
                <X
                  className="h-3 w-3 cursor-pointer hover:text-[#F8FAFC]"
                  onClick={() => setCategoryFilter('All')}
                />
              </span>
            )}
            {filters.customerType !== 'All' && filters.customerType && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#8B5CF6]/15 px-2 py-0.5 text-xs text-[#8B5CF6] border border-[#8B5CF6]/30">
                Tier: {filters.customerType}
                <X
                  className="h-3 w-3 cursor-pointer hover:text-[#F8FAFC]"
                  onClick={() => setCustomerTypeFilter('All')}
                />
              </span>
            )}
            {filters.paymentStatus !== 'All' && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#22C55E]/15 px-2 py-0.5 text-xs text-[#22C55E] border border-[#22C55E]/30">
                Status: {filters.paymentStatus}
                <X
                  className="h-3 w-3 cursor-pointer hover:text-[#F8FAFC]"
                  onClick={() => setPaymentStatusFilter('All')}
                />
              </span>
            )}
            {filters.dateRange !== '30d' && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#3B82F6]/15 px-2 py-0.5 text-xs text-[#3B82F6] border border-[#3B82F6]/30">
                Timeframe: {filters.dateRange.toUpperCase()}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Development Debug Section (Requirement 11) */}
      {showDebugPanel && (
        <div className="rounded-lg border border-[#EAB308]/30 bg-[#0F172A]/90 p-3 text-xs text-[#F8FAFC] shadow-sm backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-1.5 mb-2">
            <div className="flex items-center gap-1.5 font-bold text-[#EAB308]">
              <Bug className="h-3.5 w-3.5" />
              <span>Pipeline Diagnostic / Active Filters</span>
            </div>
            <span className="text-[10px] text-[#94A3B8] font-mono">
              Centralized Filter Engine Active
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-[11px]">
            <div className="bg-[#111827] p-1.5 rounded border border-[#1E293B]">
              <span className="text-[#94A3B8] block text-[10px]">Status:</span>
              <span className="font-semibold text-[#22C55E]">{filters.paymentStatus}</span>
            </div>
            <div className="bg-[#111827] p-1.5 rounded border border-[#1E293B]">
              <span className="text-[#94A3B8] block text-[10px]">Tier / Cohort:</span>
              <span className="font-semibold text-[#8B5CF6]">{filters.customerType || 'All'}</span>
            </div>
            <div className="bg-[#111827] p-1.5 rounded border border-[#1E293B]">
              <span className="text-[#94A3B8] block text-[10px]">Region:</span>
              <span className="font-semibold text-[#3B82F6]">{filters.region}</span>
            </div>
            <div className="bg-[#111827] p-1.5 rounded border border-[#1E293B]">
              <span className="text-[#94A3B8] block text-[10px]">Category:</span>
              <span className="font-semibold text-[#06B6D4]">{filters.category}</span>
            </div>
            <div className="bg-[#111827] p-1.5 rounded border border-[#1E293B]">
              <span className="text-[#94A3B8] block text-[10px]">Original Records:</span>
              <span className="font-mono font-bold text-[#F8FAFC]">{originalRecordsCount}</span>
            </div>
            <div className="bg-[#111827] p-1.5 rounded border border-[#1E293B]">
              <span className="text-[#94A3B8] block text-[10px]">Filtered Records:</span>
              <span className="font-mono font-bold text-[#22C55E]">{filteredRecordsCount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
