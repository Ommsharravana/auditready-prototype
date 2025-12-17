"use client";

import { profitLoss, formatINR } from "@/data/dummy-data";

export default function ProfitLossPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Profit & Loss Statement</h1>
        <p className="text-[#94a3b8]">For the period ending December 2024 • FY 2024-25</p>
      </div>

      <div className="max-w-3xl">
        <div className="card">
          {/* Revenue Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4 text-[#f59e0b]">INCOME</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Revenue from Operations</span>
                <span className="font-medium">{formatINR(profitLoss.revenue_from_operations)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Other Income</span>
                <span className="font-medium">{formatINR(profitLoss.other_income)}</span>
              </div>
              <div className="flex justify-between py-3 bg-[#0f172a] px-4 rounded-lg">
                <span className="font-bold">Total Income</span>
                <span className="font-bold text-[#f59e0b]">{formatINR(profitLoss.total_income)}</span>
              </div>
            </div>
          </div>

          {/* Expenses Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4 text-[#f59e0b]">EXPENSES</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Cost of Materials Consumed</span>
                <span className="font-medium">{formatINR(profitLoss.expenses.cost_of_materials)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Subcontractor Costs</span>
                <span className="font-medium">{formatINR(profitLoss.expenses.subcontractor_costs)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Employee Benefits Expense</span>
                <span className="font-medium">{formatINR(profitLoss.expenses.employee_benefits)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Depreciation & Amortization</span>
                <span className="font-medium">{formatINR(profitLoss.expenses.depreciation)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Finance Costs</span>
                <span className="font-medium">{formatINR(profitLoss.expenses.finance_costs)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#334155]">
                <span>Other Expenses</span>
                <span className="font-medium">{formatINR(profitLoss.expenses.other_expenses)}</span>
              </div>
              <div className="flex justify-between py-3 bg-[#0f172a] px-4 rounded-lg">
                <span className="font-bold">Total Expenses</span>
                <span className="font-bold text-red-400">{formatINR(profitLoss.expenses.total)}</span>
              </div>
            </div>
          </div>

          {/* Profit Section */}
          <div className="space-y-4">
            <div className="flex justify-between py-3 bg-blue-500/10 px-4 rounded-lg border border-blue-500/30">
              <span className="font-bold">Profit Before Tax</span>
              <span className="font-bold text-blue-400">{formatINR(profitLoss.profit_before_tax)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#334155]">
              <span>Less: Tax Expense</span>
              <span className="font-medium text-red-400">({formatINR(profitLoss.tax_expense)})</span>
            </div>
            <div className="flex justify-between py-4 bg-green-500/20 px-4 rounded-lg border border-green-500/30">
              <span className="font-bold text-lg">Profit After Tax</span>
              <span className="font-bold text-lg text-green-400">{formatINR(profitLoss.profit_after_tax)}</span>
            </div>
          </div>

          {/* Key Ratios */}
          <div className="mt-8 pt-6 border-t border-[#334155]">
            <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-4">Key Ratios</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#0f172a] p-4 rounded-lg text-center">
                <p className="text-xs text-[#94a3b8] mb-1">Gross Margin</p>
                <p className="text-xl font-bold text-[#f59e0b]">
                  {((profitLoss.total_income - profitLoss.expenses.cost_of_materials - profitLoss.expenses.subcontractor_costs) / profitLoss.total_income * 100).toFixed(1)}%
                </p>
              </div>
              <div className="bg-[#0f172a] p-4 rounded-lg text-center">
                <p className="text-xs text-[#94a3b8] mb-1">Operating Margin</p>
                <p className="text-xl font-bold text-[#f59e0b]">
                  {(profitLoss.profit_before_tax / profitLoss.total_income * 100).toFixed(1)}%
                </p>
              </div>
              <div className="bg-[#0f172a] p-4 rounded-lg text-center">
                <p className="text-xs text-[#94a3b8] mb-1">Net Profit Margin</p>
                <p className="text-xl font-bold text-green-400">
                  {(profitLoss.profit_after_tax / profitLoss.total_income * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
