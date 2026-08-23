import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { formatIndianCurrency } from '../../utils/formatters';
import { MapPin } from 'lucide-react';

export const RegionalBarChart: React.FC = () => {
  const { regions, setRegionFilter, filters } = useDashboard();

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-xl border border-[#1E293B] bg-[#0F172A]/95 p-3 shadow-2xl backdrop-blur-md text-xs text-[#F8FAFC]">
          <div className="flex items-center gap-1.5 font-bold text-[#F8FAFC] mb-2 border-b border-[#1E293B] pb-1">
            <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
            {data.region}
          </div>
          <div className="space-y-1 text-[#94A3B8]">
            <div className="flex justify-between gap-4">
              <span className="text-[#3B82F6]">Revenue:</span>
              <span className="font-bold text-[#F8FAFC] font-mono">
                {formatIndianCurrency(data.revenue)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#06B6D4]">Profit:</span>
              <span className="font-bold text-[#06B6D4] font-mono">
                {formatIndianCurrency(data.profit)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Orders:</span>
              <span className="text-[#F8FAFC]">
                {data.orders} orders ({data.customers} clients)
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Top Hub:</span>
              <span className="font-semibold text-[#F8FAFC]">
                {data.topCity}
              </span>
            </div>
            <div className="flex justify-between gap-4 pt-1 border-t border-[#1E293B] text-[11px]">
              <span>Growth Rate:</span>
              <span className="font-bold text-[#22C55E]">
                +{data.growthRate}%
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
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">
              Sales by Region
            </h3>
            <p className="text-xs text-[#94A3B8]">
              State revenue ranking
            </p>
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
            <MapPin className="h-4 w-4" />
          </div>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={regions}
              margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1E293B"
                opacity={0.8}
                horizontal={false}
              />
              <XAxis
                type="number"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94A3B8', fontSize: 10 }}
                tickFormatter={(val) => `₹${(val / 100000).toFixed(1)}L`}
              />
              <YAxis
                type="category"
                dataKey="region"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 500 }}
                width={85}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="revenue"
                radius={[0, 4, 4, 0]}
                cursor="pointer"
                onClick={(data: any) => {
                  const reg = data?.region || data?.payload?.region;
                  if (reg) setRegionFilter(reg);
                }}
              >
                {regions.map((entry) => (
                  <Cell
                    key={`cell-bar-${entry.region}`}
                    fill={filters.region === entry.region ? '#2563EB' : '#3B82F6'}
                    opacity={filters.region === 'All' || filters.region === entry.region ? 1 : 0.35}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-[#94A3B8] pt-2 border-t border-[#1E293B]">
        <span>Click bar to filter</span>
        <span className="font-semibold text-[#3B82F6]">
          Top: Tamil Nadu (₹7.8L)
        </span>
      </div>
    </div>
  );
};
