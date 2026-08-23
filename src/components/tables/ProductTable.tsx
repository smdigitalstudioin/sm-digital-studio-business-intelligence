import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { ProductItem } from '../../types/dashboard';
import { Badge } from '../common/Badge';
import { formatIndianCurrency, formatPercentage, exportToCSV } from '../../utils/formatters';
import {
  ArrowUpDown,
  Download,
  Search,
  Package,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface ProductTableProps {
  limit?: number;
  showPagination?: boolean;
  title?: string;
}

type SortField = 'name' | 'category' | 'unitsSold' | 'revenue' | 'profit' | 'growth';
type SortOrder = 'asc' | 'desc';

export const ProductTable: React.FC<ProductTableProps> = ({
  limit,
  showPagination = true,
  title = 'Top Products',
}) => {
  const { products } = useDashboard();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortField, setSortField] = useState<SortField>('revenue');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = limit || 6;

  // Filter & Search
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (search.trim()) {
        const query = search.toLowerCase();
        const match =
          p.name.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query);
        if (!match) return false;
      }
      return true;
    });
  }, [products, search, statusFilter]);

  // Sort
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      if (typeof aVal === 'string') {
        return sortOrder === 'asc'
          ? (aVal as string).localeCompare(bVal as string)
          : (bVal as string).localeCompare(aVal as string);
      }
      return sortOrder === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
  }, [filteredProducts, sortField, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / pageSize) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedProducts.slice(start, start + pageSize);
  }, [sortedProducts, currentPage, pageSize]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleExport = () => {
    exportToCSV(
      sortedProducts.map((p) => ({
        'Product Name': p.name,
        'SKU': p.sku,
        'Category': p.category,
        'Units Sold': p.unitsSold,
        'Revenue (INR)': p.revenue,
        'Profit (INR)': p.profit,
        'Profit Margin (%)': `${p.margin}%`,
        'Growth (%)': `${p.growth}%`,
        'Status': p.status,
      })),
      'SM_Digital_Top_Products'
    );
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-xl border border-[#1E293B] bg-[#111827] shadow-sm overflow-hidden">
      {/* Table Header Controls */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 border-b border-[#1E293B]">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-[#F8FAFC]">{title}</h3>
              <span className="rounded-md bg-[#0F172A] border border-[#1E293B] px-2 py-0.5 text-[10px] font-semibold text-[#94A3B8]">
                {filteredProducts.length} items
              </span>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Catalog unit volume, revenue and profit margins
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search bar */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-[#1E293B] bg-[#0F172A] pl-8 pr-3 py-1.5 text-xs text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC] focus:outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Growing">Growing</option>
              <option value="Stable">Stable</option>
              <option value="Declining">Declining</option>
            </select>

            {/* Export CSV Button */}
            <button
              onClick={handleExport}
              className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC] hover:bg-[#1E293B] transition-colors shadow-xs"
              title="Export CSV"
            >
              <Download className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        {/* Table Element */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0F172A]/70 text-[#94A3B8] uppercase tracking-wider font-semibold border-b border-[#1E293B]">
              <tr>
                <th
                  onClick={() => handleSort('name')}
                  className="py-3 px-3.5 cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Product</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('category')}
                  className="py-3 px-3 cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Category</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('unitsSold')}
                  className="py-3 px-3 text-right cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Units</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('revenue')}
                  className="py-3 px-3 text-right cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Revenue</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('profit')}
                  className="py-3 px-3 text-right cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Profit</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('growth')}
                  className="py-3 px-3 text-right cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Growth</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B] text-[#F8FAFC]">
              {paginatedProducts.length > 0 ? (
                paginatedProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-[#1E293B]/40 transition-colors"
                  >
                    <td className="py-2.5 px-3.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
                          <Package className="h-3.5 w-3.5" />
                        </div>
                        <div className="truncate max-w-[140px] sm:max-w-none">
                          <span className="font-semibold text-[#F8FAFC] block truncate">
                            {product.name}
                          </span>
                          <span className="text-[10px] text-[#94A3B8] font-mono">{product.sku}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-2.5 px-3">
                      <span className="rounded bg-[#0F172A] border border-[#1E293B] px-1.5 py-0.5 text-[10px] font-medium text-[#94A3B8]">
                        {product.category}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 text-right font-medium text-[#94A3B8]">
                      {product.unitsSold.toLocaleString('en-IN')}
                    </td>

                    <td className="py-2.5 px-3 text-right font-bold text-[#F8FAFC]">
                      {formatIndianCurrency(product.revenue)}
                    </td>

                    <td className="py-2.5 px-3 text-right font-semibold text-[#22C55E]">
                      {formatIndianCurrency(product.profit)}
                    </td>

                    <td
                      className={`py-2.5 px-3 text-right font-semibold ${
                        product.growth >= 0
                          ? 'text-[#22C55E]'
                          : 'text-[#EF4444]'
                      }`}
                    >
                      {formatPercentage(product.growth)}
                    </td>

                    <td className="py-2.5 px-3 text-center">
                      <Badge status={product.status} size="sm" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#94A3B8] text-xs">
                    No products matched your search or status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls */}
      {showPagination && (
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#1E293B] text-xs text-[#94A3B8] bg-[#0F172A]/40">
          <span>
            Page <strong className="text-[#F8FAFC]">{currentPage}</strong> of{' '}
            <strong className="text-[#F8FAFC]">{totalPages}</strong>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 rounded-md border border-[#1E293B] bg-[#0F172A] px-2 py-0.5 disabled:opacity-40 hover:bg-[#1E293B] text-[#F8FAFC]"
            >
              <ChevronLeft className="h-3 w-3" />
              Prev
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 rounded-md border border-[#1E293B] bg-[#0F172A] px-2 py-0.5 disabled:opacity-40 hover:bg-[#1E293B] text-[#F8FAFC]"
            >
              Next
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
