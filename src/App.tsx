import React from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { SearchModal } from './components/layout/SearchModal';
import { PortfolioCaseStudyModal } from './components/common/PortfolioCaseStudyModal';
import { OverviewView } from './views/OverviewView';
import { SalesAnalyticsView } from './views/SalesAnalyticsView';
import { ProductsView } from './views/ProductsView';
import { CustomersView } from './views/CustomersView';
import { RegionsView } from './views/RegionsView';
import { ReportsView } from './views/ReportsView';
import { SettingsView } from './views/SettingsView';
import { Sparkles, ShieldAlert, Briefcase } from 'lucide-react';

const DashboardContent: React.FC = () => {
  const { activeTab, setIsCaseStudyOpen } = useDashboard();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView />;
      case 'analytics':
        return <SalesAnalyticsView />;
      case 'products':
        return <ProductsView />;
      case 'customers':
        return <CustomersView />;
      case 'regions':
        return <RegionsView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0B1120] text-[#F8FAFC] font-sans antialiased selection:bg-[#3B82F6] selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-x-hidden min-w-0">
        <Header />

        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-7xl w-full mx-auto space-y-6">
          {/* Main Title & Subtitle Banner with Clear Demo Data Presentation Tag */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#1E293B]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
                  Sales & Business Intelligence Dashboard
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#3B82F6]/15 px-2.5 py-0.5 text-xs font-semibold text-[#3B82F6] border border-[#3B82F6]/30">
                  <Sparkles className="h-3 w-3" />
                  SM DIGITAL STUDIO
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8] max-w-3xl leading-relaxed">
                Monitor revenue, sales performance, customers, products, and business growth from one intelligent dashboard.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B] px-3 py-1.5 text-xs font-semibold border border-[#F59E0B]/30 shadow-2xs">
                <ShieldAlert className="h-3.5 w-3.5 text-[#F59E0B]" />
                DEMO DATA — For Presentation Purposes
              </span>
              <button
                onClick={() => setIsCaseStudyOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#1E293B] transition-colors shadow-2xs"
              >
                <Briefcase className="h-3.5 w-3.5 text-[#3B82F6]" />
                Case Study
              </button>
            </div>
          </div>

          {/* Active Tab View */}
          {renderActiveView()}
        </main>

        {/* Global Footer */}
        <footer className="mt-auto border-t border-[#1E293B] bg-[#0F172A] py-5 px-6 text-center text-xs text-[#94A3B8]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
            <div className="text-left">
              <span className="font-bold text-[#F8FAFC] block text-sm">
                Sales & Business Intelligence Dashboard
              </span>
              <span className="text-xs text-[#94A3B8]">
                A Studio Concept by SM DIGITAL STUDIO • Design • Develop • Analyze
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-[#94A3B8]">
              <button
                onClick={() => setIsCaseStudyOpen(true)}
                className="text-[#3B82F6] hover:underline font-semibold"
              >
                View Case Study Specs
              </button>
              <span>•</span>
              <span>All rights reserved</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Command/Search Palette */}
      <SearchModal />

      {/* Portfolio Case Study Modal */}
      <PortfolioCaseStudyModal />
    </div>
  );
};

export default function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
