import React from 'react';
import { useDashboard, ActiveTab } from '../../context/DashboardContext';
import {
  LayoutDashboard,
  TrendingUp,
  Package,
  Users,
  MapPin,
  FileText,
  Settings,
  X,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  BarChart3,
} from 'lucide-react';

interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'analytics', label: 'Sales Analytics', icon: TrendingUp },
  { id: 'products', label: 'Products', icon: Package, badge: '12' },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'regions', label: 'Regions', icon: MapPin },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    isSidebarOpen,
    setIsSidebarOpen,
    isDesktopCollapsed,
    toggleDesktopCollapse,
  } = useDashboard();

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col border-r border-[#1E293B] bg-[#0F172A] text-[#F8FAFC] transition-all duration-300 ease-in-out lg:static ${
          isDesktopCollapsed ? 'lg:w-20' : 'lg:w-64'
        } ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6] text-white font-black text-sm shadow-md shadow-blue-500/20">
              SM
            </div>
            {!isDesktopCollapsed && (
              <div className="flex flex-col truncate">
                <span className="text-xs font-bold tracking-tight text-[#F8FAFC] uppercase truncate">
                  SM DIGITAL STUDIO
                </span>
                <span className="text-[10px] font-medium text-[#06B6D4] tracking-wider truncate">
                  Sales & Business Intelligence
                </span>
              </div>
            )}
          </div>

          {/* Mobile close button */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="rounded-lg p-1 text-[#94A3B8] hover:bg-[#1E293B] hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Desktop collapse toggle */}
          <button
            onClick={toggleDesktopCollapse}
            className="hidden lg:flex rounded-md p-1 text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] transition-colors"
            title={isDesktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isDesktopCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 scrollbar-thin scrollbar-thumb-[#1E293B]">
          {!isDesktopCollapsed && (
            <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]/70">
              Navigation
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                title={isDesktopCollapsed ? item.label : undefined}
                className={`group flex w-full items-center rounded-lg px-3 py-2.5 text-xs font-medium transition-all ${
                  isDesktopCollapsed ? 'justify-center' : 'justify-between'
                } ${
                  isActive
                    ? 'bg-[#3B82F6]/15 text-[#3B82F6] border-l-2 border-[#3B82F6] font-semibold pl-2.5'
                    : 'text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive ? 'text-[#3B82F6]' : 'text-[#94A3B8] group-hover:text-[#F8FAFC]'
                    }`}
                  />
                  {!isDesktopCollapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!isDesktopCollapsed && item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                        : 'bg-[#1E293B] text-[#94A3B8]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Demo Card */}
        <div className="p-3 border-t border-[#1E293B]">
          {isDesktopCollapsed ? (
            <div
              className="flex items-center justify-center p-2 rounded-lg bg-[#111827] border border-[#1E293B] text-[#F59E0B]"
              title="Demo Data — For Presentation Purposes Only"
            >
              <ShieldAlert className="h-4 w-4" />
            </div>
          ) : (
            <div className="rounded-lg border border-[#1E293B] bg-[#111827] p-3 text-left">
              <div className="flex items-center gap-1.5 text-[#F59E0B]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Demo Data</span>
              </div>
              <p className="mt-1 text-[10px] text-[#94A3B8] leading-tight">
                For Presentation Purposes Only
              </p>
              <div className="mt-2.5 flex items-center justify-between border-t border-[#1E293B] pt-2 text-[10px] text-[#94A3B8]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                  Live Sync
                </span>
                <span className="font-mono text-[#06B6D4]">v2.5 Pro</span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
