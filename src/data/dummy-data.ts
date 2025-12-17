// Dummy data for ABC Construction Pvt Ltd

export const companyInfo = {
  name: "ABC Construction Pvt Ltd",
  financial_year: "2024-25",
  as_of_date: "December 2024",
};

export const projects = [
  {
    id: "PRJ001",
    name: "Highway NH-48 Extension",
    client: "NHAI",
    contract_value: 15_00_00_000,
    costs_incurred: 9_45_00_000,
    revenue_recognized: 10_50_00_000,
    completion_percent: 63,
    status: "In Progress",
    start_date: "Apr 2023",
    expected_end: "Mar 2025",
    retention_money: 52_50_000,
  },
  {
    id: "PRJ002",
    name: "Metro Station Complex - Whitefield",
    client: "BMRCL",
    contract_value: 8_50_00_000,
    costs_incurred: 6_80_00_000,
    revenue_recognized: 7_22_50_000,
    completion_percent: 80,
    status: "In Progress",
    start_date: "Jan 2023",
    expected_end: "Jun 2024",
    retention_money: 36_12_500,
  },
  {
    id: "PRJ003",
    name: "Tech Park Tower B",
    client: "Prestige Group",
    contract_value: 22_00_00_000,
    costs_incurred: 4_40_00_000,
    revenue_recognized: 4_84_00_000,
    completion_percent: 20,
    status: "In Progress",
    start_date: "Sep 2024",
    expected_end: "Dec 2026",
    retention_money: 24_20_000,
  },
  {
    id: "PRJ004",
    name: "Residential Complex - Sarjapur",
    client: "Godrej Properties",
    contract_value: 12_00_00_000,
    costs_incurred: 11_40_00_000,
    revenue_recognized: 12_00_00_000,
    completion_percent: 100,
    status: "Completed",
    start_date: "Mar 2022",
    expected_end: "Nov 2024",
    retention_money: 60_00_000,
  },
];

export const balanceSheet = {
  assets: {
    non_current: {
      property_plant_equipment: 4_25_00_000,
      intangible_assets: 12_50_000,
      deferred_tax_assets: 8_75_000,
      total: 4_46_25_000,
    },
    current: {
      inventories: 2_85_00_000,
      trade_receivables: 6_42_50_000,
      cash_and_equivalents: 1_85_00_000,
      other_current_assets: 95_00_000,
      contract_assets_wip: 3_25_00_000,
      total: 15_32_50_000,
    },
  },
  equity_liabilities: {
    equity: {
      share_capital: 2_00_00_000,
      reserves_surplus: 8_45_00_000,
      total: 10_45_00_000,
    },
    non_current_liabilities: {
      long_term_borrowings: 3_50_00_000,
      deferred_tax_liabilities: 15_00_000,
      total: 3_65_00_000,
    },
    current_liabilities: {
      short_term_borrowings: 1_25_00_000,
      trade_payables: 3_42_50_000,
      other_current_liabilities: 1_01_25_000,
      total: 5_68_75_000,
    },
  },
};

export const profitLoss = {
  revenue_from_operations: 34_56_50_000,
  other_income: 42_50_000,
  total_income: 34_99_00_000,
  expenses: {
    cost_of_materials: 18_45_00_000,
    subcontractor_costs: 8_25_00_000,
    employee_benefits: 2_85_00_000,
    depreciation: 65_00_000,
    finance_costs: 48_00_000,
    other_expenses: 1_95_00_000,
    total: 32_63_00_000,
  },
  profit_before_tax: 2_36_00_000,
  tax_expense: 62_00_000,
  profit_after_tax: 1_74_00_000,
};

export const receivablesAging = [
  { party: "NHAI", total: 2_10_00_000, current: 85_00_000, days_30_60: 65_00_000, days_60_90: 35_00_000, days_90_plus: 25_00_000 },
  { party: "BMRCL", total: 1_85_00_000, current: 1_25_00_000, days_30_60: 45_00_000, days_60_90: 15_00_000, days_90_plus: 0 },
  { party: "Prestige Group", total: 1_22_50_000, current: 1_22_50_000, days_30_60: 0, days_60_90: 0, days_90_plus: 0 },
  { party: "Godrej Properties", total: 95_00_000, current: 45_00_000, days_30_60: 25_00_000, days_60_90: 15_00_000, days_90_plus: 10_00_000 },
  { party: "L&T Infra", total: 30_00_000, current: 0, days_30_60: 0, days_60_90: 12_00_000, days_90_plus: 18_00_000 },
];

export const payablesAging = [
  { party: "Ultratech Cement", total: 85_00_000, current: 65_00_000, days_30_60: 15_00_000, days_60_90: 5_00_000, days_90_plus: 0 },
  { party: "JSW Steel", total: 72_50_000, current: 52_50_000, days_30_60: 20_00_000, days_60_90: 0, days_90_plus: 0 },
  { party: "Kumar & Sons (Sub)", total: 95_00_000, current: 35_00_000, days_30_60: 40_00_000, days_60_90: 12_00_000, days_90_plus: 8_00_000 },
  { party: "Ravi Electricals", total: 45_00_000, current: 45_00_000, days_30_60: 0, days_60_90: 0, days_90_plus: 0 },
  { party: "Modern Plumbing Co", total: 65_00_000, current: 25_00_000, days_30_60: 25_00_000, days_60_90: 10_00_000, days_90_plus: 5_00_000 },
];

export const bankReconciliation = {
  bank_name: "HDFC Bank - Current A/c",
  balance_as_per_books: 1_85_00_000,
  balance_as_per_bank: 1_92_50_000,
  reconciling_items: [
    { description: "Cheque issued to Kumar & Sons - not cleared", type: "add", amount: 12_50_000 },
    { description: "Cheque deposited - not credited", type: "less", amount: 8_00_000 },
    { description: "Bank charges debited - not recorded", type: "less", amount: 2_500 },
    { description: "Interest credited - not recorded", type: "add", amount: 2_47_500 },
  ],
};

export const tdsTracker = [
  { party: "Kumar & Sons", payments: 95_00_000, tds_rate: 1, tds_deducted: 95_000, tds_deposited: 95_000, status: "Compliant" },
  { party: "Ravi Electricals", payments: 45_00_000, tds_rate: 1, tds_deducted: 45_000, tds_deposited: 45_000, status: "Compliant" },
  { party: "Modern Plumbing Co", payments: 65_00_000, tds_rate: 1, tds_deducted: 65_000, tds_deposited: 52_000, status: "Pending Deposit" },
  { party: "Singh Contractors", payments: 28_00_000, tds_rate: 2, tds_deducted: 0, tds_deposited: 0, status: "TDS Not Deducted" },
  { party: "Excel Interiors", payments: 82_00_000, tds_rate: 1, tds_deducted: 82_000, tds_deposited: 82_000, status: "Compliant" },
];

export const dashboardMetrics = {
  total_revenue: 34_56_50_000,
  net_profit: 1_74_00_000,
  profit_margin: 5.03,
  active_projects: 3,
  total_receivables: 6_42_50_000,
  overdue_receivables: 53_00_000,
  cash_position: 1_85_00_000,
  total_wip: 3_25_00_000,
};

// Utility function to format Indian currency
export function formatINR(amount: number): string {
  const absAmount = Math.abs(amount);
  if (absAmount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (absAmount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  } else {
    return `₹${amount.toLocaleString("en-IN")}`;
  }
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
