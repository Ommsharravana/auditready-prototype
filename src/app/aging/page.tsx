"use client";

import { receivablesAging, payablesAging, formatINR } from "@/data/dummy-data";

export default function AgingPage() {
  const totalReceivables = receivablesAging.reduce((sum, r) => sum + r.total, 0);
  const totalOverdue90 = receivablesAging.reduce((sum, r) => sum + r.days_90_plus, 0);
  const totalPayables = payablesAging.reduce((sum, p) => sum + p.total, 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Aging Analysis</h1>
        <p className="text-[#94a3b8]">Receivables & Payables aging breakdown</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <p className="text-sm text-[#94a3b8] mb-1">Total Receivables</p>
          <p className="text-2xl font-bold text-[#f59e0b]">{formatINR(totalReceivables)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-[#94a3b8] mb-1">Overdue (90+ Days)</p>
          <p className="text-2xl font-bold text-red-400">{formatINR(totalOverdue90)}</p>
          <p className="text-xs text-[#94a3b8] mt-1">
            {((totalOverdue90 / totalReceivables) * 100).toFixed(1)}% of total
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-[#94a3b8] mb-1">Total Payables</p>
          <p className="text-2xl font-bold text-amber-300">{formatINR(totalPayables)}</p>
        </div>
      </div>

      {/* Receivables Aging */}
      <div className="card mb-8">
        <h2 className="text-lg font-semibold mb-4">📥 Receivables Aging</h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Party Name</th>
                <th className="text-right">Total</th>
                <th className="text-right">Current</th>
                <th className="text-right">30-60 Days</th>
                <th className="text-right">60-90 Days</th>
                <th className="text-right">90+ Days</th>
              </tr>
            </thead>
            <tbody>
              {receivablesAging.map((item) => (
                <tr key={item.party}>
                  <td className="font-medium">{item.party}</td>
                  <td className="text-right font-semibold text-[#f59e0b]">{formatINR(item.total)}</td>
                  <td className="text-right text-green-400">{formatINR(item.current)}</td>
                  <td className="text-right text-amber-300">{formatINR(item.days_30_60)}</td>
                  <td className="text-right text-orange-400">{formatINR(item.days_60_90)}</td>
                  <td className={`text-right font-medium ${item.days_90_plus > 0 ? 'text-red-400' : ''}`}>
                    {formatINR(item.days_90_plus)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[#0f172a]">
                <td className="font-bold">Total</td>
                <td className="text-right font-bold text-[#f59e0b]">{formatINR(totalReceivables)}</td>
                <td className="text-right font-semibold text-green-400">
                  {formatINR(receivablesAging.reduce((sum, r) => sum + r.current, 0))}
                </td>
                <td className="text-right font-semibold text-amber-300">
                  {formatINR(receivablesAging.reduce((sum, r) => sum + r.days_30_60, 0))}
                </td>
                <td className="text-right font-semibold text-orange-400">
                  {formatINR(receivablesAging.reduce((sum, r) => sum + r.days_60_90, 0))}
                </td>
                <td className="text-right font-bold text-red-400">
                  {formatINR(totalOverdue90)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Payables Aging */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">📤 Payables Aging</h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Party Name</th>
                <th className="text-right">Total</th>
                <th className="text-right">Current</th>
                <th className="text-right">30-60 Days</th>
                <th className="text-right">60-90 Days</th>
                <th className="text-right">90+ Days</th>
              </tr>
            </thead>
            <tbody>
              {payablesAging.map((item) => (
                <tr key={item.party}>
                  <td className="font-medium">{item.party}</td>
                  <td className="text-right font-semibold text-[#f59e0b]">{formatINR(item.total)}</td>
                  <td className="text-right text-green-400">{formatINR(item.current)}</td>
                  <td className="text-right text-amber-300">{formatINR(item.days_30_60)}</td>
                  <td className="text-right text-orange-400">{formatINR(item.days_60_90)}</td>
                  <td className={`text-right font-medium ${item.days_90_plus > 0 ? 'text-red-400' : ''}`}>
                    {formatINR(item.days_90_plus)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[#0f172a]">
                <td className="font-bold">Total</td>
                <td className="text-right font-bold text-[#f59e0b]">{formatINR(totalPayables)}</td>
                <td className="text-right font-semibold text-green-400">
                  {formatINR(payablesAging.reduce((sum, p) => sum + p.current, 0))}
                </td>
                <td className="text-right font-semibold text-amber-300">
                  {formatINR(payablesAging.reduce((sum, p) => sum + p.days_30_60, 0))}
                </td>
                <td className="text-right font-semibold text-orange-400">
                  {formatINR(payablesAging.reduce((sum, p) => sum + p.days_60_90, 0))}
                </td>
                <td className="text-right font-bold text-red-400">
                  {formatINR(payablesAging.reduce((sum, p) => sum + p.days_90_plus, 0))}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
