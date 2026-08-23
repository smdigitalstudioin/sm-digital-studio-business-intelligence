import React, { useState, useRef, useEffect } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  CheckCheck,
  Briefcase,
  ChevronDown,
  User,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    toggleSidebar,
    theme,
    toggleTheme,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setIsSearchModalOpen,
    setIsCaseStudyOpen,
    filters,
  } = useDashboard();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[#1E293B] bg-[#0F172A]/90 backdrop-blur-md px-4 sm:px-6">
      {/* Left side: Sidebar Toggle & Search Bar */}
      <div className="flex items-center gap-3 sm:gap-4 flex-1 max-w-md">
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] lg:hidden"
          aria-label="Toggle navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Input with Shortcut Badge */}
        <div
          onClick={() => setIsSearchModalOpen(true)}
          className="flex flex-1 items-center justify-between rounded-lg border border-[#1E293B] bg-[#111827] px-3 py-1.5 text-xs text-[#94A3B8] hover:border-[#3B82F6]/50 hover:bg-[#1E293B]/50 transition-all cursor-pointer shadow-xs"
        >
          <div className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-[#94A3B8]" />
            <span className="hidden sm:inline">Search metrics, orders, products...</span>
            <span className="sm:hidden">Search...</span>
          </div>
          <kbd className="hidden sm:inline-flex items-center rounded bg-[#1E293B] px-1.5 py-0.5 text-[10px] font-mono font-semibold text-[#94A3B8] border border-[#334155]/60">
            Ctrl + K
          </kbd>
        </div>
      </div>

      {/* Right side: Actions, Theme, Notifications & User Avatar */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Portfolio Case Study Button */}
        <button
          onClick={() => setIsCaseStudyOpen(true)}
          className="hidden md:flex items-center gap-1.5 rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1.5 text-xs font-semibold text-[#3B82F6] hover:bg-[#3B82F6]/20 transition-colors shadow-2xs"
          title="View Portfolio Case Study"
        >
          <Briefcase className="h-3.5 w-3.5" />
          <span>Case Study</span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="group relative flex items-center justify-center rounded-lg border border-[#1E293B] bg-[#111827] p-2 text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] transition-all focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-[#F59E0B] transition-transform duration-300 group-hover:rotate-45" />
          ) : (
            <Moon className="h-4 w-4 text-[#3B82F6] transition-transform duration-300 group-hover:-rotate-12" />
          )}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg border border-[#1E293B] bg-[#111827] p-2 text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#EF4444] text-[9px] font-bold text-white shadow-xs animate-pulse">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-[#1E293B] bg-[#111827] shadow-2xl z-50 overflow-hidden text-[#F8FAFC]">
              <div className="flex items-center justify-between border-b border-[#1E293B] px-4 py-3 bg-[#0F172A]">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8FAFC]">
                    Notifications
                  </h4>
                  {unreadNotificationCount > 0 && (
                    <span className="rounded-full bg-[#3B82F6]/20 px-2 py-0.5 text-[10px] font-semibold text-[#3B82F6]">
                      {unreadNotificationCount} new
                    </span>
                  )}
                </div>
                {unreadNotificationCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="flex items-center gap-1 text-[11px] font-medium text-[#3B82F6] hover:underline"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-[#1E293B]">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationAsRead(notif.id)}
                    className={`p-3.5 transition-colors cursor-pointer hover:bg-[#1E293B]/70 ${
                      !notif.read ? 'bg-[#3B82F6]/5' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-xs font-semibold text-[#F8FAFC]">
                        {notif.title}
                      </h5>
                      <span className="text-[10px] text-[#94A3B8] whitespace-nowrap">
                        {notif.time}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                      {notif.message}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#1E293B] p-2.5 text-center bg-[#0F172A]">
                <span className="text-[11px] font-medium text-[#94A3B8]">
                  SM DIGITAL STUDIO Intelligence Alerts
                </span>
              </div>
            </div>
          )}
        </div>

        {/* User / Avatar Dropdown Area */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 rounded-lg border border-[#1E293B] bg-[#111827] p-1.5 sm:px-2.5 sm:py-1.5 hover:bg-[#1E293B] transition-colors"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6] text-xs font-bold text-white shadow-xs">
              SM
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-[#F8FAFC] leading-tight">
                Sangamithran S
              </span>
              <span className="text-[10px] font-medium text-[#06B6D4]">
                Admin
              </span>
            </div>
            <ChevronDown className="hidden sm:block h-3.5 w-3.5 text-[#94A3B8]" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#1E293B] bg-[#111827] shadow-2xl z-50 py-1.5 text-[#F8FAFC]">
              <div className="px-3.5 py-2.5 border-b border-[#1E293B]">
                <p className="text-xs font-semibold text-[#F8FAFC]">
                  SM DIGITAL STUDIO
                </p>
                <p className="text-[11px] text-[#94A3B8] truncate">
                  smfreelance27308@gmail.com
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-[#22C55E]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#22C55E] border border-[#22C55E]/20">
                  <ShieldCheck className="h-3 w-3" />
                  Verified Admin Role
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setIsCaseStudyOpen(true);
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-3.5 py-1.5 text-xs text-[#3B82F6] hover:bg-[#1E293B] font-semibold flex items-center justify-between"
                >
                  <span>Portfolio Case Study</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
                <div className="px-3.5 py-1 text-[11px] text-[#94A3B8]">
                  Active Region: <strong className="text-[#F8FAFC]">{filters.region}</strong>
                </div>
              </div>

              <div className="border-t border-[#1E293B] pt-1">
                <div className="px-3.5 py-1.5 text-[10px] font-medium text-[#94A3B8]">
                  Enterprise Suite v2.5
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
