import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { FilterBar } from '../components/layout/FilterBar';
import { RevenueChart } from '../components/charts/RevenueChart';
import { formatIndianCurrency, formatPercentage, exportToCSV } from '../utils/formatters';
import {
  TrendingUp,
  DollarSign,
  CreditCard,
  Percent,
  Download,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export const SalesAnalyticsView: React.FC = () => {
  const { revenueData } = useDashboard();

  const totalPeriodRevenue = revenueData.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalPeriodProfit = revenueData.reduce((acc, curr) => acc + curr.profit, 0);
  const totalPeriodOrders = revenueData.reduce((acc, curr) => acc + curr.orders, 0);
  const overallMargin = ((totalPeriodProfit / totalPeriodRevenue) * 100).toFixed(1);

  const handleExportMonthly = () => {
    exportToCSV(
      revenueData.map((item, index) => {
        const prevRevenue = index > 0 ? revenueData[index - 1].revenue : item.revenue;
        const momGrowth = index > 0 ? (((item.revenue - prevRevenue) / prevRevenue) * 100).toFixed(1) : '0.0';
        return {
          Month: item.month,
          'Revenue (INR)': item.revenue,
          'Profit (INR)': item.profit,
          'Profit Margin (%)': `${((item.profit / item.revenue) * 100).toFixed(1)}%`,
          'Orders Count': item.orders,
          'Average Order Value (INR)': item.aov,
          'MoM Growth (%)': `${momGrowth}%`,
        };
      }),
      'SM_Digital_Monthly_Sales_Analytics'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
            Sales Analytics
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
            Deep-dive financial breakdown, profit velocity and volume trajectory
          </p>
        </div>

        <button
          onClick={handleExportMonthly}
          className="flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#2563EB] transition-colors self-start sm:self-auto"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export Analytics</span>
        </button>
      </div>

      <FilterBar />

      {/* Analytics High-level KPI strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Cumulative Revenue</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {formatIndianCurrency(totalPeriodRevenue, true)}
          </div>
          <p className="mt-1 text-xs text-[#22C55E] flex items-center gap-1 font-semibold">
            <ArrowUpRight className="h-3 w-3" />
            +18.6% period run-rate
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Net Period Profit</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
              <DollarSign className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {formatIndianCurrency(totalPeriodProfit, true)}
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Net operating profit across channels
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Total Orders</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20">
              <CreditCard className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {totalPeriodOrders.toLocaleString('en-IN')}
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Avg volume ~3,150 / month
          </p>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8]">
            <span className="uppercase tracking-wider text-[10px]">Blended Margin Ratio</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20">
              <Percent className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
            {overallMargin}%
          </div>
          <p className="mt-1 text-xs text-[#22C55E] font-medium">
            Solid margin blend
          </p>
        </div>
      </div>

      {/* Main Revenue Chart */}
      <RevenueChart />

      {/* Order Volume Bar Chart */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">
              Monthly Order Volume & Average Basket Size
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Transaction counts tracked across 12-month trailing windows
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs text-[#3B82F6] font-medium">
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
              Order Volume
            </span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={revenueData}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.8} vertical={false} />
              <XAxis dataKey="shortMonth" tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <Tooltip
                formatter={(val: number) => [`${val.toLocaleString('en-IN')} orders`, 'Volume']}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#1E293B',
                  borderRadius: '0.75rem',
                  fontSize: '12px',
                  color: '#F8FAFC',
                }}
              />
              <Bar dataKey="orders" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 12-Month Audit Table */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] shadow-xs overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 border-b border-[#1E293B]">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">
              Historical Monthly Performance Matrix
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Complete audited monthly financial statement with MoM deltas
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0F172A]/70 text-[#94A3B8] uppercase tracking-wider font-semibold border-b border-[#1E293B]">
              <tr>
                <th className="py-3 px-4">Billing Month</th>
                <th className="py-3 px-4 text-right">Revenue</th>
                <th className="py-3 px-4 text-right">Profit</th>
                <th className="py-3 px-4 text-right">Margin</th>
                <th className="py-3 px-4 text-right">Orders</th>
                <th className="py-3 px-4 text-right">AOV</th>
                <th className="py-3 px-4 text-right">MoM Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B] text-[#F8FAFC]">
              {revenueData.map((item, index) => {
                const prevRevenue = index > 0 ? revenueData[index - 1].revenue : item.revenue;
                const momGrowth =
                  index > 0 ? ((item.revenue - prevRevenue) / prevRevenue) * 100 : 0;
                const margin = ((item.profit / item.revenue) * 100).toFixed(1);

                return (
                  <tr
                    key={item.month}
                    className="hover:bg-[#1E293B]/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-semibold text-[#F8FAFC] flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                      {item.month}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-[#F8FAFC]">
                      {formatIndianCurrency(item.revenue)}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-[#22C55E]">
                      {formatIndianCurrency(item.profit)}
                    </td>
                    <td className="py-3 px-4 text-right font-medium text-[#94A3B8]">
                      {margin}%
                    </td>
                    <td className="py-3 px-4 text-right font-medium">
                      {item.orders.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right font-medium text-[#F8FAFC]">
                      {formatIndianCurrency(item.aov)}
                    </td>
                    <td
                      className={`py-3 px-4 text-right font-bold ${
                        momGrowth >= 0
                          ? 'text-[#22C55E]'
                          : 'text-[#EF4444]'
                      }`}
                    >
                      {index === 0 ? 'Base' : formatPercentage(momGrowth)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
