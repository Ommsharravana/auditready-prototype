"use client";

import { projects, formatINR } from "@/data/dummy-data";

export default function ProjectsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Projects</h1>
        <p className="text-[#94a3b8]">Project-wise financials and completion status</p>
      </div>

      <div className="grid gap-6">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              {/* Project Header */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-lg font-semibold">{project.name}</h2>
                  <span
                    className={`badge ${
                      project.status === "Completed"
                        ? "badge-success"
                        : "badge-warning"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-[#94a3b8] mb-4">
                  {project.id} • {project.client} • {project.start_date} to {project.expected_end}
                </p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Completion</span>
                    <span className="text-[#f59e0b] font-medium">{project.completion_percent}%</span>
                  </div>
                  <div className="progress-bar h-3">
                    <div
                      className="progress-fill"
                      style={{ width: `${project.completion_percent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Financial Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:w-2/3">
                <div className="bg-[#0f172a] p-4 rounded-lg">
                  <p className="text-xs text-[#94a3b8] mb-1">Contract Value</p>
                  <p className="text-lg font-bold text-[#f59e0b]">{formatINR(project.contract_value)}</p>
                </div>
                <div className="bg-[#0f172a] p-4 rounded-lg">
                  <p className="text-xs text-[#94a3b8] mb-1">Costs Incurred</p>
                  <p className="text-lg font-bold">{formatINR(project.costs_incurred)}</p>
                </div>
                <div className="bg-[#0f172a] p-4 rounded-lg">
                  <p className="text-xs text-[#94a3b8] mb-1">Revenue Recognized</p>
                  <p className="text-lg font-bold text-green-400">{formatINR(project.revenue_recognized)}</p>
                </div>
                <div className="bg-[#0f172a] p-4 rounded-lg">
                  <p className="text-xs text-[#94a3b8] mb-1">Retention Money</p>
                  <p className="text-lg font-bold text-amber-300">{formatINR(project.retention_money)}</p>
                </div>
              </div>
            </div>

            {/* Project P&L Summary */}
            <div className="mt-6 pt-6 border-t border-[#334155]">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-[#94a3b8] mb-1">Gross Margin</p>
                  <p className="font-semibold text-green-400">
                    {formatINR(project.revenue_recognized - project.costs_incurred)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8] mb-1">Margin %</p>
                  <p className="font-semibold">
                    {((project.revenue_recognized - project.costs_incurred) / project.revenue_recognized * 100).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8] mb-1">Unbilled Revenue</p>
                  <p className="font-semibold text-amber-300">
                    {formatINR(project.contract_value * (project.completion_percent / 100) - project.revenue_recognized)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
