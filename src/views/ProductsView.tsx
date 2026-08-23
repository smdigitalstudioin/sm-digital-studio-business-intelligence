import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { FilterBar } from '../components/layout/FilterBar';
import { ProductTable } from '../components/tables/ProductTable';
import { formatIndianCurrency } from '../utils/formatters';
import { Package, Layers, TrendingUp, Sparkles } from 'lucide-react';

export const ProductsView: React.FC = () => {
  const { products, categories } = useDashboard();

  const totalCatalogRevenue = products.reduce((acc, p) => acc + p.revenue, 0);
  const totalCatalogProfit = products.reduce((acc, p) => acc + p.profit, 0);
  const totalUnitsSold = products.reduce((acc, p) => acc + p.unitsSold, 0);
  const growingProductsCount = products.filter((p) => p.status === 'Growing').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
          Product Portfolio
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
          SKU catalog revenue, unit velocity, gross margins and performance status
        </p>
      </div>

      <FilterBar />

      {/* Catalog KPI strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Catalog Revenue</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
              <Package className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {formatIndianCurrency(totalCatalogRevenue, true)}
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Across 12 active SKU lines
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Units Shipped</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20">
              <Layers className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {totalUnitsSold.toLocaleString('en-IN')}
          </div>
          <p className="mt-1 text-xs text-[#22C55E] font-medium">
            High velocity fulfillment
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Growing Products</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {growingProductsCount} / {products.length}
          </div>
          <p className="mt-1 text-xs text-[#22C55E] font-medium">
            Positive growth momentum
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Net Catalog Profit</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {formatIndianCurrency(totalCatalogProfit, true)}
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            30.2% blended gross margin
          </p>
        </div>
      </div>

      {/* Category Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 shadow-xs hover:border-[#334155] transition-all"
          >
            <div className="flex items-center justify-between">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <span className="text-[11px] font-bold text-[#22C55E]">
                +{cat.growth}%
              </span>
            </div>
            <h4 className="mt-2 text-xs font-bold text-[#F8FAFC]">
              {cat.name}
            </h4>
            <p className="text-base font-bold text-[#F8FAFC] mt-1">
              {formatIndianCurrency(cat.revenue, true)}
            </p>
            <div className="mt-2 flex items-center justify-between text-[10px] text-[#94A3B8]">
              <span>{cat.orders} Orders</span>
              <span>{cat.percentage}% Share</span>
            </div>
          </div>
        ))}
      </div>

      {/* Complete Product Catalog Table */}
      <ProductTable limit={12} title="Comprehensive Product Catalog Performance" />
    </div>
  );
};
