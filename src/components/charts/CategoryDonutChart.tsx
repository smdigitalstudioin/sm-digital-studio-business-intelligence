import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Sector,
} from 'recharts';
import { formatIndianCurrency } from '../../utils/formatters';
import { PieChart as PieIcon, Layers, RotateCcw } from 'lucide-react';
import { CategoryName } from '../../types/dashboard';

// Active expanded shape on hover
const renderActiveShape = (props: any) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
  } = props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 2}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        style={{ filter: 'drop-shadow(0px 0px 8px rgba(59, 130, 246, 0.4))' }}
      />
    </g>
  );
};

export const CategoryDonutChart: React.FC = () => {
  const { categories, setCategoryFilter, filters } = useDashboard();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Total revenue of active categories
  const totalRevenue = useMemo(() => {
    return categories.reduce((sum, c) => sum + (c.revenue || 0), 0);
  }, [categories]);

  // Determine top category dynamically
  const topCategory = useMemo(() => {
    const sorted = [...categories].sort((a, b) => b.revenue - a.revenue);
    return sorted[0] || null;
  }, [categories]);

  // Find currently active or hovered category for dynamic center text
  const centerDisplay = useMemo(() => {
    if (activeIndex !== null && categories[activeIndex]) {
      const activeCat = categories[activeIndex];
      return {
        title: 'Selected',
        name: activeCat.name,
        percentage: `${activeCat.percentage}%`,
        color: activeCat.color,
        revenue: activeCat.revenue,
      };
    }

    if (filters.category !== 'All') {
      const selected = categories.find((c) => c.name === filters.category);
      if (selected) {
        return {
          title: 'Active Filter',
          name: selected.name,
          percentage: `${selected.percentage}%`,
          color: selected.color,
          revenue: selected.revenue,
        };
      }
    }

    if (topCategory && topCategory.revenue > 0) {
      return {
        title: 'Top Share',
        name: topCategory.name,
        percentage: `${topCategory.percentage}%`,
        color: topCategory.color,
        revenue: topCategory.revenue,
      };
    }

    return {
      title: 'Categories',
      name: 'All Segments',
      percentage: '100%',
      color: '#3B82F6',
      revenue: totalRevenue,
    };
  }, [activeIndex, categories, filters.category, topCategory, totalRevenue]);

  // Chart data formatting: ensures non-empty dataset for Recharts
  const chartData = useMemo(() => {
    // If total revenue is 0, give dummy non-zero slice so circle displays
    if (totalRevenue === 0) {
      return [{ name: 'No Data', revenue: 1, percentage: 0, color: '#334155', orders: 0, growth: 0 }];
    }
    return categories.filter((c) => c.revenue > 0);
  }, [categories, totalRevenue]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      if (data.name === 'No Data') return null;

      return (
        <div className="rounded-xl border border-[#1E293B] bg-[#0F172A]/95 p-3 shadow-2xl backdrop-blur-md text-xs text-[#F8FAFC]">
          <div className="flex items-center gap-1.5 font-bold text-[#F8FAFC] mb-2 border-b border-[#1E293B] pb-1">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            {data.name}
          </div>
          <div className="space-y-1 text-[#94A3B8]">
            <div className="flex justify-between gap-4">
              <span className="text-[#94A3B8]">Revenue:</span>
              <span className="font-bold text-[#F8FAFC] font-mono">
                {formatIndianCurrency(data.revenue)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#94A3B8]">Contribution:</span>
              <span className="font-bold text-[#3B82F6]">
                {data.percentage}%
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#94A3B8]">Orders:</span>
              <span className="text-[#F8FAFC]">{data.orders?.toLocaleString('en-IN') || 0}</span>
            </div>
            {data.growth !== undefined && (
              <div className="flex justify-between gap-4 pt-1 border-t border-[#1E293B] text-[11px]">
                <span className="text-[#94A3B8]">YoY Growth:</span>
                <span className="font-bold text-[#22C55E]">
                  +{data.growth}%
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const handleCategoryClick = (catName: string) => {
    if (!catName || catName === 'No Data') return;
    if (filters.category === catName) {
      setCategoryFilter('All');
    } else {
      setCategoryFilter(catName as CategoryName);
    }
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-xl border border-[#1E293B] bg-[#111827] p-5 shadow-sm">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-[#F8FAFC]">
                Sales by Category
              </h3>
              {filters.category !== 'All' && (
                <span className="inline-flex items-center gap-1 rounded bg-[#3B82F6]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#3B82F6] border border-[#3B82F6]/30">
                  {filters.category}
                </span>
              )}
            </div>
            <p className="text-xs text-[#94A3B8]">
              Product line revenue & market share
            </p>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
            <PieIcon className="h-4 w-4" />
          </div>
        </div>

        {/* Donut Canvas with Interactive Center */}
        <div className="relative h-44 w-full flex items-center justify-center my-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<CustomTooltip />} />
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={46}
                outerRadius={68}
                paddingAngle={chartData.length > 1 ? 3 : 0}
                dataKey="revenue"
                cursor="pointer"
                activeIndex={activeIndex ?? undefined}
                activeShape={totalRevenue > 0 ? renderActiveShape : undefined}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={(entry: any) => {
                  const catName = entry?.name || entry?.payload?.name;
                  handleCategoryClick(catName);
                }}
              >
                {chartData.map((entry) => {
                  const isFiltered = filters.category !== 'All';
                  const isSelected = filters.category === entry.name;
                  const opacity = !isFiltered || isSelected ? 1 : 0.35;

                  return (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={entry.color}
                      opacity={opacity}
                      stroke="#111827"
                      strokeWidth={2}
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => handleCategoryClick(entry.name)}
                    />
                  );
                })}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Dynamic Interactive Center Callout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
            <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {centerDisplay.title}
            </span>
            <span className="text-sm font-extrabold text-[#F8FAFC] leading-tight">
              {centerDisplay.percentage}
            </span>
            <span
              className="text-[10px] font-semibold truncate max-w-[90px]"
              style={{ color: centerDisplay.color }}
            >
              {centerDisplay.name}
            </span>
          </div>
        </div>

        {/* Legend / Category Interactive Rows */}
        <div className="space-y-1.5 mt-2">
          {categories.map((cat, idx) => {
            const isSelected = filters.category === cat.name;
            const isHovered = activeIndex === idx;

            return (
              <div
                key={cat.name}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() => handleCategoryClick(cat.name)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-all duration-150 border ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 shadow-xs'
                    : isHovered
                    ? 'border-[#334155] bg-[#1E293B]'
                    : 'border-transparent hover:bg-[#1E293B]/70'
                }`}
                title={`Click to toggle filter for ${cat.name}`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span
                    className={`font-medium truncate ${
                      isSelected ? 'text-[#3B82F6] font-bold' : 'text-[#F8FAFC]'
                    }`}
                  >
                    {cat.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-bold text-[#F8FAFC]">
                    {cat.percentage}%
                  </span>
                  <span className="text-[11px] text-[#94A3B8] font-mono">
                    {formatIndianCurrency(cat.revenue, true)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Info Strip */}
      <div className="mt-3 pt-2.5 border-t border-[#1E293B] text-[11px] text-[#94A3B8] flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Layers className="h-3 w-3 text-[#3B82F6]" />
          <span>Click slice or row to filter</span>
        </span>
        {filters.category !== 'All' ? (
          <button
            onClick={() => setCategoryFilter('All')}
            className="flex items-center gap-1 text-[#3B82F6] hover:underline font-medium text-[10px]"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            Reset
          </button>
        ) : (
          <span className="text-[#3B82F6] font-medium">5 Categories</span>
        )}
      </div>
    </div>
  );
};
