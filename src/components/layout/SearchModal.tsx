import React, { useState, useEffect, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Search, X, Package, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatIndianCurrency } from '../../utils/formatters';

export const SearchModal: React.FC = () => {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    products,
    transactions,
    setActiveTab,
    setSearchQuery,
  } = useDashboard();

  const [query, setQuery] = useState('');

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(!isSearchModalOpen);
      }
      if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen, setIsSearchModalOpen]);

  const searchResults = useMemo(() => {
    if (!query.trim()) {
      return { products: products.slice(0, 3), transactions: transactions.slice(0, 3) };
    }
    const q = query.toLowerCase();
    const matchedProducts = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
    const matchedTransactions = transactions.filter(
      (t) =>
        t.orderId.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.productName.toLowerCase().includes(q) ||
        t.region.toLowerCase().includes(q)
    );
    return {
      products: matchedProducts.slice(0, 5),
      transactions: matchedTransactions.slice(0, 5),
    };
  }, [query, products, transactions]);

  if (!isSearchModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/80 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl rounded-xl border border-[#1E293B] bg-[#111827] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-[#1E293B] px-4 py-3.5 bg-[#0F172A]">
          <Search className="h-4 w-4 text-[#3B82F6]" />
          <input
            type="text"
            placeholder="Search products, orders, categories, customers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="rounded p-1 text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="rounded border border-[#1E293B] bg-[#111827] px-2 py-0.5 text-xs text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC]"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* Products Section */}
          {searchResults.products.length > 0 && (
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                <span>Products ({searchResults.products.length})</span>
                <span className="text-[10px] text-[#3B82F6]">Catalog</span>
              </div>
              <div className="space-y-1.5">
                {searchResults.products.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => {
                      setSearchQuery(prod.name);
                      setActiveTab('products');
                      setIsSearchModalOpen(false);
                    }}
                    className="group flex items-center justify-between rounded-lg border border-[#1E293B] bg-[#0F172A] p-2.5 transition-colors hover:border-[#3B82F6]/50 hover:bg-[#1E293B]/40 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20">
                        <Package className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-semibold text-[#F8FAFC] group-hover:text-[#3B82F6]">
                          {prod.name}
                        </h5>
                        <p className="text-[11px] text-[#94A3B8]">
                          {prod.sku} • {prod.category}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#F8FAFC]">
                        {formatIndianCurrency(prod.revenue, true)}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8] group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Transactions Section */}
          {searchResults.transactions.length > 0 && (
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                <span>Recent Transactions ({searchResults.transactions.length})</span>
                <span className="text-[10px] text-[#22C55E]">Orders</span>
              </div>
              <div className="space-y-1.5">
                {searchResults.transactions.map((tx) => (
                  <div
                    key={tx.id}
                    onClick={() => {
                      setSearchQuery(tx.orderId);
                      setActiveTab('overview');
                      setIsSearchModalOpen(false);
                    }}
                    className="group flex items-center justify-between rounded-lg border border-[#1E293B] bg-[#0F172A] p-2.5 transition-colors hover:border-[#3B82F6]/50 hover:bg-[#1E293B]/40 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
                        <ShoppingBag className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-semibold text-[#F8FAFC] group-hover:text-[#3B82F6]">
                          {tx.orderId} - {tx.customerName}
                        </h5>
                        <p className="text-[11px] text-[#94A3B8]">
                          {tx.productName} • {tx.region}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#F8FAFC]">
                        {formatIndianCurrency(tx.amount)}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8] group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.products.length === 0 && searchResults.transactions.length === 0 && (
            <div className="py-8 text-center text-xs text-[#94A3B8]">
              No matching records found for "{query}".
            </div>
          )}
        </div>

        {/* Modal Footer Quick Shortcuts */}
        <div className="flex items-center justify-between border-t border-[#1E293B] bg-[#0F172A] px-4 py-2 text-[11px] text-[#94A3B8]">
          <span>SM DIGITAL STUDIO BI Search</span>
          <div className="flex items-center gap-2">
            <span>ESC to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
