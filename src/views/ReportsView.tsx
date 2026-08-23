import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { FilterBar } from '../components/layout/FilterBar';
import {
  formatIndianCurrency,
  exportToCSV,
  exportToExcel,
  triggerPrintPDF,
} from '../utils/formatters';
import {
  Download,
  Eye,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  CheckCircle2,
  X,
  Printer,
  FileSpreadsheet,
} from 'lucide-react';

interface ReportCardConfig {
  id: string;
  title: string;
  category: string;
  description: string;
  lastGenerated: string;
  rowCount: number;
  icon: React.ElementType;
  color: string;
  badge: string;
}

export const ReportsView: React.FC = () => {
  const { revenueData, products, customers, transactions } = useDashboard();
  const [selectedReportForPreview, setSelectedReportForPreview] = useState<string | null>(null);
  const [exportSuccessNotice, setExportSuccessNotice] = useState<string | null>(null);

  const reportConfigs: ReportCardConfig[] = [
    {
      id: 'sales',
      title: 'Sales & Transaction Audit Report',
      category: 'Transactions & Orders',
      description:
        'Comprehensive breakdown of all individual orders, customers, payment gateways, regions, and settlement statuses.',
      lastGenerated: 'Today at 18:40',
      rowCount: transactions.length,
      icon: TrendingUp,
      color: '#3B82F6',
      badge: 'Live Data',
    },
    {
      id: 'revenue',
      title: 'Revenue & Profit Financial Report',
      category: 'Financial Intelligence',
      description:
        'Monthly P&L overview with gross revenue, net operating profit, blended margins, and historical MoM growth trajectories.',
      lastGenerated: 'Today at 00:01',
      rowCount: revenueData.length,
      icon: DollarSign,
      color: '#22C55E',
      badge: 'Monthly P&L',
    },
    {
      id: 'customer',
      title: 'Customer Cohort & Segmentation Report',
      category: 'Client Relations',
      description:
        'Distribution analysis of new vs returning, premium VIP clients, enterprise business accounts, and avg customer lifetime value.',
      lastGenerated: 'Yesterday',
      rowCount: customers.length,
      icon: Users,
      color: '#8B5CF6',
      badge: 'Cohorts',
    },
    {
      id: 'product',
      title: 'Product Catalog & Margin Performance Report',
      category: 'Inventory & Merchandise',
      description:
        'SKU-level performance, units sold, revenue generated, profit margins, inventory levels, and product lifecycle growth status.',
      lastGenerated: 'Today at 14:30',
      rowCount: products.length,
      icon: Package,
      color: '#06B6D4',
      badge: 'Catalog Matrix',
    },
  ];

  const getReportData = (reportId: string) => {
    switch (reportId) {
      case 'sales':
        return {
          filename: 'SM_Digital_Sales_Report',
          data: transactions.map((t) => ({
            'Order ID': t.orderId,
            'Customer Name': t.customerName,
            'Email': t.customerEmail,
            'Product': t.productName,
            'Category': t.category,
            'State / Region': t.region,
            'Amount (INR)': t.amount,
            'Transaction Date': t.date,
            'Payment Gateway': t.paymentMethod,
            'Settlement Status': t.status,
          })),
        };
      case 'revenue':
        return {
          filename: 'SM_Digital_Revenue_Profit_Report',
          data: revenueData.map((m) => ({
            'Billing Month': m.month,
            'Gross Revenue (INR)': m.revenue,
            'Net Profit (INR)': m.profit,
            'Profit Margin (%)': `${((m.profit / m.revenue) * 100).toFixed(1)}%`,
            'Total Orders': m.orders,
            'Average Order Value (INR)': m.aov,
          })),
        };
      case 'customer':
        return {
          filename: 'SM_Digital_Customer_Report',
          data: customers.map((c) => ({
            'Customer Segment': c.type,
            'Account Count': c.count,
            'Cohort Share (%)': `${c.percentage}%`,
            'Average Spend (INR)': c.avgSpend,
            'Total Cohort Revenue (INR)': c.totalRevenue,
            'Profile Description': c.description,
          })),
        };
      case 'product':
        return {
          filename: 'SM_Digital_Product_Performance_Report',
          data: products.map((p) => ({
            'Product SKU': p.sku,
            'Product Title': p.name,
            'Category': p.category,
            'Units Sold': p.unitsSold,
            'Total Revenue (INR)': p.revenue,
            'Net Profit (INR)': p.profit,
            'Gross Margin (%)': `${p.margin}%`,
            'Growth Rate (%)': `${p.growth}%`,
            'Catalog Status': p.status,
            'Available Stock': p.stock,
            'Customer Rating': p.rating,
          })),
        };
      default:
        return { filename: 'Report', data: [] };
    }
  };

  const handleExportCSV = (reportId: string) => {
    const { filename, data } = getReportData(reportId);
    exportToCSV(data, filename);
    setExportSuccessNotice(`Exported ${filename}.csv`);
    setTimeout(() => setExportSuccessNotice(null), 3000);
  };

  const handleExportExcel = (reportId: string) => {
    const { filename, data } = getReportData(reportId);
    exportToExcel(data, filename);
    setExportSuccessNotice(`Exported ${filename}.xls`);
    setTimeout(() => setExportSuccessNotice(null), 3000);
  };

  const handleExportPDF = (reportId: string) => {
    setSelectedReportForPreview(reportId);
    setTimeout(() => {
      triggerPrintPDF();
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
          Executive Reports & Intelligence Center
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
          Boardroom-ready data exports across financial, sales, customer and catalog datasets
        </p>
      </div>

      <FilterBar />

      {/* Export Center Header Banner */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
                <FileSpreadsheet className="h-4 w-4" />
              </div>
              <h2 className="text-base font-bold text-[#F8FAFC]">
                Export Center
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#94A3B8] max-w-2xl">
              Export audited data in CSV, Excel (.xls), and print-ready PDF formats with a single click.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {exportSuccessNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#22C55E] bg-[#22C55E]/10 px-2.5 py-1 rounded-md border border-[#22C55E]/20">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {exportSuccessNotice}
              </span>
            )}
            <button
              onClick={() => handleExportCSV('sales')}
              className="flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#2563EB] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Export Full Suite (CSV)
            </button>
          </div>
        </div>

        {/* Supported Formats Info Strip */}
        <div className="mt-4 pt-3 border-t border-[#1E293B] flex flex-wrap items-center gap-4 text-xs">
          <span className="font-semibold text-[#94A3B8]">Supported Formats:</span>
          <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            <strong className="text-[#F8FAFC]">CSV</strong> (Instant raw data)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            <strong className="text-[#F8FAFC]">Excel (.xls)</strong> (Formatted spreadsheet)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
            <strong className="text-[#F8FAFC]">PDF</strong> (Executive Print & Save)
          </span>
        </div>
      </div>

      {/* 4 Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {reportConfigs.map((rep) => {
          const IconComponent = rep.icon;
          return (
            <div
              key={rep.id}
              className="flex flex-col justify-between rounded-xl border border-[#1E293B] bg-[#111827] p-5 shadow-xs hover:border-[#334155] transition-all"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: rep.color }}
                    >
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                        {rep.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#F8FAFC]">
                        {rep.title}
                      </h3>
                    </div>
                  </div>

                  <span className="rounded bg-[#0F172A] border border-[#1E293B] px-2 py-0.5 text-[10px] font-semibold text-[#94A3B8]">
                    {rep.badge}
                  </span>
                </div>

                <p className="mt-3 text-xs text-[#94A3B8] leading-relaxed">
                  {rep.description}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs text-[#94A3B8] border-t border-[#1E293B] pt-2.5">
                  <span>Last generated: <strong className="text-[#F8FAFC]">{rep.lastGenerated}</strong></span>
                  <span><strong className="text-[#F8FAFC]">{rep.rowCount}</strong> records</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 space-y-2 pt-2 border-t border-[#1E293B]">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedReportForPreview(rep.id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#1E293B] transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#94A3B8]" />
                    Preview Report
                  </button>

                  <button
                    onClick={() => handleExportPDF(rep.id)}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-semibold text-[#8B5CF6] hover:bg-[#8B5CF6]/20 transition-colors"
                    title="Print & Save as PDF"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    PDF
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleExportCSV(rep.id)}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/20 px-3 py-1.5 text-xs font-semibold text-[#22C55E] hover:bg-[#22C55E]/20 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    CSV
                  </button>

                  <button
                    onClick={() => handleExportExcel(rep.id)}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 px-3 py-1.5 text-xs font-semibold text-[#3B82F6] hover:bg-[#3B82F6]/20 transition-colors"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    Excel (.xls)
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Preview Modal */}
      {selectedReportForPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="flex max-h-[85vh] w-full max-w-4xl flex-col rounded-xl border border-[#1E293B] bg-[#111827] shadow-2xl overflow-hidden print:max-h-none print:shadow-none print:border-none text-[#F8FAFC]">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#1E293B] px-5 py-3.5 bg-[#0F172A]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B82F6]">
                  SM DIGITAL STUDIO • Report Preview
                </span>
                <h3 className="text-sm font-bold text-[#F8FAFC]">
                  {reportConfigs.find((r) => r.id === selectedReportForPreview)?.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 print:hidden">
                <button
                  onClick={() => handleExportCSV(selectedReportForPreview)}
                  className="flex items-center gap-1 rounded-lg bg-[#22C55E] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#16A34A]"
                >
                  <Download className="h-3.5 w-3.5" />
                  CSV
                </button>
                <button
                  onClick={() => handleExportExcel(selectedReportForPreview)}
                  className="flex items-center gap-1 rounded-lg bg-[#3B82F6] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#2563EB]"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Excel
                </button>
                <button
                  onClick={() => triggerPrintPDF()}
                  className="flex items-center gap-1 rounded-lg bg-[#8B5CF6] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#7C3AED]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / PDF
                </button>
                <button
                  onClick={() => setSelectedReportForPreview(null)}
                  className="rounded-lg p-1 text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {selectedReportForPreview === 'sales' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0F172A] text-[#94A3B8] uppercase font-semibold border-b border-[#1E293B]">
                      <tr>
                        <th className="p-2.5">Order ID</th>
                        <th className="p-2.5">Customer</th>
                        <th className="p-2.5">Product</th>
                        <th className="p-2.5">Region</th>
                        <th className="p-2.5 text-right">Amount</th>
                        <th className="p-2.5 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E293B]">
                      {transactions.map((tx) => (
                        <tr key={tx.id}>
                          <td className="p-2.5 font-mono text-[#3B82F6] font-medium">{tx.orderId}</td>
                          <td className="p-2.5 font-medium text-[#F8FAFC]">{tx.customerName}</td>
                          <td className="p-2.5 text-[#94A3B8]">{tx.productName}</td>
                          <td className="p-2.5 text-[#94A3B8]">{tx.region}</td>
                          <td className="p-2.5 text-right font-bold text-[#F8FAFC]">{formatIndianCurrency(tx.amount)}</td>
                          <td className="p-2.5 text-center">
                            <span className="rounded bg-[#22C55E]/10 text-[#22C55E] px-2 py-0.5 text-[10px] font-bold border border-[#22C55E]/20">
                              {tx.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {selectedReportForPreview === 'revenue' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0F172A] text-[#94A3B8] uppercase font-semibold border-b border-[#1E293B]">
                      <tr>
                        <th className="p-2.5">Month</th>
                        <th className="p-2.5 text-right">Revenue</th>
                        <th className="p-2.5 text-right">Profit</th>
                        <th className="p-2.5 text-right">Orders</th>
                        <th className="p-2.5 text-right">AOV</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E293B]">
                      {revenueData.map((m) => (
                        <tr key={m.month}>
                          <td className="p-2.5 font-semibold text-[#F8FAFC]">{m.month}</td>
                          <td className="p-2.5 text-right font-bold text-[#F8FAFC]">{formatIndianCurrency(m.revenue)}</td>
                          <td className="p-2.5 text-right font-semibold text-[#22C55E]">{formatIndianCurrency(m.profit)}</td>
                          <td className="p-2.5 text-right text-[#94A3B8]">{m.orders}</td>
                          <td className="p-2.5 text-right text-[#F8FAFC]">{formatIndianCurrency(m.aov)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {selectedReportForPreview === 'customer' && (
                <div className="space-y-2.5">
                  {customers.map((c) => (
                    <div key={c.type} className="rounded-lg border border-[#1E293B] p-3.5 bg-[#0F172A]">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-[#F8FAFC]">{c.type}</span>
                        <span className="text-xs font-semibold text-[#3B82F6]">{c.percentage}% share</span>
                      </div>
                      <p className="text-xs text-[#94A3B8] mt-1">{c.description}</p>
                      <div className="mt-2.5 flex gap-5 text-xs text-[#94A3B8]">
                        <div>Accounts: <strong className="text-[#F8FAFC]">{c.count}</strong></div>
                        <div>Avg Spend: <strong className="text-[#F8FAFC]">{formatIndianCurrency(c.avgSpend)}</strong></div>
                        <div>Total Rev: <strong className="text-[#22C55E] font-bold">{formatIndianCurrency(c.totalRevenue, true)}</strong></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedReportForPreview === 'product' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0F172A] text-[#94A3B8] uppercase font-semibold border-b border-[#1E293B]">
                      <tr>
                        <th className="p-2.5">SKU & Product</th>
                        <th className="p-2.5">Category</th>
                        <th className="p-2.5 text-right">Units</th>
                        <th className="p-2.5 text-right">Revenue</th>
                        <th className="p-2.5 text-right">Profit</th>
                        <th className="p-2.5 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E293B]">
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td className="p-2.5">
                            <span className="font-bold text-[#F8FAFC] block">{p.name}</span>
                            <span className="text-[10px] text-[#94A3B8] font-mono">{p.sku}</span>
                          </td>
                          <td className="p-2.5 text-[#94A3B8]">{p.category}</td>
                          <td className="p-2.5 text-right text-[#94A3B8]">{p.unitsSold}</td>
                          <td className="p-2.5 text-right font-bold text-[#F8FAFC]">{formatIndianCurrency(p.revenue)}</td>
                          <td className="p-2.5 text-right text-[#22C55E] font-semibold">{formatIndianCurrency(p.profit)}</td>
                          <td className="p-2.5 text-center">
                            <span className="rounded bg-[#0F172A] border border-[#1E293B] px-2 py-0.5 text-[10px] font-semibold text-[#94A3B8]">
                              {p.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t border-[#1E293B] bg-[#0F172A] px-5 py-3 text-xs text-[#94A3B8]">
              <span>DEMO DATA — For Presentation Purposes • SM DIGITAL STUDIO</span>
              <button
                onClick={() => setSelectedReportForPreview(null)}
                className="rounded-lg border border-[#1E293B] px-3 py-1.5 text-[#F8FAFC] hover:bg-[#1E293B]"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
