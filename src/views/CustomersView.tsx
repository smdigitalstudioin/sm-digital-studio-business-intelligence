import React, { useState, useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { FilterBar } from '../components/layout/FilterBar';
import { CustomerSegmentationChart } from '../components/charts/CustomerSegmentationChart';
import { formatIndianCurrency, exportToCSV } from '../utils/formatters';
import { Users, UserPlus, UserCheck, Crown, Briefcase, Download, Search, Mail } from 'lucide-react';

export const CustomersView: React.FC = () => {
  const { customers, transactions } = useDashboard();
  const [search, setSearch] = useState('');

  // Extract unique customers from transactions with aggregated lifetime spend
  const uniqueCustomers = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        email: string;
        region: string;
        category: string;
        ordersCount: number;
        totalSpend: number;
        lastOrderDate: string;
        segment: string;
      }
    >();

    transactions.forEach((tx) => {
      const existing = map.get(tx.customerEmail);
      if (existing) {
        existing.ordersCount += 1;
        existing.totalSpend += tx.amount;
        if (new Date(tx.date) > new Date(existing.lastOrderDate)) {
          existing.lastOrderDate = tx.date;
        }
      } else {
        let seg = 'New Customers';
        if (tx.amount > 20000) seg = 'Business Customers';
        else if (tx.amount > 15000) seg = 'Premium Customers';
        else if (tx.amount > 7000) seg = 'Returning Customers';

        map.set(tx.customerEmail, {
          name: tx.customerName,
          email: tx.customerEmail,
          region: tx.region,
          category: tx.category,
          ordersCount: 1,
          totalSpend: tx.amount,
          lastOrderDate: tx.date,
          segment: seg,
        });
      }
    });

    return Array.from(map.values()).filter((c) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.segment.toLowerCase().includes(q)
      );
    });
  }, [transactions, search]);

  const handleExportCustomers = () => {
    exportToCSV(
      uniqueCustomers.map((c) => ({
        'Customer Name': c.name,
        'Email Address': c.email,
        'Region': c.region,
        'Segment Tier': c.segment,
        'Orders Count': c.ordersCount,
        'Lifetime Spend (INR)': c.totalSpend,
        'Last Active Date': c.lastOrderDate,
      })),
      'SM_Digital_Customer_Cohort_Directory'
    );
  };

  const getSegmentIcon = (type: string) => {
    switch (type) {
      case 'New Customers':
        return <UserPlus className="h-4 w-4" />;
      case 'Returning Customers':
        return <UserCheck className="h-4 w-4" />;
      case 'Premium Customers':
        return <Crown className="h-4 w-4" />;
      case 'Business Customers':
        return <Briefcase className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
          Customer Analytics & Cohorts
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
          Account tiers, customer lifetime spend and loyalty distributions
        </p>
      </div>

      <FilterBar />

      {/* 4 Customer Segment Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {customers.map((seg) => (
          <div
            key={seg.type}
            className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs hover:border-[#334155] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#94A3B8]">
                {seg.type}
              </span>
              <div
                className="flex h-7 w-7 items-center justify-center rounded-lg text-white shadow-xs"
                style={{ backgroundColor: seg.color }}
              >
                {getSegmentIcon(seg.type)}
              </div>
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-[#F8FAFC]">
                {seg.count.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-semibold text-[#3B82F6]">
                {seg.percentage}%
              </span>
            </div>

            <div className="mt-4 pt-3 border-t border-[#1E293B] space-y-1 text-xs">
              <div className="flex justify-between text-[#94A3B8]">
                <span>Avg Revenue / Account:</span>
                <span className="font-semibold text-[#F8FAFC]">
                  {formatIndianCurrency(seg.avgSpend)}
                </span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Cohort Contribution:</span>
                <span className="font-semibold text-[#22C55E]">
                  {formatIndianCurrency(seg.totalRevenue, true)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Chart */}
      <CustomerSegmentationChart />

      {/* Customer Directory Table */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] shadow-xs overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 border-b border-[#1E293B]">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">
              Customer Accounts & Profiles
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Aggregated client spending, regional affinity & loyalty cohort
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search customers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-lg border border-[#1E293B] bg-[#0F172A] pl-8 pr-3 py-1.5 text-xs text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <button
              onClick={handleExportCustomers}
              className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:bg-[#1E293B] transition-colors shadow-xs"
            >
              <Download className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span>Export Customers</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0F172A]/70 text-[#94A3B8] uppercase tracking-wider font-semibold border-b border-[#1E293B]">
              <tr>
                <th className="py-3 px-4">Client Name & Email</th>
                <th className="py-3 px-4">Region</th>
                <th className="py-3 px-4">Cohort Tier</th>
                <th className="py-3 px-4 text-right">Orders</th>
                <th className="py-3 px-4 text-right">Lifetime Spend</th>
                <th className="py-3 px-4 text-right">Last Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B] text-[#F8FAFC]">
              {uniqueCustomers.map((c) => (
                <tr key={c.email} className="hover:bg-[#1E293B]/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#F8FAFC]">{c.name}</div>
                    <div className="text-[10px] text-[#94A3B8] flex items-center gap-1 mt-0.5">
                      <Mail className="h-3 w-3" />
                      {c.email}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="rounded bg-[#0F172A] border border-[#1E293B] px-2 py-0.5 text-[11px] font-medium text-[#94A3B8]">
                      {c.region}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="rounded-full bg-[#3B82F6]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#3B82F6] border border-[#3B82F6]/30">
                      {c.segment}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-[#94A3B8]">{c.ordersCount}</td>
                  <td className="py-3 px-4 text-right font-bold text-[#F8FAFC]">
                    {formatIndianCurrency(c.totalSpend)}
                  </td>
                  <td className="py-3 px-4 text-right text-[#94A3B8] text-[11px]">
                    {c.lastOrderDate.split(' ')[0]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
