import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import {
  Sparkles,
  X,
  Cpu,
  Layers,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';

export const PortfolioCaseStudyModal: React.FC = () => {
  const { isCaseStudyOpen, setIsCaseStudyOpen } = useDashboard();

  if (!isCaseStudyOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl border border-[#1E293B] bg-[#111827] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-[#F8FAFC]">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-[#1E293B] p-5 sm:p-6 bg-[#0F172A]">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-[#3B82F6]/15 px-2 py-0.5 text-xs font-semibold text-[#3B82F6] border border-[#3B82F6]/30">
                <Sparkles className="h-3 w-3" />
                Portfolio Case Study
              </span>
              <span className="inline-flex items-center rounded bg-[#F59E0B]/15 px-2 py-0.5 text-xs font-semibold text-[#F59E0B] border border-[#F59E0B]/30">
                Studio Demo
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#F8FAFC] mt-2">
              Sales & Business Intelligence Dashboard
            </h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              A Studio Concept by SM DIGITAL STUDIO • Design • Develop • Analyze
            </p>
          </div>

          <button
            onClick={() => setIsCaseStudyOpen(false)}
            className="rounded-lg p-1.5 text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-xs text-[#94A3B8]">
          {/* Metadata Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-lg border border-[#1E293B] bg-[#0F172A]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">Category</span>
              <p className="font-bold text-[#F8FAFC] mt-0.5">Dashboard Development</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">Technology</span>
              <p className="font-bold text-[#F8FAFC] mt-0.5">React • TS • Tailwind • Recharts</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">Type</span>
              <p className="font-bold text-[#F8FAFC] mt-0.5">Business Intelligence</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">Status</span>
              <p className="font-bold text-[#22C55E] mt-0.5">Live Demo</p>
            </div>
          </div>

          {/* Project Overview */}
          <div>
            <h3 className="text-sm font-bold text-[#F8FAFC] mb-1.5 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-[#3B82F6]" />
              Executive Concept Overview
            </h3>
            <p className="leading-relaxed">
              This business intelligence system was conceptualized and engineered to showcase high-performance SaaS & enterprise dashboard capabilities. It provides C-suite executives with instant clarity on revenue, net profit margins, customer lifetime value, and regional sales velocity with zero latency.
            </p>
          </div>

          {/* Key Architecture Pillars */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#F8FAFC] mb-1.5 flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-[#22C55E]" />
              Engineered Capabilities
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="flex items-start gap-2 rounded-lg border border-[#1E293B] p-3 bg-[#0F172A]">
                <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F8FAFC] block">Decoupled Analytics Engine</strong>
                  <span className="text-[11px] text-[#94A3B8]">Autonomous business logic isolated in TypeScript services for zero-lag calculations.</span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-[#1E293B] p-3 bg-[#0F172A]">
                <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F8FAFC] block">Live Multi-Format Export Center</strong>
                  <span className="text-[11px] text-[#94A3B8]">Native browser CSV, Excel XLS, and Boardroom Print/PDF rendering.</span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-[#1E293B] p-3 bg-[#0F172A]">
                <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F8FAFC] block">Interactive Recharts Visuals</strong>
                  <span className="text-[11px] text-[#94A3B8]">Smooth, responsive area charts, category donuts, and regional breakdown graphs.</span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-[#1E293B] p-3 bg-[#0F172A]">
                <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F8FAFC] block">Precision Filter Matrix & ⌘K</strong>
                  <span className="text-[11px] text-[#94A3B8]">Global keyboard shortcuts, real-time query search, and instant category filters.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Presentation disclaimer */}
          <div className="rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-3.5 flex items-start gap-3">
            <ShieldAlert className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#F59E0B] font-bold block text-xs">
                DEMO DATA — For Presentation Purposes
              </strong>
              <p className="text-[11px] text-[#94A3B8] mt-0.5">
                The financial metrics, client accounts, transaction records, and SKU numbers displayed within this environment are synthesized for portfolio demonstration by SM DIGITAL STUDIO.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-[#1E293B] px-5 sm:px-6 py-3.5 bg-[#0F172A]">
          <span className="text-[11px] text-[#94A3B8]">
            © SM DIGITAL STUDIO • Portfolio Showcase Concept
          </span>

          <button
            onClick={() => setIsCaseStudyOpen(false)}
            className="rounded-lg bg-[#3B82F6] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-xs"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
};
