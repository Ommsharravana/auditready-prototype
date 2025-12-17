"use client";

import { tdsTracker, formatINR } from "@/data/dummy-data";

export default function TDSPage() {
  const totalPayments = tdsTracker.reduce((sum, t) => sum + t.payments, 0);
  const totalDeducted = tdsTracker.reduce((sum, t) => sum + t.tds_deducted, 0);
  const totalDeposited = tdsTracker.reduce((sum, t) => sum + t.tds_deposited, 0);
  const pendingDeposit = totalDeducted - totalDeposited;
  const nonCompliant = tdsTracker.filter(t => t.status !== "Compliant").length;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">TDS Tracker</h1>
        <p className="text-[#94a3b8]">Section 194C & 194J compliance • FY 2024-25</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <p className="text-sm text-[#94a3b8] mb-1">Total Payments</p>
          <p className="text-2xl font-bold text-[#f59e0b]">{formatINR(totalPayments)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-[#94a3b8] mb-1">TDS Deducted</p>
          <p className="text-2xl font-bold text-blue-400">{formatINR(totalDeducted)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-[#94a3b8] mb-1">TDS Deposited</p>
          <p className="text-2xl font-bold text-green-400">{formatINR(totalDeposited)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-[#94a3b8] mb-1">Non-Compliant</p>
          <p className="text-2xl font-bold text-red-400">{nonCompliant}</p>
          <p className="text-xs text-[#94a3b8] mt-1">parties need action</p>
        </div>
      </div>

      {/* AI TDS Compliance Suggestions */}
      <div className="card mb-8 border-purple-500/30">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">🤖</span>
          <h2 className="text-lg font-semibold">AI Compliance Advisor</h2>
          <span className="badge bg-purple-500/20 text-purple-400 text-xs">Smart Analysis</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-red-500/10 border border-red-500/30">
            <div className="flex items-center gap-3">
              <span className="text-xl">🚨</span>
              <div>
                <p className="text-sm font-medium">Critical: Section 40(a)(ia) Risk</p>
                <p className="text-xs text-[#94a3b8]">Singh Contractors: ₹28L payment without TDS = 30% disallowance (₹8.4L impact)</p>
              </div>
            </div>
            <button className="btn-primary text-xs py-1.5 px-3">Generate Challan</button>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <div className="flex items-center gap-3">
              <span className="text-xl">⏰</span>
              <div>
                <p className="text-sm font-medium">Deadline Alert: 7th Jan 2025</p>
                <p className="text-xs text-[#94a3b8]">₹13,000 TDS pending deposit for Modern Plumbing • Interest accruing @ 1.5%/month</p>
              </div>
            </div>
            <span className="badge badge-warning">3 days left</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <div className="flex items-center gap-3">
              <span className="text-xl">💡</span>
              <div>
                <p className="text-sm font-medium">Auto-detected: Threshold Crossed</p>
                <p className="text-xs text-[#94a3b8]">Sharma Electricals exceeded ₹30,000 single payment limit • TDS mandatory</p>
              </div>
            </div>
            <span className="badge bg-blue-500/20 text-blue-400">₹56,000 due</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-[#334155] flex items-center justify-between">
          <p className="text-xs text-[#94a3b8] flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            AI scanning all 194C/194J transactions in real-time
          </p>
          <button className="text-xs text-[#f59e0b] hover:underline">Generate Form 26Q →</button>
        </div>
      </div>

      {/* Compliance Alerts */}
      {nonCompliant > 0 && (
        <div className="card mb-8 border-red-500/30">
          <h2 className="text-lg font-semibold mb-4 text-red-400">⚠️ Compliance Alerts</h2>
          <div className="space-y-3">
            {tdsTracker.filter(t => t.status !== "Compliant").map((item) => (
              <div
                key={item.party}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  item.status === "TDS Not Deducted"
                    ? "bg-red-500/10 border border-red-500/30"
                    : "bg-amber-500/10 border border-amber-500/30"
                }`}
              >
                <div>
                  <p className="font-medium">{item.party}</p>
                  <p className="text-sm text-[#94a3b8]">
                    Payments: {formatINR(item.payments)} • TDS @ {item.tds_rate}%
                  </p>
                </div>
                <div className="text-right">
                  <span className={`badge ${
                    item.status === "TDS Not Deducted" ? "badge-danger" : "badge-warning"
                  }`}>
                    {item.status}
                  </span>
                  <p className="text-sm mt-2">
                    {item.status === "TDS Not Deducted"
                      ? `Expected: ${formatINR(item.payments * item.tds_rate / 100)}`
                      : `Pending: ${formatINR(item.tds_deducted - item.tds_deposited)}`
                    }
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TDS Details Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">📑 Party-wise TDS Details</h2>
          <div className="flex gap-2">
            <span className="badge badge-success">Compliant: {tdsTracker.filter(t => t.status === "Compliant").length}</span>
            <span className="badge badge-warning">Pending: {tdsTracker.filter(t => t.status === "Pending Deposit").length}</span>
            <span className="badge badge-danger">Not Deducted: {tdsTracker.filter(t => t.status === "TDS Not Deducted").length}</span>
          </div>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Party Name</th>
                <th className="text-right">Payments</th>
                <th className="text-center">TDS Rate</th>
                <th className="text-right">TDS Deducted</th>
                <th className="text-right">TDS Deposited</th>
                <th className="text-center">Status</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {tdsTracker.map((item) => (
                <tr key={item.party}>
                  <td className="font-medium">{item.party}</td>
                  <td className="text-right">{formatINR(item.payments)}</td>
                  <td className="text-center">{item.tds_rate}%</td>
                  <td className="text-right">
                    {item.tds_deducted > 0 ? (
                      formatINR(item.tds_deducted)
                    ) : (
                      <span className="text-red-400">Not Deducted</span>
                    )}
                  </td>
                  <td className="text-right">
                    {item.tds_deposited > 0 ? (
                      <span className="text-green-400">{formatINR(item.tds_deposited)}</span>
                    ) : (
                      <span className="text-[#94a3b8]">—</span>
                    )}
                  </td>
                  <td className="text-center">
                    <span className={`badge ${
                      item.status === "Compliant"
                        ? "badge-success"
                        : item.status === "Pending Deposit"
                        ? "badge-warning"
                        : "badge-danger"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="text-center">
                    {item.status !== "Compliant" && (
                      <button className="text-xs font-medium text-[#f59e0b] hover:underline">
                        {item.status === "TDS Not Deducted" ? "Deduct TDS" : "Deposit Now"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[#0f172a]">
                <td className="font-bold">Total</td>
                <td className="text-right font-bold text-[#f59e0b]">{formatINR(totalPayments)}</td>
                <td></td>
                <td className="text-right font-bold text-blue-400">{formatINR(totalDeducted)}</td>
                <td className="text-right font-bold text-green-400">{formatINR(totalDeposited)}</td>
                <td></td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Pending Summary */}
        {pendingDeposit > 0 && (
          <div className="mt-6 pt-6 border-t border-[#334155]">
            <div className="flex items-center justify-between p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <div>
                <p className="font-semibold">TDS Pending Deposit</p>
                <p className="text-sm text-[#94a3b8]">Due by 7th of next month</p>
              </div>
              <p className="text-xl font-bold text-amber-400">{formatINR(pendingDeposit)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
