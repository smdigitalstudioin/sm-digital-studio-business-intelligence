import React from 'react';
import { ProductStatus, PaymentStatus } from '../../types/dashboard';
import { TrendingUp, Minus, TrendingDown, CheckCircle2, Clock, XCircle } from 'lucide-react';

interface BadgeProps {
  status: ProductStatus | PaymentStatus | string;
  size?: 'sm' | 'md';
  showIcon?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ status, size = 'md', showIcon = true }) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-medium';

  switch (status) {
    case 'Growing':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 ${sizeClasses}`}
        >
          {showIcon && <TrendingUp className="w-3 h-3" />}
          Growing
        </span>
      );
    case 'Stable':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 ${sizeClasses}`}
        >
          {showIcon && <Minus className="w-3 h-3" />}
          Stable
        </span>
      );
    case 'Declining':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 ${sizeClasses}`}
        >
          {showIcon && <TrendingDown className="w-3 h-3" />}
          Declining
        </span>
      );
    case 'Paid':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 ${sizeClasses}`}
        >
          {showIcon && <CheckCircle2 className="w-3 h-3" />}
          Paid
        </span>
      );
    case 'Pending':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 ${sizeClasses}`}
        >
          {showIcon && <Clock className="w-3 h-3" />}
          Pending
        </span>
      );
    case 'Failed':
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 ${sizeClasses}`}
        >
          {showIcon && <XCircle className="w-3 h-3" />}
          Failed
        </span>
      );
    default:
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 ${sizeClasses}`}
        >
          {status}
        </span>
      );
  }
};
