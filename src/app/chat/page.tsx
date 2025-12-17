"use client";

import { useState } from "react";

// Simulated AI responses based on keywords
const aiResponses: Record<string, string> = {
  cash: `💰 **Current Cash Position (as of today)**

| Account | Balance |
|---------|---------|
| HDFC Current A/c | ₹42.5 L |
| ICICI Current A/c | ₹18.2 L |
| SBI CC A/c | ₹5.8 L |
| **Total Cash** | **₹66.5 L** |

📊 **Upcoming Outflows (Next 7 Days)**
- Salary & Wages: ₹12.0 L (5th)
- Vendor Payments: ₹8.5 L (Due)
- TDS Deposit: ₹1.2 L (7th)

⚠️ **Alert:** After committed payments, you'll have ₹44.8 L remaining. Consider collecting ₹25 L from NHAI (overdue 95 days) to maintain healthy buffer.`,

  tds: `📑 **TDS Compliance Analysis**

✅ **Compliant:** 45 transactions (₹2.4 Cr)
⚠️ **Action Required:** 2 issues found

**Issue 1: Missing TDS Deduction**
- Party: Singh Contractors
- Amount: ₹28 L | Section: 194C @ 2%
- TDS Due: ₹56,000
- Risk: Interest u/s 201(1A) + 30% disallowance u/s 40(a)(ia)

**Issue 2: Pending Deposit**
- Party: Modern Plumbing Co
- TDS Deducted: ₹13,000 | Due: 7th Jan 2025
- Status: Not deposited

🤖 **Recommendation:** Generate challan for ₹69,000 immediately to avoid penalty. Shall I prepare the Form 26Q data?`,

  gst: `📋 **GST Compliance Check - December 2024**

✅ **GSTR-1 Filed:** 10th Dec
✅ **GSTR-3B Filed:** 20th Dec
✅ **ITC Reconciled:** ₹4.2 L claimed, ₹4.1 L matched (98%)

⚠️ **Issues Detected:**

1. **ITC Mismatch:** ₹10,000 claimed but not in GSTR-2B
   - Vendor: Sharma Electricals
   - Invoice: SE/2024/0892
   - Action: Request vendor to file amendment

2. **E-way Bill Expired:** 2 shipments delivered after expiry
   - Risk: ₹10,000 penalty each
   - Action: Regularize with proper documentation

📊 Would you like me to generate the reconciliation report?`,

  receivable: `📅 **Receivables Aging Analysis**

| Aging Bucket | Amount | % |
|-------------|--------|---|
| 0-30 days | ₹45.0 L | 35% |
| 31-60 days | ₹32.0 L | 25% |
| 61-90 days | ₹18.0 L | 14% |
| **>90 days** | **₹33.0 L** | **26%** |

🔴 **High Risk (>90 days):**
| Party | Amount | Days | Last Contact |
|-------|--------|------|--------------|
| NHAI | ₹25.0 L | 95 | Email 15 Dec |
| L&T Infra | ₹18.0 L | 120 | No response |
| Godrej Properties | ₹10.0 L | 92 | Promised 31 Dec |

🤖 **AI Recommendation:**
1. L&T Infra needs legal notice (no response to 2 follow-ups)
2. Consider 50% provision for NHAI if not cleared by Mar 31
3. Follow up Godrej on Dec 31 commitment`,

  audit: `✅ **Audit Preparation Checklist**

**Documentation Status:**
| Item | Status | Action |
|------|--------|--------|
| Trial Balance | ✅ Ready | - |
| Bank Reconciliation | ⚠️ 3 pending | Match Dec entries |
| TDS Reconciliation | ⚠️ Issues | Fix 2 items |
| GST Returns | ✅ Filed | - |
| Fixed Asset Register | ✅ Updated | - |
| Stock Statement | ❌ Missing | Physical count needed |
| Debtors Confirmation | ⚠️ Partial | 5 confirmations pending |

**Risk Areas Identified:**
1. ₹53 L receivables >90 days - provision needed?
2. Related party transactions need disclosure
3. Project WIP valuation pending

🤖 **Next Steps:**
1. Complete bank reco for Dec (3 items)
2. Get 5 debtor confirmations
3. Conduct stock count before Dec 31`,

  project: `🏗️ **Project-wise Profitability**

| Project | Revenue | Cost | Margin |
|---------|---------|------|--------|
| Metro Phase 3 | ₹2.4 Cr | ₹1.9 Cr | **21%** 🟢 |
| Highway NH-48 | ₹1.8 Cr | ₹1.5 Cr | **17%** 🟡 |
| GIFT City | ₹1.2 Cr | ₹1.1 Cr | **8%** 🔴 |
| ONGC Pipeline | ₹85 L | ₹68 L | **20%** 🟢 |

⚠️ **GIFT City Alert:**
- Margin eroding (was 15% in Q2)
- Cause: Labour cost overrun + material price hike
- Action: Renegotiate rate or raise VO

📊 **Overall FY24-25:**
- Total Revenue: ₹6.25 Cr
- Total Margin: ₹1.08 Cr (17.3%)
- Target: 20% | Gap: -2.7%`,

  bank: `🏦 **Bank Reconciliation Status**

**HDFC Current A/c (Dec 2024)**
- Book Balance: ₹42,50,000
- Bank Balance: ₹43,25,000
- Difference: ₹75,000

**Unmatched Items:**
| Type | Count | Amount |
|------|-------|--------|
| Cheques Issued Not Cleared | 3 | ₹62,000 |
| Direct Credits Unrecorded | 2 | ₹1,37,000 |

🤖 **AI Suggestions:**
1. Cheque #4521 (₹25,000) - 45 days old, likely stale. Confirm with vendor.
2. Credit ₹85,000 on Dec 22 - Matches expected payment from L&T. Record as receipt.
3. Credit ₹52,000 on Dec 24 - Unidentified. Check with bank for details.

Would you like me to auto-match and create journal entries?`,

  anomaly: `🔍 **Anomaly Detection Report**

⚠️ **3 Unusual Transactions Flagged:**

**1. Duplicate Payment (High Confidence: 92%)**
- Vendor: Sharma Electricals
- Amount: ₹1,25,000 (paid twice on Dec 15 & Dec 18)
- Action: Confirm with vendor, recover if duplicate

**2. Unusual Amount (Medium Confidence: 78%)**
- Expense: Office Supplies
- Amount: ₹48,000 (avg is ₹8,000/month)
- Possibility: Year-end bulk purchase or error

**3. Weekend Transaction (Low Confidence: 45%)**
- Type: RTGS Payment
- Amount: ₹3,50,000 on Sunday
- Note: May be scheduled payment, verify authorization

🤖 **Learning:** Based on your patterns, I'll alert you to transactions >3x historical average.`,
};

const getAIResponse = (input: string): string => {
  const lower = input.toLowerCase();

  if (lower.includes("cash") || lower.includes("balance") || lower.includes("money")) {
    return aiResponses.cash;
  }
  if (lower.includes("tds") || lower.includes("194") || lower.includes("deduction")) {
    return aiResponses.tds;
  }
  if (lower.includes("gst") || lower.includes("itc") || lower.includes("gstr")) {
    return aiResponses.gst;
  }
  if (lower.includes("receivable") || lower.includes("overdue") || lower.includes("debtor") || lower.includes("aging")) {
    return aiResponses.receivable;
  }
  if (lower.includes("audit") || lower.includes("checklist") || lower.includes("preparation")) {
    return aiResponses.audit;
  }
  if (lower.includes("project") || lower.includes("profitability") || lower.includes("margin")) {
    return aiResponses.project;
  }
  if (lower.includes("bank") || lower.includes("reco") || lower.includes("reconciliation") || lower.includes("match")) {
    return aiResponses.bank;
  }
  if (lower.includes("anomaly") || lower.includes("unusual") || lower.includes("suspicious") || lower.includes("duplicate")) {
    return aiResponses.anomaly;
  }

  return `🤖 I understand you're asking about "${input}".

In the full version, I would:
1. Query your Tally/accounting data
2. Analyze patterns and trends
3. Cross-reference with compliance rules
4. Provide actionable insights

**Try asking about:**
- Cash position
- TDS compliance
- GST status
- Receivables aging
- Project profitability
- Bank reconciliation
- Audit preparation

I'm designed to help accountants prepare for audits faster! 📊`;
};

const sampleConversations = [
  {
    role: "user",
    message: "What's our TDS compliance status?",
  },
  {
    role: "assistant",
    message: aiResponses.tds,
  },
  {
    role: "user",
    message: "Show me receivables overdue more than 90 days",
  },
  {
    role: "assistant",
    message: aiResponses.receivable,
  },
];

export default function ChatPage() {
  const [messages, setMessages] = useState(sampleConversations);
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { role: "user", message: input }]);

    // Simulate AI response with context-aware replies
    const userQuery = input;
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        message: getAIResponse(userQuery)
      }]);
    }, 800);

    setInput("");
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-[#334155]">
        <h1 className="text-2xl font-bold">AI Assistant</h1>
        <p className="text-[#94a3b8]">Ask questions about your financial data</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-auto p-6 space-y-6">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-2xl rounded-lg p-4 ${
                msg.role === "user"
                  ? "bg-[#f59e0b] text-black"
                  : "bg-[#1e293b] border border-[#334155]"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🤖</span>
                  <span className="text-sm font-medium text-[#f59e0b]">AuditReady AI</span>
                </div>
              )}
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {msg.message}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-3 border-t border-[#334155]">
        <div className="flex gap-2 flex-wrap">
          <button
            className="text-xs px-3 py-1.5 bg-[#1e293b] border border-[#334155] rounded-full hover:border-[#f59e0b] transition-colors"
            onClick={() => setInput("What's my cash position?")}
          >
            💰 Cash Position
          </button>
          <button
            className="text-xs px-3 py-1.5 bg-[#1e293b] border border-[#334155] rounded-full hover:border-[#f59e0b] transition-colors"
            onClick={() => setInput("Show project-wise profitability")}
          >
            📊 Project P&L
          </button>
          <button
            className="text-xs px-3 py-1.5 bg-[#1e293b] border border-[#334155] rounded-full hover:border-[#f59e0b] transition-colors"
            onClick={() => setInput("Any GST compliance issues?")}
          >
            📋 GST Check
          </button>
          <button
            className="text-xs px-3 py-1.5 bg-[#1e293b] border border-[#334155] rounded-full hover:border-[#f59e0b] transition-colors"
            onClick={() => setInput("Prepare audit checklist")}
          >
            ✅ Audit Prep
          </button>
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-6 border-t border-[#334155]">
        <div className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your financial data..."
            className="flex-1 bg-[#0f172a] border border-[#334155] rounded-lg px-4 py-3 text-white placeholder-[#94a3b8] focus:outline-none focus:border-[#f59e0b] transition-colors"
          />
          <button
            type="submit"
            className="btn-primary px-6"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
