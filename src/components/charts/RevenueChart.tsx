import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { formatIndianCurrency } from '../../utils/formatters';
import { Eye, EyeOff, Calendar } from 'lucide-react';

export const RevenueChart: React.FC = () => {
  const {
    revenueData,
    chartTimeframe,
    setChartTimeframe,
    activeMetric,
  } = useDashboard();

  const [showRevenue, setShowRevenue] = useState(true);
  const [showProfit, setShowProfit] = useState(true);

  // Derive timeframe data
  const chartData = useMemo(() => {
    if (chartTimeframe === 'quarterly') {
      const q1 = revenueData.slice(0, 3);
      const q2 = revenueData.slice(3, 6);
      const q3 = revenueData.slice(6, 9);
      const q4 = revenueData.slice(9, 12);

      const aggregateQ = (arr: typeof revenueData, name: string) => {
        const rev = arr.reduce((acc, c) => acc + c.revenue, 0);
        const prof = arr.reduce((acc, c) => acc + c.profit, 0);
        const ords = arr.reduce((acc, c) => acc + c.orders, 0);
        return {
          month: name,
          shortMonth: name,
          revenue: rev,
          profit: prof,
          orders: ords,
          aov: ords > 0 ? Math.round(rev / ords) : 0,
        };
      };

      return [
        aggregateQ(q1, 'Q1 (Jan-Mar)'),
        aggregateQ(q2, 'Q2 (Apr-Jun)'),
        aggregateQ(q3, 'Q3 (Jul-Sep)'),
        aggregateQ(q4, 'Q4 (Oct-Dec)'),
      ];
    }

    if (chartTimeframe === 'weekly') {
      return [
        { month: 'Week 1', shortMonth: 'W1', revenue: 490000, profit: 148000, orders: 760, aov: 6447 },
        { month: 'Week 2', shortMonth: 'W2', revenue: 580000, profit: 174000, orders: 890, aov: 6516 },
        { month: 'Week 3', shortMonth: 'W3', revenue: 640000, profit: 192000, orders: 990, aov: 6464 },
        { month: 'Week 4', shortMonth: 'W4', revenue: 770000, profit: 228000, orders: 1202, aov: 6405 },
      ];
    }

    // Default monthly
    return revenueData;
  }, [revenueData, chartTimeframe]);

  // Custom Chart Tooltip using dark enterprise styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const dataItem = payload[0]?.payload;
      const rev = dataItem?.revenue || 0;
      const prof = dataItem?.profit || 0;
      const margin = rev > 0 ? ((prof / rev) * 100).toFixed(1) : 0;

      return (
        <div className="rounded-xl border border-[#1E293B] bg-[#0F172A]/95 p-3.5 shadow-2xl backdrop-blur-md text-xs text-[#F8FAFC]">
          <p className="font-bold text-[#F8FAFC] mb-2 border-b border-[#1E293B] pb-1.5">
            {dataItem.month}
          </p>
          <div className="space-y-1.5">
            {showRevenue && (
              <div className="flex items-center justify-between gap-6">
                <span className="flex items-center gap-1.5 text-[#3B82F6] font-medium">
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                  Revenue:
                </span>
                <span className="font-bold text-[#F8FAFC] font-mono">
                  {formatIndianCurrency(rev)}
                </span>
              </div>
            )}
            {showProfit && (
              <div className="flex items-center justify-between gap-6">
                <span className="flex items-center gap-1.5 text-[#06B6D4] font-medium">
                  <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                  Profit:
                </span>
                <span className="font-bold text-[#F8FAFC] font-mono">
                  {formatIndianCurrency(prof)}
                </span>
              </div>
            )}
            <div className="pt-2 mt-1 border-t border-[#1E293B] flex items-center justify-between gap-6 text-[#94A3B8] text-[11px]">
              <span>Profit Margin:</span>
              <span className="font-bold text-[#22C55E]">
                {margin}%
              </span>
            </div>
            <div className="flex items-center justify-between gap-6 text-[#94A3B8] text-[11px]">
              <span>Orders:</span>
              <span className="font-medium text-[#F8FAFC]">
                {dataItem.orders?.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-xl border border-[#1E293B] bg-[#111827] p-5 shadow-sm">
      {/* Header with Title, Timeframe selector & Series Toggles */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-[#F8FAFC]">
                Revenue & Profit Overview
              </h2>
              {activeMetric && (
                <span className="inline-flex items-center gap-1 rounded bg-[#3B82F6]/10 px-2 py-0.5 text-[10px] font-semibold text-[#3B82F6] border border-[#3B82F6]/20 capitalize">
                  Spotlight: {activeMetric}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Trajectory and margin performance with dynamic aggregation
            </p>
          </div>

          {/* Controls Right: Timeframe Segment + Series Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Timeframe selector */}
            <div className="flex items-center rounded-lg border border-[#1E293B] bg-[#0F172A] p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setChartTimeframe('monthly')}
                className={`rounded-md px-2.5 py-1 text-xs transition-all ${
                  chartTimeframe === 'monthly'
                    ? 'bg-[#3B82F6] text-white shadow-xs font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                12M
              </button>
              <button
                type="button"
                onClick={() => setChartTimeframe('quarterly')}
                className={`rounded-md px-2.5 py-1 text-xs transition-all ${
                  chartTimeframe === 'quarterly'
                    ? 'bg-[#3B82F6] text-white shadow-xs font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                4Q
              </button>
              <button
                type="button"
                onClick={() => setChartTimeframe('weekly')}
                className={`rounded-md px-2.5 py-1 text-xs transition-all ${
                  chartTimeframe === 'weekly'
                    ? 'bg-[#3B82F6] text-white shadow-xs font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Weekly
              </button>
            </div>

            {/* Series Toggles */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowRevenue(!showRevenue)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors border ${
                  showRevenue
                    ? 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/30'
                    : 'bg-[#1E293B] text-[#94A3B8] border-[#334155] opacity-50'
                }`}
                title="Toggle Revenue Series"
              >
                {showRevenue ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                Revenue
              </button>

              <button
                type="button"
                onClick={() => setShowProfit(!showProfit)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors border ${
                  showProfit
                    ? 'bg-[#06B6D4]/10 text-[#06B6D4] border-[#06B6D4]/30'
                    : 'bg-[#1E293B] text-[#94A3B8] border-[#334155] opacity-50'
                }`}
                title="Toggle Profit Series"
              >
                {showProfit ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                Profit
              </button>
            </div>
          </div>
        </div>

        {/* Chart Canvas */}
        <div className="h-64 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <defs>
                {/* Electric Blue for Revenue */}
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                </linearGradient>
                {/* Cyan for Profit */}
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1E293B"
                opacity={0.8}
                vertical={false}
              />

              <XAxis
                dataKey="shortMonth"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94A3B8', fontSize: 11 }}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                tickFormatter={(value) => {
                  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
                  if (value >= 100000) return `₹${(value / 100000).toFixed(0)}L`;
                  return `₹${value}`;
                }}
              />

              <Tooltip content={<CustomTooltip />} />

              {showRevenue && (
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#3B82F6"
                  strokeWidth={activeMetric === 'revenue' ? 3.5 : 2.5}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              )}

              {showProfit && (
                <Area
                  type="monotone"
                  dataKey="profit"
                  name="Profit"
                  stroke="#06B6D4"
                  strokeWidth={activeMetric === 'profit' ? 3.5 : 2.5}
                  fillOpacity={1}
                  fill="url(#colorProfit)"
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer Info Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-[#94A3B8] border-t border-[#1E293B] pt-3">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            Revenue Growth: <strong className="text-[#22C55E]">+18.6% MoM</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
            Margin: <strong className="text-[#06B6D4]">29.9% Net</strong>
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-[#94A3B8]">
          <Calendar className="h-3 w-3" />
          <span className="capitalize">{chartTimeframe} view active</span>
        </div>
      </div>
    </div>
  );
};
