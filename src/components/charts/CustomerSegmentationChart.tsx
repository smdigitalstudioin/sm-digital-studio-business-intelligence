import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Sector } from 'recharts';
import { formatIndianCurrency } from '../../utils/formatters';
import { Users, RotateCcw } from 'lucide-react';

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 2}
        outerRadius={outerRadius + 5}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        style={{ filter: 'drop-shadow(0px 0px 6px rgba(59, 130, 246, 0.4))' }}
      />
    </g>
  );
};

export const CustomerSegmentationChart: React.FC = () => {
  const { customers, setCustomerTypeFilter, filters } = useDashboard();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalCustomers = useMemo(() => {
    return customers.reduce((acc, c) => acc + (c.count || 0), 0);
  }, [customers]);

  const chartData = useMemo(() => {
    if (totalCustomers === 0) {
      return [{ type: 'No Data', count: 1, color: '#334155', percentage: 0, avgSpend: 0, totalRevenue: 0, description: '' }];
    }
    return customers.filter((c) => c.count > 0);
  }, [customers, totalCustomers]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      if (data.type === 'No Data') return null;

      return (
        <div className="rounded-xl border border-[#1E293B] bg-[#0F172A]/95 p-3 shadow-2xl backdrop-blur-md text-xs text-[#F8FAFC]">
          <div className="flex items-center gap-1.5 font-bold text-[#F8FAFC] mb-2 border-b border-[#1E293B] pb-1">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            {data.type}
          </div>
          <div className="space-y-1 text-[#94A3B8]">
            <div className="flex justify-between gap-4">
              <span>Clients:</span>
              <span className="font-bold text-[#F8FAFC] font-mono">
                {data.count} ({data.percentage}%)
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#3B82F6]">Avg Spend:</span>
              <span className="font-bold text-[#3B82F6] font-mono">
                {formatIndianCurrency(data.avgSpend)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#06B6D4]">Total Revenue:</span>
              <span className="font-bold text-[#06B6D4] font-mono">
                {formatIndianCurrency(data.totalRevenue)}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const handleSegmentClick = (targetType: string) => {
    if (!targetType || targetType === 'No Data') return;
    if (filters.customerType === targetType || filters.tier === targetType) {
      setCustomerTypeFilter('All');
    } else {
      setCustomerTypeFilter(targetType);
    }
  };

  return (
    <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-base font-bold text-[#F8FAFC]">
            Customer Segmentation
          </h3>
          <p className="text-xs text-[#94A3B8]">
            Tier breakdown & loyalty share
          </p>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
          <Users className="h-4 w-4" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* Donut graphic */}
        <div className="sm:col-span-5 relative h-40 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<CustomTooltip />} />
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={44}
                outerRadius={65}
                paddingAngle={chartData.length > 1 ? 4 : 0}
                dataKey="count"
                cursor="pointer"
                activeIndex={activeIndex ?? undefined}
                activeShape={totalCustomers > 0 ? renderActiveShape : undefined}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={(d: any) => {
                  const targetType = d?.type || d?.payload?.type;
                  handleSegmentClick(targetType);
                }}
              >
                {chartData.map((entry) => {
                  const isFiltered = filters.customerType !== 'All' && filters.customerType !== '';
                  const isSelected = filters.customerType === entry.type || filters.tier === entry.type;
                  const opacity = !isFiltered || isSelected ? 1 : 0.35;

                  return (
                    <Cell
                      key={`seg-${entry.type}`}
                      fill={entry.color}
                      opacity={opacity}
                      stroke="#111827"
                      strokeWidth={2}
                      className="cursor-pointer"
                      onClick={() => handleSegmentClick(entry.type)}
                    />
                  );
                })}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-2">
            <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {activeIndex !== null && chartData[activeIndex] ? 'Selected' : 'Total'}
            </span>
            <span className="text-xs font-bold text-[#F8FAFC]">
              {activeIndex !== null && chartData[activeIndex]
                ? `${chartData[activeIndex].percentage}%`
                : totalCustomers.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Segment Cards List */}
        <div className="sm:col-span-7 space-y-1.5">
          {customers.map((seg, idx) => {
            const isSelected = filters.customerType === seg.type || filters.tier === seg.type;
            const isHovered = activeIndex === idx;

            return (
              <div
                key={seg.type}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() => handleSegmentClick(seg.type)}
                className={`flex items-center justify-between p-2 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 shadow-xs'
                    : isHovered
                    ? 'border-[#334155] bg-[#1E293B]'
                    : 'border-[#1E293B] bg-[#0F172A]/50 hover:bg-[#1E293B]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: seg.color }}
                  />
                  <div>
                    <span className={`text-xs block leading-tight ${isSelected ? 'text-[#3B82F6] font-bold' : 'font-semibold text-[#F8FAFC]'}`}>
                      {seg.type}
                    </span>
                    <span className="text-[10px] text-[#94A3B8]">
                      Avg {formatIndianCurrency(seg.avgSpend)}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-[#F8FAFC]">
                    {seg.count} <span className="text-[10px] font-medium text-[#94A3B8]">({seg.percentage}%)</span>
                  </div>
                  <span className="text-[10px] font-semibold text-[#06B6D4]">
                    {formatIndianCurrency(seg.totalRevenue, true)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {filters.customerType !== 'All' && filters.customerType !== '' && (
        <div className="mt-2 pt-2 border-t border-[#1E293B] flex items-center justify-between text-[10px] text-[#94A3B8]">
          <span>Filtered by: <strong className="text-[#3B82F6]">{filters.customerType}</strong></span>
          <button
            onClick={() => setCustomerTypeFilter('All')}
            className="flex items-center gap-1 text-[#3B82F6] hover:underline"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            Reset
          </button>
        </div>
      )}
    </div>
  );
};
