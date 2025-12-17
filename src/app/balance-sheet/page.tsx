"use client";

import { balanceSheet, formatINR } from "@/data/dummy-data";

export default function BalanceSheetPage() {
  const totalAssets = balanceSheet.assets.non_current.total + balanceSheet.assets.current.total;
  const totalLiabilities = balanceSheet.equity_liabilities.equity.total +
    balanceSheet.equity_liabilities.non_current_liabilities.total +
    balanceSheet.equity_liabilities.current_liabilities.total;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Balance Sheet</h1>
        <p className="text-[#94a3b8]">As per Schedule III • As of December 2024</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Assets */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-6 text-[#f59e0b]">ASSETS</h2>

          {/* Non-Current Assets */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-3">
              Non-Current Assets
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Property, Plant & Equipment</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.non_current.property_plant_equipment)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Intangible Assets</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.non_current.intangible_assets)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Deferred Tax Assets</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.non_current.deferred_tax_assets)}</span>
              </div>
              <div className="flex justify-between py-2 bg-[#0f172a] px-3 rounded">
                <span className="font-semibold">Total Non-Current Assets</span>
                <span className="font-bold text-[#f59e0b]">{formatINR(balanceSheet.assets.non_current.total)}</span>
              </div>
            </div>
          </div>

          {/* Current Assets */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-3">
              Current Assets
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Inventories</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.current.inventories)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Trade Receivables</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.current.trade_receivables)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Cash & Cash Equivalents</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.current.cash_and_equivalents)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Contract Assets (WIP)</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.current.contract_assets_wip)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Other Current Assets</span>
                <span className="font-medium">{formatINR(balanceSheet.assets.current.other_current_assets)}</span>
              </div>
              <div className="flex justify-between py-2 bg-[#0f172a] px-3 rounded">
                <span className="font-semibold">Total Current Assets</span>
                <span className="font-bold text-[#f59e0b]">{formatINR(balanceSheet.assets.current.total)}</span>
              </div>
            </div>
          </div>

          {/* Total Assets */}
          <div className="flex justify-between py-3 bg-[#f59e0b]/20 px-4 rounded-lg border border-[#f59e0b]/30">
            <span className="font-bold text-lg">TOTAL ASSETS</span>
            <span className="font-bold text-lg text-[#f59e0b]">{formatINR(totalAssets)}</span>
          </div>
        </div>

        {/* Equity & Liabilities */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-6 text-[#f59e0b]">EQUITY & LIABILITIES</h2>

          {/* Equity */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-3">
              Equity
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Share Capital</span>
                <span className="font-medium">{formatINR(balanceSheet.equity_liabilities.equity.share_capital)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Reserves & Surplus</span>
                <span className="font-medium">{formatINR(balanceSheet.equity_liabilities.equity.reserves_surplus)}</span>
              </div>
              <div className="flex justify-between py-2 bg-[#0f172a] px-3 rounded">
                <span className="font-semibold">Total Equity</span>
                <span className="font-bold text-[#f59e0b]">{formatINR(balanceSheet.equity_liabilities.equity.total)}</span>
              </div>
            </div>
          </div>

          {/* Non-Current Liabilities */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-3">
              Non-Current Liabilities
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Long-Term Borrowings</span>
                <span className="font-medium">{formatINR(balanceSheet.equity_liabilities.non_current_liabilities.long_term_borrowings)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Deferred Tax Liabilities</span>
                <span className="font-medium">{formatINR(balanceSheet.equity_liabilities.non_current_liabilities.deferred_tax_liabilities)}</span>
              </div>
              <div className="flex justify-between py-2 bg-[#0f172a] px-3 rounded">
                <span className="font-semibold">Total Non-Current Liabilities</span>
                <span className="font-bold text-[#f59e0b]">{formatINR(balanceSheet.equity_liabilities.non_current_liabilities.total)}</span>
              </div>
            </div>
          </div>

          {/* Current Liabilities */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-3">
              Current Liabilities
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Short-Term Borrowings</span>
                <span className="font-medium">{formatINR(balanceSheet.equity_liabilities.current_liabilities.short_term_borrowings)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Trade Payables</span>
                <span className="font-medium">{formatINR(balanceSheet.equity_liabilities.current_liabilities.trade_payables)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Other Current Liabilities</span>
                <span className="font-medium">{formatINR(balanceSheet.equity_liabilities.current_liabilities.other_current_liabilities)}</span>
              </div>
              <div className="flex justify-between py-2 bg-[#0f172a] px-3 rounded">
                <span className="font-semibold">Total Current Liabilities</span>
                <span className="font-bold text-[#f59e0b]">{formatINR(balanceSheet.equity_liabilities.current_liabilities.total)}</span>
              </div>
            </div>
          </div>

          {/* Total Liabilities */}
          <div className="flex justify-between py-3 bg-[#f59e0b]/20 px-4 rounded-lg border border-[#f59e0b]/30">
            <span className="font-bold text-lg">TOTAL EQUITY & LIABILITIES</span>
            <span className="font-bold text-lg text-[#f59e0b]">{formatINR(totalLiabilities)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
