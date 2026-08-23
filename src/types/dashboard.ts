export type DateRangeOption = 'today' | '7d' | '30d' | 'quarter' | 'year' | 'custom';

export type ProductStatus = 'Growing' | 'Stable' | 'Declining';

export type PaymentStatus = 'Paid' | 'Pending' | 'Failed';

export type CategoryName = 'Electronics' | 'Software' | 'Accessories' | 'Services' | 'Other';

export type RegionName = 'Tamil Nadu' | 'Karnataka' | 'Kerala' | 'Telangana' | 'Andhra Pradesh' | 'Maharashtra';

export type CustomerSegmentType =
  | 'New Customers'
  | 'Returning Customers'
  | 'Premium Customers'
  | 'Business Customers';

export interface KPIData {
  id: string;
  title: string;
  value: string;
  rawValue: number;
  change: number; // e.g. +18.6
  isPositive: boolean;
  comparisonText: string;
  sparkline: number[];
  icon: string;
  prefix?: string;
  suffix?: string;
}

export interface MonthlyRevenueData {
  month: string;
  shortMonth: string;
  revenue: number; // in INR
  profit: number; // in INR
  orders: number;
  aov: number;
}

export interface CategoryData {
  name: CategoryName;
  revenue: number;
  percentage: number;
  orders: number;
  growth: number;
  color: string;
}

export interface RegionData {
  region: RegionName;
  revenue: number;
  profit: number;
  orders: number;
  customers: number;
  growthRate: number;
  topCity: string;
}

export interface ProductItem {
  id: string;
  name: string;
  sku: string;
  category: CategoryName;
  unitsSold: number;
  revenue: number;
  profit: number;
  margin: number;
  growth: number;
  status: ProductStatus;
  stock: number;
  rating: number;
  tier?: string;
}

export interface CustomerSegment {
  type: CustomerSegmentType;
  count: number;
  percentage: number;
  avgSpend: number;
  totalRevenue: number;
  description: string;
  color: string;
}

export interface Transaction {
  id: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  productName: string;
  category: CategoryName;
  region: RegionName;
  amount: number;
  profit?: number;
  date: string;
  status: PaymentStatus;
  paymentMethod: string;
  customerType?: CustomerSegmentType;
  tier?: string; // 'Basic' | 'Standard' | 'Premium' | 'Enterprise'
}

export interface FilterState {
  dateRange: DateRangeOption;
  customStartDate?: string;
  customEndDate?: string;
  region: RegionName | 'All';
  category: CategoryName | 'All';
  customerType: CustomerSegmentType | string | 'All';
  paymentStatus: PaymentStatus | 'All';
  tier?: string | 'All';
  searchQuery: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  read: boolean;
}

export interface SalesTarget {
  monthlyTarget: number; // ₹30,00,000 (30L)
  currentRevenue: number; // ₹24,80,000 (24.8L)
  progressPercentage: number; // 82.7%
  targetRemaining: number; // ₹5,20,000 (5.2L)
  projectedRevenue: number; // ₹29,40,000 (29.4L)
  previousPeriodRevenue: number; // ₹20,91,000 (20.91L)
  daysRemainingInMonth: number;
}
