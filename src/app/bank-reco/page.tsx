"use client";

import { bankReconciliation, formatINR } from "@/data/dummy-data";

export default function BankRecoPage() {
  const addItems = bankReconciliation.reconciling_items.filter(item => item.type === 'add');
  const lessItems = bankReconciliation.reconciling_items.filter(item => item.type === 'less');

  const totalAdd = addItems.reduce((sum, item) => sum + item.amount, 0);
  const totalLess = lessItems.reduce((sum, item) => sum + item.amount, 0);

  const reconciledBalance = bankReconciliation.balance_as_per_books + totalAdd - totalLess;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Bank Reconciliation</h1>
        <p className="text-[#94a3b8]">{bankReconciliation.bank_name} • December 2024</p>
      </div>

      <div className="max-w-3xl">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <p className="text-sm text-[#94a3b8] mb-1">Balance as per Books</p>
            <p className="text-2xl font-bold text-[#f59e0b]">{formatINR(bankReconciliation.balance_as_per_books)}</p>
          </div>
          <div className="card">
            <p className="text-sm text-[#94a3b8] mb-1">Balance as per Bank</p>
            <p className="text-2xl font-bold text-blue-400">{formatINR(bankReconciliation.balance_as_per_bank)}</p>
          </div>
        </div>

        {/* Reconciliation Statement */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-6">🔄 Reconciliation Statement</h2>

          {/* Starting Balance */}
          <div className="flex justify-between py-3 bg-[#0f172a] px-4 rounded-lg mb-6">
            <span className="font-semibold">Balance as per Bank Statement</span>
            <span className="font-bold text-[#f59e0b]">{formatINR(bankReconciliation.balance_as_per_bank)}</span>
          </div>

          {/* Add Items */}
          {addItems.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-green-400 uppercase tracking-wide mb-3">
                Add: Payments not yet credited
              </h3>
              <div className="space-y-2">
                {addItems.map((item, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-[#334155]">
                    <span className="text-sm">{item.description}</span>
                    <span className="font-medium text-green-400">+ {formatINR(item.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between py-2">
                  <span className="font-medium">Total Additions</span>
                  <span className="font-semibold text-green-400">+ {formatINR(totalAdd)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Less Items */}
          {lessItems.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-red-400 uppercase tracking-wide mb-3">
                Less: Cheques not cleared / Items not recorded
              </h3>
              <div className="space-y-2">
                {lessItems.map((item, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-[#334155]">
                    <span className="text-sm">{item.description}</span>
                    <span className="font-medium text-red-400">- {formatINR(item.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between py-2">
                  <span className="font-medium">Total Deductions</span>
                  <span className="font-semibold text-red-400">- {formatINR(totalLess)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Reconciled Balance */}
          <div className="flex justify-between py-4 bg-green-500/20 px-4 rounded-lg border border-green-500/30">
            <span className="font-bold text-lg">Reconciled Balance (per Books)</span>
            <span className="font-bold text-lg text-green-400">{formatINR(reconciledBalance)}</span>
          </div>

          {/* Match Check */}
          <div className="mt-6 pt-6 border-t border-[#334155]">
            <div className={`flex items-center justify-center gap-2 p-4 rounded-lg ${
              Math.abs(reconciledBalance - bankReconciliation.balance_as_per_books) < 1
                ? 'bg-green-500/10 border border-green-500/30'
                : 'bg-red-500/10 border border-red-500/30'
            }`}>
              {Math.abs(reconciledBalance - bankReconciliation.balance_as_per_books) < 1 ? (
                <>
                  <span className="text-2xl">✅</span>
                  <span className="font-semibold text-green-400">Bank Reconciliation Matches!</span>
                </>
              ) : (
                <>
                  <span className="text-2xl">⚠️</span>
                  <span className="font-semibold text-red-400">
                    Difference of {formatINR(Math.abs(reconciledBalance - bankReconciliation.balance_as_per_books))}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Action Items */}
          <div className="mt-6 pt-6 border-t border-[#334155]">
            <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-3">
              📋 Items Requiring Action
            </h3>
            <div className="space-y-2">
              {lessItems.filter(item => item.description.includes('not recorded')).map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <span className="text-sm">{item.description}</span>
                  <button className="text-xs font-medium text-[#f59e0b] hover:underline">
                    Record Entry
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
