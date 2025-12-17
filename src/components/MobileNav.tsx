"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const quickNavItems = [
  { href: "/", label: "Home", icon: "📊" },
  { href: "/projects", label: "Projects", icon: "🏗️" },
  { href: "/chat", label: "AI", icon: "🤖" },
  { href: "/bank-reco", label: "Bank", icon: "🏦" },
];

const allNavItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/projects", label: "Projects", icon: "🏗️" },
  { href: "/balance-sheet", label: "Balance Sheet", icon: "📋" },
  { href: "/profit-loss", label: "Profit & Loss", icon: "💰" },
  { href: "/aging", label: "Aging Analysis", icon: "📅" },
  { href: "/bank-reco", label: "Bank Reco", icon: "🏦" },
  { href: "/tds", label: "TDS Tracker", icon: "📑" },
  { href: "/chat", label: "AI Chat", icon: "🤖" },
];

export default function MobileNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Bottom Navigation Bar - Mobile Only */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#1e293b] border-t border-[#334155] safe-area-bottom">
        <div className="flex items-center justify-around h-16">
          {quickNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center flex-1 h-full min-w-[64px] transition-colors ${
                  isActive ? "text-[#f59e0b]" : "text-[#94a3b8]"
                }`}
              >
                <span className="text-xl mb-0.5">{item.icon}</span>
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}

          {/* Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex flex-col items-center justify-center flex-1 h-full min-w-[64px] text-[#94a3b8]"
            aria-label="Open menu"
          >
            <span className="text-xl mb-0.5">☰</span>
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>

      {/* Slide-out Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Slide-out Menu */}
      <div
        className={`fixed top-0 right-0 z-50 lg:hidden h-full w-72 bg-[#1e293b] transform transition-transform duration-300 ease-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#334155]">
          <div>
            <h2 className="text-lg font-bold">
              <span className="text-[#f59e0b]">Audit</span>Ready
            </h2>
            <p className="text-xs text-[#94a3b8]">AI-Powered Accounting</p>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-10 h-10 flex items-center justify-center text-[#94a3b8] hover:text-white rounded-lg hover:bg-[#334155]"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* Company Info */}
        <div className="p-4 border-b border-[#334155]">
          <p className="text-sm font-medium">ABC Construction Pvt Ltd</p>
          <p className="text-xs text-[#94a3b8]">FY 2024-25</p>
        </div>

        {/* Full Navigation */}
        <nav className="p-4 overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
          <ul className="space-y-1">
            {allNavItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-lg transition-all ${
                      isActive
                        ? "bg-[#f59e0b]/20 text-[#f59e0b]"
                        : "text-[#94a3b8] active:bg-[#334155]"
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#334155] bg-[#1e293b] safe-area-bottom">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#0f172a]">
            <div className="w-10 h-10 bg-[#f59e0b] rounded-full flex items-center justify-center text-black font-bold">
              A
            </div>
            <div>
              <p className="text-sm font-medium">Accountant</p>
              <p className="text-xs text-[#94a3b8]">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
