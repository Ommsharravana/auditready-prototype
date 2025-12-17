"use client";

import { useRouter } from "next/navigation";
import { dashboardMetrics, projects, formatINR, formatPercent } from "@/data/dummy-data";

export default function Dashboard() {
  const router = useRouter();

  const metrics = [
    { label: "Total Revenue", value: formatINR(dashboardMetrics.total_revenue), icon: "💰" },
    { label: "Net Profit", value: formatINR(dashboardMetrics.net_profit), subtext: `${formatPercent(dashboardMetrics.profit_margin)} margin`, icon: "📈" },
    { label: "Active Projects", value: dashboardMetrics.active_projects.toString(), icon: "🏗️" },
    { label: "Cash Position", value: formatINR(dashboardMetrics.cash_position), icon: "🏦" },
  ];

  const alerts = [
    { type: "warning", message: "₹53L overdue receivables (90+ days)", action: "View Aging", href: "/aging" },
    { type: "danger", message: "TDS not deducted for Singh Contractors", action: "Fix Now", href: "/tds" },
    { type: "info", message: "Bank reconciliation pending for Dec", action: "Reconcile", href: "/bank-reco" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-[#94a3b8]">ABC Construction Pvt Ltd • FY 2024-25 • As of December 2024</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => (
          <div key={metric.label} className="card card-hover">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[#94a3b8] text-sm mb-1">{metric.label}</p>
                <p className="text-2xl font-bold text-[#f59e0b]">{metric.value}</p>
                {metric.subtext && (
                  <p className="text-xs text-[#94a3b8] mt-1">{metric.subtext}</p>
                )}
              </div>
              <span className="text-2xl">{metric.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Anomaly Detection Panel */}
      <div className="card mb-8 border-purple-500/30">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">🤖</span>
          <h2 className="text-lg font-semibold">AI Anomaly Detection</h2>
          <span className="badge bg-purple-500/20 text-purple-400 text-xs">Live Monitoring</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-red-500/10 border border-red-500/30">
            <div className="flex items-center gap-3">
              <span className="text-xl">🔴</span>
              <div>
                <p className="text-sm font-medium">Duplicate Payment Detected</p>
                <p className="text-xs text-[#94a3b8]">Sharma Electricals: ₹1.25L paid twice (Dec 15 & Dec 18)</p>
              </div>
            </div>
            <span className="badge badge-danger">92% confidence</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <div className="flex items-center gap-3">
              <span className="text-xl">🟡</span>
              <div>
                <p className="text-sm font-medium">Unusual Expense Spike</p>
                <p className="text-xs text-[#94a3b8]">Office Supplies: ₹48,000 (6x normal monthly average)</p>
              </div>
            </div>
            <span className="badge badge-warning">78% confidence</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <div className="flex items-center gap-3">
              <span className="text-xl">🔵</span>
              <div>
                <p className="text-sm font-medium">Weekend RTGS Transaction</p>
                <p className="text-xs text-[#94a3b8]">₹3.5L transfer on Sunday - verify authorization</p>
              </div>
            </div>
            <span className="badge bg-blue-500/20 text-blue-400">45% confidence</span>
          </div>
        </div>
        <p className="text-xs text-[#94a3b8] mt-4 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          AI continuously learning from your transaction patterns
        </p>
      </div>

      <div className="card mb-8">
        <h2 className="text-lg font-semibold mb-4">⚠️ Action Required</h2>
        <div className="space-y-3">
          {alerts.map((alert, i) => (
            <div
              key={i}
              className={`flex items-center justify-between p-3 rounded-lg ${
                alert.type === "danger"
                  ? "bg-red-500/10 border border-red-500/30"
                  : alert.type === "warning"
                  ? "bg-amber-500/10 border border-amber-500/30"
                  : "bg-blue-500/10 border border-blue-500/30"
              }`}
            >
              <span className="text-sm">{alert.message}</span>
              <button
                onClick={() => router.push(alert.href)}
                className="text-xs font-medium text-[#f59e0b] hover:underline cursor-pointer"
              >
                {alert.action}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">📊 Active Projects</h2>
          <span className="text-sm text-[#94a3b8]">{projects.length} projects</span>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Client</th>
                <th>Contract Value</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <div>
                      <p className="font-medium">{project.name}</p>
                      <p className="text-xs text-[#94a3b8]">{project.id}</p>
                    </div>
                  </td>
                  <td>{project.client}</td>
                  <td>{formatINR(project.contract_value)}</td>
                  <td>
                    <div className="w-32">
                      <div className="flex justify-between text-xs mb-1">
                        <span>{project.completion_percent}%</span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${project.completion_percent}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        project.status === "Completed"
                          ? "badge-success"
                          : "badge-warning"
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
