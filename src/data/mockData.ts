import {
  KPIData,
  MonthlyRevenueData,
  CategoryData,
  RegionData,
  ProductItem,
  CustomerSegment,
  SalesTarget,
  Transaction,
  NotificationItem,
} from '../types/dashboard';

// Primary default KPIs baseline
export const initialKPIData: KPIData[] = [
  {
    id: 'revenue',
    title: 'Total Revenue',
    value: '₹24.8L',
    rawValue: 2480000,
    change: 18.6,
    isPositive: true,
    comparisonText: 'vs previous period',
    sparkline: [18.2, 19.5, 20.4, 19.8, 21.5, 22.8, 23.6, 24.2, 24.8],
    icon: 'TrendingUp',
    prefix: '₹',
  },
  {
    id: 'orders',
    title: 'Total Orders',
    value: '3,842',
    rawValue: 3842,
    change: 12.4,
    isPositive: true,
    comparisonText: 'vs previous period',
    sparkline: [2600, 2850, 3100, 3050, 3320, 3450, 3600, 3720, 3842],
    icon: 'ShoppingBag',
  },
  {
    id: 'profit',
    title: 'Total Profit',
    value: '₹7.42L',
    rawValue: 742000,
    change: 15.8,
    isPositive: true,
    comparisonText: 'vs previous period',
    sparkline: [5.2, 5.8, 6.1, 5.9, 6.4, 6.8, 7.1, 7.25, 7.42],
    icon: 'DollarSign',
    prefix: '₹',
  },
  {
    id: 'aov',
    title: 'Average Order Value',
    value: '₹6,455',
    rawValue: 6455,
    change: 6.2,
    isPositive: true,
    comparisonText: 'vs previous period',
    sparkline: [5900, 6020, 6150, 6080, 6220, 6310, 6380, 6410, 6455],
    icon: 'CreditCard',
    prefix: '₹',
  },
  {
    id: 'customers',
    title: 'Total Customers',
    value: '2,184',
    rawValue: 2184,
    change: 9.7,
    isPositive: true,
    comparisonText: 'vs previous period',
    sparkline: [1650, 1720, 1810, 1890, 1940, 2020, 2090, 2140, 2184],
    icon: 'Users',
  },
];

// 12 Months baseline Monthly Revenue Data
export const monthlyRevenueData: MonthlyRevenueData[] = [
  { month: 'September 2025', shortMonth: 'Sep', revenue: 1420000, profit: 410000, orders: 2450, aov: 5795 },
  { month: 'October 2025', shortMonth: 'Oct', revenue: 1580000, profit: 460000, orders: 2680, aov: 5895 },
  { month: 'November 2025', shortMonth: 'Nov', revenue: 1710000, profit: 505000, orders: 2840, aov: 6021 },
  { month: 'December 2025', shortMonth: 'Dec', revenue: 1950000, profit: 590000, orders: 3150, aov: 6190 },
  { month: 'January 2026', shortMonth: 'Jan', revenue: 1680000, profit: 495000, orders: 2750, aov: 6109 },
  { month: 'February 2026', shortMonth: 'Feb', revenue: 1820000, profit: 540000, orders: 2920, aov: 6232 },
  { month: 'March 2026', shortMonth: 'Mar', revenue: 2040000, profit: 615000, orders: 3240, aov: 6296 },
  { month: 'April 2026', shortMonth: 'Apr', revenue: 1980000, profit: 590000, orders: 3120, aov: 6346 },
  { month: 'May 2026', shortMonth: 'May', revenue: 2150000, profit: 648000, orders: 3380, aov: 6360 },
  { month: 'June 2026', shortMonth: 'Jun', revenue: 2280000, profit: 685000, orders: 3550, aov: 6422 },
  { month: 'July 2026', shortMonth: 'Jul', revenue: 2360000, profit: 710000, orders: 3670, aov: 6430 },
  { month: 'August 2026 (Current)', shortMonth: 'Aug', revenue: 2480000, profit: 742000, orders: 3842, aov: 6455 },
];

// Sales by Category baseline
export const categoryData: CategoryData[] = [
  { name: 'Electronics', revenue: 942400, percentage: 38, orders: 1460, growth: 21.4, color: '#3B82F6' },
  { name: 'Software', revenue: 694400, percentage: 28, orders: 980, growth: 16.8, color: '#06B6D4' },
  { name: 'Accessories', revenue: 396800, percentage: 16, orders: 742, growth: 12.2, color: '#8B5CF6' },
  { name: 'Services', revenue: 297600, percentage: 12, orders: 480, growth: 24.5, color: '#22C55E' },
  { name: 'Other', revenue: 148800, percentage: 6, orders: 180, growth: 4.1, color: '#64748B' },
];

// Regional Performance baseline
export const regionalData: RegionData[] = [
  { region: 'Tamil Nadu', revenue: 780000, profit: 242000, orders: 1210, customers: 680, growthRate: 22.4, topCity: 'Chennai' },
  { region: 'Karnataka', revenue: 640000, profit: 198000, orders: 990, customers: 560, growthRate: 19.8, topCity: 'Bengaluru' },
  { region: 'Maharashtra', revenue: 450000, profit: 135000, orders: 695, customers: 390, growthRate: 16.2, topCity: 'Mumbai' },
  { region: 'Telangana', revenue: 310000, profit: 91000, orders: 480, customers: 275, growthRate: 14.7, topCity: 'Hyderabad' },
  { region: 'Kerala', revenue: 180000, profit: 48000, orders: 282, customers: 165, growthRate: 11.5, topCity: 'Kochi' },
  { region: 'Andhra Pradesh', revenue: 120000, profit: 28000, orders: 185, customers: 114, growthRate: 9.3, topCity: 'Visakhapatnam' },
];

// Top Products baseline
export const initialProducts: ProductItem[] = [
  {
    id: 'p-101',
    name: 'SM Cloud ERP Suite',
    sku: 'SM-SFT-001',
    category: 'Software',
    unitsSold: 342,
    revenue: 410400,
    profit: 328320,
    margin: 80,
    growth: 28.4,
    status: 'Growing',
    stock: 999,
    rating: 4.9,
    tier: 'Premium',
  },
  {
    id: 'p-102',
    name: 'Smart Display Hub Pro',
    sku: 'SM-ELC-002',
    category: 'Electronics',
    unitsSold: 285,
    revenue: 342000,
    profit: 85500,
    margin: 25,
    growth: 19.2,
    status: 'Growing',
    stock: 84,
    rating: 4.8,
    tier: 'Standard',
  },
  {
    id: 'p-103',
    name: 'Digital Growth Advisory',
    sku: 'SM-SRV-003',
    category: 'Services',
    unitsSold: 120,
    revenue: 240000,
    profit: 168000,
    margin: 70,
    growth: 32.1,
    status: 'Growing',
    stock: 50,
    rating: 5.0,
    tier: 'Premium',
  },
  {
    id: 'p-104',
    name: 'Ultra Wireless Fast Charger',
    sku: 'SM-ACC-004',
    category: 'Accessories',
    unitsSold: 410,
    revenue: 205000,
    profit: 61500,
    margin: 30,
    growth: 8.5,
    status: 'Stable',
    stock: 142,
    rating: 4.6,
    tier: 'Basic',
  },
  {
    id: 'p-105',
    name: 'Omni POS Touch Terminal',
    sku: 'SM-ELC-005',
    category: 'Electronics',
    unitsSold: 165,
    revenue: 297000,
    profit: 74250,
    margin: 25,
    growth: 14.3,
    status: 'Growing',
    stock: 36,
    rating: 4.7,
    tier: 'Premium',
  },
  {
    id: 'p-106',
    name: 'Inventory Sync Plugin',
    sku: 'SM-SFT-006',
    category: 'Software',
    unitsSold: 195,
    revenue: 156000,
    profit: 124800,
    margin: 80,
    growth: 6.2,
    status: 'Stable',
    stock: 999,
    rating: 4.5,
    tier: 'Standard',
  },
  {
    id: 'p-107',
    name: 'Ergonomic Desk Dock 12-in-1',
    sku: 'SM-ACC-007',
    category: 'Accessories',
    unitsSold: 210,
    revenue: 147000,
    profit: 44100,
    margin: 30,
    growth: -3.4,
    status: 'Declining',
    stock: 68,
    rating: 4.2,
    tier: 'Standard',
  },
  {
    id: 'p-108',
    name: 'SEO & Content Engine SaaS',
    sku: 'SM-SFT-008',
    category: 'Software',
    unitsSold: 128,
    revenue: 128000,
    profit: 96000,
    margin: 75,
    growth: 21.0,
    status: 'Growing',
    stock: 999,
    rating: 4.8,
    tier: 'Standard',
  },
  {
    id: 'p-109',
    name: 'Noise-Cancelling Studio Headset',
    sku: 'SM-ELC-009',
    category: 'Electronics',
    unitsSold: 140,
    revenue: 168000,
    profit: 42000,
    margin: 25,
    growth: 1.2,
    status: 'Stable',
    stock: 28,
    rating: 4.4,
    tier: 'Basic',
  },
  {
    id: 'p-110',
    name: 'Custom UI/UX Audit Package',
    sku: 'SM-SRV-010',
    category: 'Services',
    unitsSold: 45,
    revenue: 112500,
    profit: 78750,
    margin: 70,
    growth: 15.6,
    status: 'Growing',
    stock: 20,
    rating: 4.9,
    tier: 'Premium',
  },
  {
    id: 'p-111',
    name: 'Braided Type-C Fast Cables (Pack of 3)',
    sku: 'SM-ACC-011',
    category: 'Accessories',
    unitsSold: 320,
    revenue: 44800,
    profit: 13440,
    margin: 30,
    growth: -6.2,
    status: 'Declining',
    stock: 215,
    rating: 4.1,
    tier: 'Basic',
  },
  {
    id: 'p-112',
    name: 'Cloud Backup Storage 1TB Plan',
    sku: 'SM-OTH-012',
    category: 'Other',
    unitsSold: 190,
    revenue: 148800,
    profit: 44640,
    margin: 30,
    growth: 4.1,
    status: 'Stable',
    stock: 999,
    rating: 4.3,
    tier: 'Basic',
  },
];

// Customer Segmentation baseline
export const customerSegments: CustomerSegment[] = [
  {
    type: 'Returning Customers',
    count: 895,
    percentage: 41.0,
    avgSpend: 9800,
    totalRevenue: 877100,
    description: 'Existing repeat buyers with high customer retention & brand loyalty',
    color: '#3B82F6',
  },
  {
    type: 'New Customers',
    count: 677,
    percentage: 31.0,
    avgSpend: 4950,
    totalRevenue: 335115,
    description: 'First-time buyers acquired within the current active reporting window',
    color: '#06B6D4',
  },
  {
    type: 'Premium Customers',
    count: 371,
    percentage: 17.0,
    avgSpend: 19400,
    totalRevenue: 719740,
    description: 'VIP clients purchasing high-ticket software and custom service retainers',
    color: '#8B5CF6',
  },
  {
    type: 'Business Customers',
    count: 241,
    percentage: 11.0,
    avgSpend: 22800,
    totalRevenue: 549480,
    description: 'Corporate and enterprise accounts ordering bulk hardware & enterprise licenses',
    color: '#22C55E',
  },
];

// Monthly Sales Target baseline
export const salesTargetData: SalesTarget = {
  monthlyTarget: 3000000, // ₹30L
  currentRevenue: 2480000, // ₹24.8L
  progressPercentage: 82.6,
  targetRemaining: 520000, // ₹5.2L
  projectedRevenue: 3120000, // ₹31.2L
  previousPeriodRevenue: 2090000, // ₹20.9L
  daysRemainingInMonth: 9,
};

// Realistic pool of customers
const customerPool = [
  { name: 'Aarav Sharma', email: 'aarav.sharma@techcorp.in', region: 'Tamil Nadu' as const, customerType: 'Premium Customers' as const, tier: 'Premium' },
  { name: 'Priya Sundaram', email: 'priya.s@innovate.co', region: 'Karnataka' as const, customerType: 'Returning Customers' as const, tier: 'Standard' },
  { name: 'Vikram Mehta', email: 'v.mehta@nexusbrands.org', region: 'Maharashtra' as const, customerType: 'Business Customers' as const, tier: 'Premium' },
  { name: 'Ananya Reddy', email: 'ananya.r@matrixlab.io', region: 'Telangana' as const, customerType: 'Returning Customers' as const, tier: 'Standard' },
  { name: 'Rohan Nambiar', email: 'rohan@apexmedia.net', region: 'Kerala' as const, customerType: 'New Customers' as const, tier: 'Basic' },
  { name: 'Kavitha Rao', email: 'kavitha.rao@solarsync.com', region: 'Andhra Pradesh' as const, customerType: 'Returning Customers' as const, tier: 'Basic' },
  { name: 'Suresh Patel', email: 'spatel@zenithworks.in', region: 'Maharashtra' as const, customerType: 'Business Customers' as const, tier: 'Premium' },
  { name: 'Deepa Krishnan', email: 'deepa.k@chennaiventures.com', region: 'Tamil Nadu' as const, customerType: 'Returning Customers' as const, tier: 'Standard' },
  { name: 'Karthik Raja', email: 'karthik@cloudscale.co', region: 'Karnataka' as const, customerType: 'New Customers' as const, tier: 'Basic' },
  { name: 'Meera Iyer', email: 'meera.iyer@fintechlabs.in', region: 'Tamil Nadu' as const, customerType: 'Returning Customers' as const, tier: 'Standard' },
  { name: 'Naveen Varma', email: 'n.varma@hyderabadscale.com', region: 'Telangana' as const, customerType: 'Premium Customers' as const, tier: 'Premium' },
  { name: 'Sneha Joshi', email: 'sneha@punecreatives.io', region: 'Maharashtra' as const, customerType: 'New Customers' as const, tier: 'Basic' },
  { name: 'Aditya Swaminathan', email: 'aditya.s@coimbatoretech.in', region: 'Tamil Nadu' as const, customerType: 'Returning Customers' as const, tier: 'Standard' },
  { name: 'Divya Menen', email: 'divya.menen@kochinav.org', region: 'Kerala' as const, customerType: 'Premium Customers' as const, tier: 'Premium' },
  { name: 'Rajesh Goud', email: 'rajesh.g@warangalsolutions.com', region: 'Telangana' as const, customerType: 'New Customers' as const, tier: 'Basic' },
  { name: 'Harini Balakrishnan', email: 'harini.b@maduraidigital.net', region: 'Tamil Nadu' as const, customerType: 'Business Customers' as const, tier: 'Premium' },
  { name: 'Sunil Hegde', email: 'sunil.h@mangaloreenterprises.co', region: 'Karnataka' as const, customerType: 'Returning Customers' as const, tier: 'Standard' },
  { name: 'Manish Kulkarni', email: 'manish.k@nagpurinfra.in', region: 'Maharashtra' as const, customerType: 'Business Customers' as const, tier: 'Premium' },
  { name: 'Bhavana Chary', email: 'bhavana.c@vizagfin.com', region: 'Andhra Pradesh' as const, customerType: 'New Customers' as const, tier: 'Basic' },
  { name: 'Gautam Namboodiri', email: 'gautam@trivandrumsoft.in', region: 'Kerala' as const, customerType: 'Returning Customers' as const, tier: 'Standard' },
];

const productCatalogRef = [
  { name: 'SM Cloud ERP Suite', category: 'Software' as const, basePrice: 28800, margin: 0.8, tier: 'Premium' },
  { name: 'Smart Display Hub Pro', category: 'Electronics' as const, basePrice: 12000, margin: 0.25, tier: 'Standard' },
  { name: 'Digital Growth Advisory', category: 'Services' as const, basePrice: 20000, margin: 0.7, tier: 'Premium' },
  { name: 'Ultra Wireless Fast Charger', category: 'Accessories' as const, basePrice: 5000, margin: 0.3, tier: 'Basic' },
  { name: 'Omni POS Touch Terminal', category: 'Electronics' as const, basePrice: 18000, margin: 0.25, tier: 'Premium' },
  { name: 'Inventory Sync Plugin', category: 'Software' as const, basePrice: 8000, margin: 0.8, tier: 'Standard' },
  { name: 'Ergonomic Desk Dock 12-in-1', category: 'Accessories' as const, basePrice: 7000, margin: 0.3, tier: 'Standard' },
  { name: 'SEO & Content Engine SaaS', category: 'Software' as const, basePrice: 10000, margin: 0.75, tier: 'Standard' },
  { name: 'Noise-Cancelling Studio Headset', category: 'Electronics' as const, basePrice: 12000, margin: 0.25, tier: 'Basic' },
  { name: 'Custom UI/UX Audit Package', category: 'Services' as const, basePrice: 25000, margin: 0.7, tier: 'Premium' },
  { name: 'Braided Type-C Fast Cables (Pack of 3)', category: 'Accessories' as const, basePrice: 1400, margin: 0.3, tier: 'Basic' },
  { name: 'Cloud Backup Storage 1TB Plan', category: 'Other' as const, basePrice: 7800, margin: 0.3, tier: 'Basic' },
];

const paymentMethods = ['UPI / NetBanking', 'Credit Card', 'Bank Transfer', 'UPI', 'Corporate Card'];

// Generate 120+ structured transactions with rich variety
function generateInitialTransactions(): Transaction[] {
  const list: Transaction[] = [];
  let idCounter = 1;

  // Recent August 2026 transactions (current month)
  const augustDates = [
    '2026-08-22', '2026-08-22', '2026-08-22', '2026-08-21', '2026-08-21',
    '2026-08-20', '2026-08-20', '2026-08-19', '2026-08-19', '2026-08-18',
    '2026-08-18', '2026-08-17', '2026-08-17', '2026-08-16', '2026-08-15',
    '2026-08-14', '2026-08-12', '2026-08-10', '2026-08-08', '2026-08-05',
    '2026-08-03', '2026-08-01',
  ];

  augustDates.forEach((date, i) => {
    const cust = customerPool[i % customerPool.length];
    const prod = productCatalogRef[(i * 3 + 2) % productCatalogRef.length];
    
    // Status distribution: mostly Paid, some Pending, a few Failed
    let status: 'Paid' | 'Pending' | 'Failed' = 'Paid';
    if (i % 7 === 3) status = 'Pending';
    else if (i % 11 === 8) status = 'Failed';

    const amt = prod.basePrice * (1 + (i % 3) * 0.5);
    const profit = Math.round(amt * prod.margin);

    list.push({
      id: `tx-${String(idCounter).padStart(3, '0')}`,
      orderId: `ORD-${98200 - idCounter + 20}`,
      customerName: cust.name,
      customerEmail: cust.email,
      productName: prod.name,
      category: prod.category,
      region: cust.region,
      amount: amt,
      profit: profit,
      date: date,
      status: status,
      paymentMethod: paymentMethods[i % paymentMethods.length],
      customerType: cust.customerType,
      tier: cust.tier,
    });
    idCounter++;
  });

  // Prior months transactions (July 2026 back to Sep 2025)
  const priorMonths = [
    { prefix: '2026-07', count: 14 },
    { prefix: '2026-06', count: 14 },
    { prefix: '2026-05', count: 12 },
    { prefix: '2026-04', count: 12 },
    { prefix: '2026-03', count: 12 },
    { prefix: '2026-02', count: 10 },
    { prefix: '2026-01', count: 10 },
    { prefix: '2025-12', count: 12 },
    { prefix: '2025-11', count: 10 },
    { prefix: '2025-10', count: 10 },
    { prefix: '2025-09', count: 9 },
  ];

  priorMonths.forEach((pm) => {
    for (let day = 1; day <= pm.count; day++) {
      const dayStr = String(Math.min(28, day * 2)).padStart(2, '0');
      const date = `${pm.prefix}-${dayStr}`;
      const custIdx = (idCounter * 7) % customerPool.length;
      const cust = customerPool[custIdx];
      const prodIdx = (idCounter * 5) % productCatalogRef.length;
      const prod = productCatalogRef[prodIdx];

      let status: 'Paid' | 'Pending' | 'Failed' = 'Paid';
      if (idCounter % 8 === 4) status = 'Pending';
      else if (idCounter % 13 === 6) status = 'Failed';

      const amt = prod.basePrice * (1 + (idCounter % 2) * 0.4);
      const profit = Math.round(amt * prod.margin);

      list.push({
        id: `tx-${String(idCounter).padStart(3, '0')}`,
        orderId: `ORD-${98000 - idCounter}`,
        customerName: cust.name,
        customerEmail: cust.email,
        productName: prod.name,
        category: prod.category,
        region: cust.region,
        amount: amt,
        profit: profit,
        date: date,
        status: status,
        paymentMethod: paymentMethods[idCounter % paymentMethods.length],
        customerType: cust.customerType,
        tier: cust.tier,
      });
      idCounter++;
    }
  });

  return list;
}

export const initialTransactions: Transaction[] = generateInitialTransactions();

// System Notifications
export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Monthly Milestone Reached',
    message: 'Revenue crossed ₹24.8L (82.6% of ₹30L monthly target) with 9 days to go.',
    time: '10 min ago',
    read: false,
    type: 'success',
  },
  {
    id: 'notif-2',
    title: 'High-Value Enterprise Order',
    message: 'Naveen Varma from Telangana closed ₹28,800 annual ERP license.',
    time: '2 hours ago',
    read: false,
    type: 'info',
  },
  {
    id: 'notif-3',
    title: 'Inventory Alert',
    message: 'Noise-Cancelling Studio Headset reached low stock threshold (28 units remaining).',
    time: '5 hours ago',
    read: false,
    type: 'warning',
  },
  {
    id: 'notif-4',
    title: 'Payment Gateway Recovery',
    message: 'Transaction ORD-98206 failed via NetBanking. Follow-up SMS invoice dispatched.',
    time: 'Yesterday',
    read: true,
    type: 'alert',
  },
];
