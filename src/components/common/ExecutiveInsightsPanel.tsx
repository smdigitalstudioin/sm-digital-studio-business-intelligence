import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import {
  TrendingUp,
  MapPin,
  PieChart,
  Users,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';

export const ExecutiveInsightsPanel: React.FC = () => {
  const { executiveInsights, setActiveTab } = useDashboard();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp className="h-4 w-4 text-[#22C55E]" />;
      case 'MapPin':
        return <MapPin className="h-4 w-4 text-[#3B82F6]" />;
      case 'PieChart':
        return <PieChart className="h-4 w-4 text-[#06B6D4]" />;
      case 'Users':
        return <Users className="h-4 w-4 text-[#8B5CF6]" />;
      default:
        return <Lightbulb className="h-4 w-4 text-[#F59E0B]" />;
    }
  };

  const getBadgeColor = (category: string) => {
    switch (category) {
      case 'revenue':
        return 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20';
      case 'region':
        return 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20';
      case 'category':
        return 'bg-[#06B6D4]/10 text-[#06B6D4] border-[#06B6D4]/20';
      case 'customer':
        return 'bg-[#8B5CF6]/10 text-[#8B5CF6] border-[#8B5CF6]/20';
      default:
        return 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20';
    }
  };

  return (
    <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-xs relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-[#1E293B]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
            <Lightbulb className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#F8FAFC]">
                Executive Business Insights
              </h3>
              <span className="inline-flex items-center rounded bg-[#3B82F6]/15 px-2 py-0.5 text-[10px] font-semibold text-[#3B82F6]">
                Live Synthesis
              </span>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Automated conclusions derived directly from filtered metrics
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('analytics')}
          className="flex items-center gap-1 text-xs font-medium text-[#3B82F6] hover:text-[#60A5FA] transition-colors"
        >
          <span>Full Analytics</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Insights Cards Grid */}
      <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {executiveInsights.slice(0, 4).map((insight) => (
          <div
            key={insight.id}
            className="flex flex-col justify-between rounded-lg border border-[#1E293B] bg-[#0F172A] p-3 hover:border-[#334155] transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-[#111827] border border-[#1E293B]">
                    {getIcon(insight.iconName)}
                  </div>
                  <span
                    className={`rounded border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${getBadgeColor(
                      insight.category
                    )}`}
                  >
                    {insight.badge}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[#F8FAFC] font-mono bg-[#111827] px-1.5 py-0.5 rounded border border-[#1E293B]">
                  {insight.metric}
                </span>
              </div>

              <h4 className="text-xs font-semibold text-[#F8FAFC] leading-snug">
                {insight.headline}
              </h4>

              <p className="mt-1 text-[11px] text-[#94A3B8] leading-relaxed line-clamp-2">
                {insight.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
