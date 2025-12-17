"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/projects", label: "Projects", icon: "🏗️" },
  { href: "/balance-sheet", label: "Balance Sheet", icon: "📋" },
  { href: "/profit-loss", label: "Profit & Loss", icon: "💰" },
  { href: "/aging", label: "Aging Analysis", icon: "📅" },
  { href: "/bank-reco", label: "Bank Reco", icon: "🏦" },
  { href: "/tds", label: "TDS Tracker", icon: "📑" },
  { href: "/chat", label: "AI Chat", icon: "🤖" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 min-h-screen bg-[#1e293b] border-r border-[#334155] flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-[#334155]">
        <h1 className="text-xl font-bold">
          <span className="text-[#f59e0b]">Audit</span>Ready
        </h1>
        <p className="text-xs text-[#94a3b8] mt-1">AI-Powered Accounting</p>
      </div>

      {/* Company Info */}
      <div className="p-4 border-b border-[#334155]">
        <p className="text-sm font-medium">ABC Construction Pvt Ltd</p>
        <p className="text-xs text-[#94a3b8]">FY 2024-25</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-[#f59e0b]/20 text-[#f59e0b] border-l-4 border-[#f59e0b]"
                      : "text-[#94a3b8] hover:bg-[#334155] hover:text-white"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#334155]">
        <div className="card-hover cursor-pointer p-3 rounded-lg bg-[#0f172a]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#f59e0b] rounded-full flex items-center justify-center text-black font-bold text-sm">
              A
            </div>
            <div>
              <p className="text-sm font-medium">Accountant</p>
              <p className="text-xs text-[#94a3b8]">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
