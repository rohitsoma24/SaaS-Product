// API & Models
export const CLAUDE_MODEL = "claude-sonnet-4-20250514";

// GST & Tax
export const GST_RATES = [0, 5, 12, 18, 28];

// Currency options
export const CURRENCIES = ["₹ INR", "$ USD", "€ EUR", "£ GBP"];

// Sample invoices for dashboard
export const SAMPLE_INV = [
  { id: "INV-001", client: "Acme Corp",       amount: "₹1,41,600", date: "2026-03-28", status: "paid" },
  { id: "INV-002", client: "Veritas Labs",     amount: "₹1,00,890", date: "2026-04-01", status: "pending" },
  { id: "INV-003", client: "NovaTech",         amount: "₹2,47,800", date: "2026-04-05", status: "draft" },
  { id: "INV-004", client: "BlueStar Media",   amount: "₹70,800",   date: "2026-03-15", status: "paid" },
];

// Navigation menu
export const NAV = [
  { id: "dashboard", icon: "◈", label: "Dashboard" },
  { id: "generator", icon: "✦", label: "Generator" },
  { id: "clients",   icon: "◎", label: "Clients"   },
  { id: "settings",  icon: "⊙", label: "Settings"  },
];
