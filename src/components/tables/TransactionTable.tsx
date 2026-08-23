import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Transaction, PaymentStatus } from '../../types/dashboard';
import { Badge } from '../common/Badge';
import { formatIndianCurrency, exportToCSV } from '../../utils/formatters';
import {
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from 'lucide-react';

interface TransactionTableProps {
  limit?: number;
  showPagination?: boolean;
  title?: string;
}

type SortField = 'orderId' | 'customerName' | 'productName' | 'amount' | 'date' | 'status';
type SortOrder = 'asc' | 'desc';

export const TransactionTable: React.FC<TransactionTableProps> = ({
  limit,
  showPagination = true,
  title = 'Recent Transactions',
}) => {
  const { transactions } = useDashboard();
  const [search, setSearch] = useState('');
  const [activeStatusTab, setActiveStatusTab] = useState<PaymentStatus | 'All'>('All');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = limit || 6;

  // Filter
  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (activeStatusTab !== 'All' && t.status !== activeStatusTab) return false;
      if (search.trim()) {
        const query = search.toLowerCase();
        const match =
          t.orderId.toLowerCase().includes(query) ||
          t.customerName.toLowerCase().includes(query) ||
          t.productName.toLowerCase().includes(query) ||
          t.region.toLowerCase().includes(query);
        if (!match) return false;
      }
      return true;
    });
  }, [transactions, search, activeStatusTab]);

  // Sort
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      if (typeof aVal === 'string') {
        return sortOrder === 'asc'
          ? (aVal as string).localeCompare(bVal as string)
          : (bVal as string).localeCompare(aVal as string);
      }
      return sortOrder === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
  }, [filtered, sortField, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(sorted.length / pageSize) || 1;
  const paginated = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, currentPage, pageSize]);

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
      sorted.map((t) => ({
        'Order ID': t.orderId,
        'Customer': t.customerName,
        'Email': t.customerEmail,
        'Product': t.productName,
        'Category': t.category,
        'Region': t.region,
        'Amount (INR)': t.amount,
        'Date': t.date,
        'Payment Method': t.paymentMethod,
        'Status': t.status,
      })),
      'SM_Digital_Transactions_Report'
    );
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-xl border border-[#1E293B] bg-[#111827] shadow-sm overflow-hidden">
      {/* Header controls */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 border-b border-[#1E293B]">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-[#F8FAFC]">{title}</h3>
              <span className="rounded-md bg-[#0F172A] border border-[#1E293B] px-2 py-0.5 text-[10px] font-semibold text-[#94A3B8]">
                {filtered.length} orders
              </span>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Real-time audit log of customer sales & settlements
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Status Tab buttons */}
            <div className="flex items-center rounded-lg border border-[#1E293B] bg-[#0F172A] p-0.5 text-xs font-medium">
              {(['All', 'Paid', 'Pending', 'Failed'] as (PaymentStatus | 'All')[]).map((st) => (
                <button
                  key={st}
                  onClick={() => {
                    setActiveStatusTab(st);
                    setCurrentPage(1);
                  }}
                  className={`rounded-md px-2 py-0.5 text-[11px] transition-colors ${
                    activeStatusTab === st
                      ? 'bg-[#111827] text-[#3B82F6] font-semibold shadow-xs'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-[#1E293B] bg-[#0F172A] pl-8 pr-3 py-1.5 text-xs text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            {/* Export CSV button */}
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

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0F172A]/70 text-[#94A3B8] uppercase tracking-wider font-semibold border-b border-[#1E293B]">
              <tr>
                <th
                  onClick={() => handleSort('orderId')}
                  className="py-3 px-3.5 cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Order ID</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('customerName')}
                  className="py-3 px-3 cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Customer</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('productName')}
                  className="py-3 px-3 cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Product</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('amount')}
                  className="py-3 px-3 text-right cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Amount</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('date')}
                  className="py-3 px-3 cursor-pointer hover:text-[#F8FAFC] select-none"
                >
                  <div className="flex items-center gap-1">
                    <span>Date</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B] text-[#F8FAFC]">
              {paginated.length > 0 ? (
                paginated.map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-[#1E293B]/40 transition-colors"
                  >
                    <td className="py-2.5 px-3.5 font-mono font-medium text-[#3B82F6]">
                      {tx.orderId}
                    </td>

                    <td className="py-2.5 px-3">
                      <span className="font-semibold text-[#F8FAFC] block">
                        {tx.customerName}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">{tx.customerEmail}</span>
                    </td>

                    <td className="py-2.5 px-3">
                      <span className="font-medium text-[#F8FAFC] block truncate max-w-[130px]">
                        {tx.productName}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">
                        {tx.region}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 text-right font-bold text-[#F8FAFC]">
                      {formatIndianCurrency(tx.amount)}
                    </td>

                    <td className="py-2.5 px-3 text-[#94A3B8]">
                      <div>{tx.date}</div>
                      <div className="text-[10px] text-[#94A3B8]">{tx.paymentMethod}</div>
                    </td>

                    <td className="py-2.5 px-3 text-center">
                      <Badge status={tx.status} size="sm" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#94A3B8] text-xs">
                    No transaction records matched your search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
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
