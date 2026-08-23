import React from 'react';
import { KPIData } from '../../types/dashboard';
import { useDashboard } from '../../context/DashboardContext';
import {
  TrendingUp,
  ShoppingBag,
  DollarSign,
  CreditCard,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Check,
} from 'lucide-react';

interface KPICardProps {
  kpi: KPIData;
}

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  ShoppingBag,
  DollarSign,
  CreditCard,
  Users,
};

const metricMapping: Record<string, 'revenue' | 'profit' | 'orders' | 'aov' | 'customers'> = {
  'kpi-revenue': 'revenue',
  'kpi-orders': 'orders',
  'kpi-profit': 'profit',
  'kpi-aov': 'aov',
  'kpi-customers': 'customers',
};

export const KPICard: React.FC<KPICardProps> = ({ kpi }) => {
  const { activeMetric, setActiveMetric } = useDashboard();
  const IconComponent = iconMap[kpi.icon] || TrendingUp;
  const isPositive = kpi.change >= 0;

  const cardMetric = metricMapping[kpi.id] || 'revenue';
  const isActive = activeMetric === cardMetric;

  // Generate SVG Sparkline points
  const sparklinePoints = React.useMemo(() => {
    if (!kpi.sparkline || kpi.sparkline.length < 2) return '';
    const min = Math.min(...kpi.sparkline);
    const max = Math.max(...kpi.sparkline);
    const range = max - min || 1;
    const width = 100;
    const height = 32;

    return kpi.sparkline
      .map((val, idx) => {
        const x = (idx / (kpi.sparkline.length - 1)) * width;
        const y = height - ((val - min) / range) * (height - 8) - 4;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [kpi.sparkline]);

  return (
    <div
      onClick={() => setActiveMetric(cardMetric)}
      className={`group relative overflow-hidden rounded-xl border p-4 sm:p-5 shadow-sm transition-all duration-200 cursor-pointer ${
        isActive
          ? 'border-[#3B82F6] bg-[#111827] ring-2 ring-[#3B82F6]/40 shadow-md'
          : 'border-[#1E293B] bg-[#111827] hover:border-[#334155] hover:bg-[#111827]/90'
      }`}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      title={`Click to spotlight ${kpi.title} metrics`}
    >
      <div className="flex items-center justify-between">
        <span className={`text-[11px] font-semibold tracking-wider uppercase truncate ${isActive ? 'text-[#3B82F6] font-bold' : 'text-[#94A3B8]'}`}>
          {kpi.title}
        </span>
        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105 ${
          isActive
            ? 'bg-[#3B82F6] text-white shadow-xs'
            : 'bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20'
        }`}>
          <IconComponent className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <h3 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
          {kpi.value}
        </h3>
        {kpi.sparkline && kpi.sparkline.length > 0 && (
          <div className="h-7 w-20 sm:w-24 shrink-0">
            <svg viewBox="0 0 100 32" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id={`kpi-grad-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isPositive ? '#22C55E' : '#EF4444'} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={isPositive ? '#22C55E' : '#EF4444'} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <polygon
                fill={`url(#kpi-grad-${kpi.id})`}
                points={`0,32 ${sparklinePoints} 100,32`}
              />
              <polyline
                fill="none"
                stroke={isPositive ? '#22C55E' : '#EF4444'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={sparklinePoints}
              />
            </svg>
          </div>
        )}
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2 pt-2.5 border-t border-[#1E293B] text-xs">
        <div className="flex items-center gap-1.5 truncate">
          <span
            className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-semibold text-[11px] ${
              isPositive
                ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20'
                : 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20'
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3 text-[#22C55E]" />
            ) : (
              <ArrowDownRight className="h-3 w-3 text-[#EF4444]" />
            )}
            {isPositive ? `+${kpi.change}%` : `${kpi.change}%`}
          </span>
          <span className="text-[#94A3B8] text-[11px] truncate">
            vs previous period
          </span>
        </div>
        {isActive && (
          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#3B82F6] bg-[#3B82F6]/10 px-1.5 py-0.5 rounded">
            <Check className="h-2.5 w-2.5" />
            Active
          </span>
        )}
      </div>
    </div>
  );
};

