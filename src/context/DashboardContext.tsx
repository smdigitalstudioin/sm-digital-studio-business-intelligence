import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import {
  DateRangeOption,
  FilterState,
  KPIData,
  MonthlyRevenueData,
  CategoryData,
  RegionData,
  ProductItem,
  CustomerSegment,
  Transaction,
  SalesTarget,
  NotificationItem,
  RegionName,
  CategoryName,
  CustomerSegmentType,
  PaymentStatus,
} from '../types/dashboard';
import {
  initialKPIData,
  monthlyRevenueData as rawMonthlyData,
  categoryData as rawCategoryData,
  regionalData as rawRegionalData,
  initialProducts,
  customerSegments as rawCustomerSegments,
  salesTargetData as rawSalesTarget,
  initialTransactions,
  initialNotifications,
} from '../data/mockData';
import {
  filterTransactionsPipeline,
  computeKPIsFromTransactions,
  computeMonthlyRevenueFromTransactions,
  computeCategoriesFromTransactions,
  computeRegionsFromTransactions,
  computeCustomerSegmentsFromTransactions,
  computeProductsFromTransactions,
  calculateSalesTargetPacing,
  generateExecutiveInsights,
  ExecutiveInsight,
} from '../services/analytics';

export type ActiveTab = 'overview' | 'analytics' | 'products' | 'customers' | 'regions' | 'reports' | 'settings';

interface DashboardContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  isDesktopCollapsed: boolean;
  toggleDesktopCollapse: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  
  // Active Metric Spotlight (KPI click)
  activeMetric: 'revenue' | 'profit' | 'orders' | 'aov' | 'customers';
  setActiveMetric: (metric: 'revenue' | 'profit' | 'orders' | 'aov' | 'customers') => void;

  // Chart Timeframe (Monthly, Quarterly, Weekly)
  chartTimeframe: 'monthly' | 'quarterly' | 'weekly';
  setChartTimeframe: (timeframe: 'monthly' | 'quarterly' | 'weekly') => void;

  // Target Goal Setting
  targetGoal: number;
  setTargetGoal: (goal: number) => void;

  // Filters
  filters: FilterState;
  setDateRange: (range: DateRangeOption) => void;
  setCustomDateRange: (start: string, end: string) => void;
  setRegionFilter: (region: RegionName | 'All') => void;
  setCategoryFilter: (category: CategoryName | 'All') => void;
  setCustomerTypeFilter: (custType: CustomerSegmentType | string | 'All') => void;
  setTierFilter: (tier: string | 'All') => void;
  setPaymentStatusFilter: (status: PaymentStatus | 'All') => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
  hasActiveFilters: boolean;

  // Filter drawer toggle on overview
  isFilterDrawerOpen: boolean;
  setIsFilterDrawerOpen: (open: boolean) => void;
  toggleFilterDrawer: () => void;

  // Record metrics for debugging & telemetry
  originalRecordsCount: number;
  filteredRecordsCount: number;

  // Computed & Filtered Data (ONE Centralized Pipeline)
  kpis: KPIData[];
  revenueData: MonthlyRevenueData[];
  categories: CategoryData[];
  regions: RegionData[];
  products: ProductItem[];
  customers: CustomerSegment[];
  transactions: Transaction[];
  salesTarget: SalesTarget;
  executiveInsights: ExecutiveInsight[];
  
  // Interactive notifications
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Global search & command palette
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;

  // Portfolio case study modal
  isCaseStudyOpen: boolean;
  setIsCaseStudyOpen: (open: boolean) => void;
}

const initialFilters: FilterState = {
  dateRange: '30d',
  region: 'All',
  category: 'All',
  customerType: 'All',
  tier: 'All',
  paymentStatus: 'All',
  searchQuery: '',
};

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('sm_studio_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    }
    return 'dark';
  });
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [activeMetric, setActiveMetric] = useState<'revenue' | 'profit' | 'orders' | 'aov' | 'customers'>('revenue');
  const [chartTimeframe, setChartTimeframe] = useState<'monthly' | 'quarterly' | 'weekly'>('monthly');
  const [targetGoal, setTargetGoal] = useState<number>(3000000);

  // Sync theme with HTML root class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    try {
      localStorage.setItem('sm_studio_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const toggleDesktopCollapse = () => {
    setIsDesktopCollapsed((prev) => !prev);
  };

  const toggleFilterDrawer = () => {
    setIsFilterDrawerOpen((prev) => !prev);
  };

  const setDateRange = (range: DateRangeOption) => {
    setFilters((prev) => ({ ...prev, dateRange: range }));
  };

  const setCustomDateRange = (start: string, end: string) => {
    setFilters((prev) => ({
      ...prev,
      dateRange: 'custom',
      customStartDate: start,
      customEndDate: end,
    }));
  };

  const setRegionFilter = (region: RegionName | 'All') => {
    setFilters((prev) => ({ ...prev, region }));
  };

  const setCategoryFilter = (category: CategoryName | 'All') => {
    setFilters((prev) => ({ ...prev, category }));
  };

  const setCustomerTypeFilter = (custType: CustomerSegmentType | string | 'All') => {
    setFilters((prev) => ({ ...prev, customerType: custType, tier: custType }));
  };

  const setTierFilter = (tier: string | 'All') => {
    setFilters((prev) => ({ ...prev, tier, customerType: tier }));
  };

  const setPaymentStatusFilter = (paymentStatus: PaymentStatus | 'All') => {
    setFilters((prev) => ({ ...prev, paymentStatus }));
  };

  const setSearchQuery = (searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const hasActiveFilters = useMemo(() => {
    return (
      filters.dateRange !== '30d' ||
      filters.region !== 'All' ||
      filters.category !== 'All' ||
      (filters.customerType !== 'All' && filters.customerType !== '') ||
      (filters.tier !== 'All' && filters.tier !== undefined && filters.tier !== '') ||
      filters.paymentStatus !== 'All' ||
      filters.searchQuery.trim() !== ''
    );
  }, [filters]);

  const isDefaultView = useMemo(() => {
    return (
      filters.dateRange === '30d' &&
      filters.region === 'All' &&
      filters.category === 'All' &&
      (filters.customerType === 'All' || !filters.customerType) &&
      (filters.tier === 'All' || !filters.tier) &&
      filters.paymentStatus === 'All' &&
      filters.searchQuery.trim() === ''
    );
  }, [filters]);

  // =========================================================================
  // CENTRALIZED FILTERING PIPELINE:
  // Raw Data -> Centralized Filter Pipeline -> Filtered Transactions -> KPIs + Charts + Tables
  // =========================================================================

  // 1. Filtered Transactions
  const filteredTransactions = useMemo(() => {
    return filterTransactionsPipeline(initialTransactions, filters);
  }, [filters]);

  const originalRecordsCount = initialTransactions.length;
  const filteredRecordsCount = filteredTransactions.length;

  // 2. Computed KPIs from filtered dataset
  const computedKPIs = useMemo(() => {
    return computeKPIsFromTransactions(filteredTransactions, isDefaultView);
  }, [filteredTransactions, isDefaultView]);

  // 3. Computed Monthly Revenue Data from filtered dataset
  const computedRevenueData = useMemo(() => {
    return computeMonthlyRevenueFromTransactions(filteredTransactions, isDefaultView);
  }, [filteredTransactions, isDefaultView]);

  // 4. Computed Category Breakdown from filtered dataset
  const computedCategories = useMemo(() => {
    return computeCategoriesFromTransactions(filteredTransactions);
  }, [filteredTransactions]);

  // 5. Computed Regional Breakdown from filtered dataset
  const computedRegions = useMemo(() => {
    return computeRegionsFromTransactions(filteredTransactions);
  }, [filteredTransactions]);

  // 6. Computed Customer Cohorts from filtered dataset
  const computedCustomers = useMemo(() => {
    return computeCustomerSegmentsFromTransactions(filteredTransactions);
  }, [filteredTransactions]);

  // 7. Computed Products Catalog from filtered dataset
  const computedProducts = useMemo(() => {
    return computeProductsFromTransactions(initialProducts, filteredTransactions, filters);
  }, [filteredTransactions, filters]);

  // 8. Computed Sales Target from filtered dataset
  const computedSalesTarget = useMemo(() => {
    const totalRev = filteredTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    const effectiveRev = isDefaultView ? 2480000 : totalRev;
    return calculateSalesTargetPacing(effectiveRev, targetGoal, rawSalesTarget.daysRemainingInMonth);
  }, [filteredTransactions, targetGoal, isDefaultView]);

  // 9. Computed Dynamic Executive Insights from all filtered datasets
  const executiveInsights = useMemo(() => {
    return generateExecutiveInsights({
      revenueData: computedRevenueData,
      regions: computedRegions,
      categories: computedCategories,
      customers: computedCustomers,
      products: computedProducts,
    });
  }, [computedRevenueData, computedRegions, computedCategories, computedCustomers, computedProducts]);

  // Notifications helpers
  const unreadNotificationCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <DashboardContext.Provider
      value={{
        activeTab,
        setActiveTab,
        isSidebarOpen,
        setIsSidebarOpen,
        toggleSidebar,
        isDesktopCollapsed,
        toggleDesktopCollapse,
        theme,
        toggleTheme,
        activeMetric,
        setActiveMetric,
        chartTimeframe,
        setChartTimeframe,
        targetGoal,
        setTargetGoal,
        filters,
        setDateRange,
        setCustomDateRange,
        setRegionFilter,
        setCategoryFilter,
        setCustomerTypeFilter,
        setTierFilter,
        setPaymentStatusFilter,
        setSearchQuery,
        resetFilters,
        hasActiveFilters,
        isFilterDrawerOpen,
        setIsFilterDrawerOpen,
        toggleFilterDrawer,
        originalRecordsCount,
        filteredRecordsCount,
        kpis: computedKPIs,
        revenueData: computedRevenueData,
        categories: computedCategories,
        regions: computedRegions,
        products: computedProducts,
        customers: computedCustomers,
        transactions: filteredTransactions,
        salesTarget: computedSalesTarget,
        executiveInsights,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isCaseStudyOpen,
        setIsCaseStudyOpen,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
