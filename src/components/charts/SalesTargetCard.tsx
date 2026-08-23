import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { formatIndianCurrency } from '../../utils/formatters';
import { Target, Calendar, CheckCircle, Clock } from 'lucide-react';

export const SalesTargetCard: React.FC = () => {
  const { salesTarget } = useDashboard();

  const isAheadOfSchedule = salesTarget.progressPercentage >= 75;

  return (
    <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
            <Target className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#F8FAFC]">
              Sales Target & Pacing
            </h3>
            <p className="text-[11px] text-[#94A3B8]">
              Monthly milestone tracking
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
            isAheadOfSchedule
              ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20'
              : 'bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20'
          }`}
        >
          {isAheadOfSchedule ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
          {isAheadOfSchedule ? 'On Track' : 'Pacing'}
        </span>
      </div>

      {/* Main Metric comparison */}
      <div className="mt-4 flex items-baseline justify-between">
        <div>
          <span className="text-xs text-[#94A3B8] font-medium">Current Achieved</span>
          <div className="text-2xl font-black text-[#F8FAFC]">
            {formatIndianCurrency(salesTarget.currentRevenue, true)}
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-[#94A3B8] font-medium">Target Goal</span>
          <div className="text-2xl font-black text-[#3B82F6]">
            {formatIndianCurrency(salesTarget.monthlyTarget, true)}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
          <span className="text-[#94A3B8]">Goal Completion</span>
          <span className="text-[#3B82F6] font-bold">
            {salesTarget.progressPercentage}%
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#0F172A] border border-[#1E293B] overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22C55E] transition-all duration-500"
            style={{ width: `${Math.min(100, salesTarget.progressPercentage)}%` }}
          />
        </div>
      </div>

      {/* 3 Columns Sub-stats */}
      <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-[#1E293B] text-xs">
        <div className="rounded-lg bg-[#0F172A] border border-[#1E293B] p-2 text-left">
          <span className="text-[9px] uppercase font-bold text-[#94A3B8] tracking-wider block">Remaining</span>
          <p className="mt-0.5 font-bold text-[#F8FAFC]">
            {formatIndianCurrency(salesTarget.targetRemaining, true)}
          </p>
        </div>

        <div className="rounded-lg bg-[#0F172A] border border-[#1E293B] p-2 text-left">
          <span className="text-[9px] uppercase font-bold text-[#94A3B8] tracking-wider block">Projected</span>
          <p className="mt-0.5 font-bold text-[#22C55E]">
            {formatIndianCurrency(salesTarget.projectedRevenue, true)}
          </p>
        </div>

        <div className="rounded-lg bg-[#0F172A] border border-[#1E293B] p-2 text-left">
          <span className="text-[9px] uppercase font-bold text-[#94A3B8] tracking-wider block">Prev Month</span>
          <p className="mt-0.5 font-bold text-[#94A3B8]">
            {formatIndianCurrency(salesTarget.previousPeriodRevenue, true)}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] text-[#94A3B8]">
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-[#94A3B8]" />
          {salesTarget.daysRemainingInMonth} days remaining in cycle
        </span>
        <span className="text-[#22C55E] font-semibold">+18.6% vs Prev</span>
      </div>
    </div>
  );
};
