import React, { useState, useRef, useEffect } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { DateRangeOption } from '../../types/dashboard';
import { Calendar, ChevronDown, Check } from 'lucide-react';

const dateOptions: { label: string; value: DateRangeOption }[] = [
  { label: 'Today', value: 'today' },
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'This Quarter', value: 'quarter' },
  { label: 'This Year', value: 'year' },
  { label: 'Custom Range', value: 'custom' },
];

export const DateRangePicker: React.FC = () => {
  const { filters, setDateRange, setCustomDateRange } = useDashboard();
  const [isOpen, setIsOpen] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [startDate, setStartDate] = useState(filters.customStartDate || '2026-08-01');
  const [endDate, setEndDate] = useState(filters.customEndDate || '2026-08-22');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentOption = dateOptions.find((opt) => opt.value === filters.dateRange) || dateOptions[2];

  const handleSelect = (option: DateRangeOption) => {
    if (option === 'custom') {
      setShowCustomModal(true);
      setIsOpen(false);
    } else {
      setDateRange(option);
      setIsOpen(false);
    }
  };

  const applyCustomRange = () => {
    if (startDate && endDate) {
      setCustomDateRange(startDate, endDate);
      setShowCustomModal(false);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border border-[#1E293B] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] shadow-xs transition-colors hover:bg-[#1E293B] hover:border-[#334155] focus:outline-none"
      >
        <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
        <span>
          {filters.dateRange === 'custom' && filters.customStartDate && filters.customEndDate
            ? `${filters.customStartDate} to ${filters.customEndDate}`
            : currentOption.label}
        </span>
        <ChevronDown className={`h-3.5 w-3.5 text-[#94A3B8] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-48 z-50 rounded-lg border border-[#1E293B] bg-[#111827] py-1.5 shadow-2xl">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] border-b border-[#1E293B]">
            Select Timeframe
          </div>
          {dateOptions.map((opt) => {
            const isSelected = filters.dateRange === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className={`flex w-full items-center justify-between px-3.5 py-2 text-xs transition-colors ${
                  isSelected
                    ? 'bg-[#3B82F6]/15 font-semibold text-[#3B82F6]'
                    : 'text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC]'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="h-3.5 w-3.5 text-[#3B82F6]" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Custom Range Dialog */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-xl border border-[#1E293B] bg-[#111827] p-5 shadow-2xl text-[#F8FAFC]">
            <h4 className="text-sm font-bold text-[#F8FAFC]">Custom Date Range</h4>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Select custom start and end dates to filter metrics.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-xs text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-xs text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="rounded-lg border border-[#1E293B] px-3 py-1.5 text-xs font-medium text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyCustomRange}
                className="rounded-lg bg-[#3B82F6] px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#2563EB]"
              >
                Apply Range
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
