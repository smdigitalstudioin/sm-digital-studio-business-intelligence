import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import {
  Settings,
  Building,
  Target,
  Palette,
  CheckCircle,
  Save,
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { theme, toggleTheme, targetGoal, setTargetGoal } = useDashboard();
  const [agencyName, setAgencyName] = useState('SM DIGITAL STUDIO');
  const [currencySymbol, setCurrencySymbol] = useState('₹ (INR - Indian Rupee)');
  const [monthlyTargetInput, setMonthlyTargetInput] = useState(targetGoal.toString());
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(monthlyTargetInput);
    if (!isNaN(num) && num > 0) {
      setTargetGoal(num);
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
          Platform & Dashboard Settings
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
          Configure parameters, revenue targets, branding and system preferences
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Brand & Organization Information */}
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#1E293B] pb-3">
            <Building className="h-4 w-4 text-[#3B82F6]" />
            <h3 className="text-sm font-bold text-[#F8FAFC]">
              Agency Profile & Brand Identity
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                Agency Brand Title
              </label>
              <input
                type="text"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                className="w-full rounded-lg border border-[#1E293B] bg-[#0F172A] px-3.5 py-2 text-xs text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                Registered Contact Email
              </label>
              <input
                type="email"
                disabled
                value="smfreelance27308@gmail.com"
                className="w-full rounded-lg border border-[#1E293B] bg-[#0F172A]/50 px-3.5 py-2 text-xs text-[#94A3B8] cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Currency & Financial Target Settings */}
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#1E293B] pb-3">
            <Target className="h-4 w-4 text-[#3B82F6]" />
            <h3 className="text-sm font-bold text-[#F8FAFC]">
              Financial Targets & Units
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                Primary Currency
              </label>
              <select
                value={currencySymbol}
                onChange={(e) => setCurrencySymbol(e.target.value)}
                className="w-full rounded-lg border border-[#1E293B] bg-[#0F172A] px-3.5 py-2 text-xs text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
              >
                <option value="₹ (INR - Indian Rupee)">₹ (INR - Indian Rupee Lakhs / Crores)</option>
                <option value="$ (USD - US Dollar)">$ (USD - US Dollar)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
                Monthly Target Revenue Goal (INR)
              </label>
              <input
                type="number"
                value={monthlyTargetInput}
                onChange={(e) => setMonthlyTargetInput(e.target.value)}
                className="w-full rounded-lg border border-[#1E293B] bg-[#0F172A] px-3.5 py-2 text-xs text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
              />
              <span className="text-[10px] text-[#94A3B8] mt-1 block">Default target benchmark: ₹30,00,000 (₹30L)</span>
            </div>
          </div>
        </div>

        {/* Visual & Theme Preferences */}
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#1E293B] pb-3">
            <Palette className="h-4 w-4 text-[#3B82F6]" />
            <h3 className="text-sm font-bold text-[#F8FAFC]">
              Appearance & Interface Theme
            </h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-[#F8FAFC] block">
                Color Mode
              </span>
              <span className="text-[11px] text-[#94A3B8]">
                Currently running in <strong className="capitalize text-[#F8FAFC]">{theme}</strong> mode
              </span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border border-[#1E293B] bg-[#0F172A] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:bg-[#1E293B] transition-colors"
            >
              Switch to {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>

        {/* Save & Status */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            {savedSuccess && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#22C55E]">
                <CheckCircle className="h-4 w-4" />
                Settings saved successfully!
              </span>
            )}
          </div>

          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#2563EB] transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};
