import {
  ShoppingCart, Utensils, Briefcase, Car, Tv, Database, ArrowUp,
} from "lucide-react";

export const NAV_ITEMS = ["Dashboard", "Transactions", "Reports", "About", "Contact"];

export const RECENT_TRANSACTIONS = [
  { id: 1, title: "Whole Foods Market", category: "Groceries", time: "2h ago", amount: -142.30, icon: ShoppingCart },
  { id: 2, title: "The Blue Bistro", category: "Dining", time: "Yesterday", amount: -64.00, icon: Utensils },
  { id: 3, title: "TechCorp Salary", category: "Income", time: "2 days ago", amount: 4100.00, icon: Briefcase },
  { id: 4, title: "Tesla Supercharge", category: "Transport", time: "3 days ago", amount: -22.50, icon: Car },
  { id: 5, title: "Netflix Subscription", category: "Entertainment", time: "4 days ago", amount: -15.99, icon: Tv },
];

export const SPENDING_CATEGORY = [
  { name: "Housing", value: 1500.0, color: "#0f766e" },
  { name: "Food & Dining", value: 820.0, color: "#5eead4" },
  { name: "Transport", value: 450.0, color: "#134e4a" },
  { name: "Other", value: 680.8, color: "#cbd5e1" },
];

export const INCOME_VS_EXPENSE = [
  { month: "OCT", income: 6200, expense: 3900 },
  { month: "NOV", income: 6800, expense: 4100 },
  { month: "DEC", income: 7100, expense: 5200 },
  { month: "JAN", income: 7600, expense: 3600 },
  { month: "FEB", income: 7900, expense: 3300 },
  { month: "MAR", income: 8200, expense: 3450 },
];

export const MONTHLY_SPENDING = [
  { month: "JAN", spending: 2900 }, { month: "FEB", spending: 3200 },
  { month: "MAR", spending: 2750 }, { month: "APR", spending: 3400 },
  { month: "MAY", spending: 3100 }, { month: "JUN", spending: 3600 },
  { month: "JUL", spending: 3450 }, { month: "AUG", spending: 3050 },
];

export const CATEGORY_WISE_EXPENSES = [
  { name: "Housing", value: 45, color: "#0f766e" },
  { name: "Groceries", value: 30, color: "#5eead4" },
  { name: "Transport", value: 15, color: "#99f6e4" },
  { name: "Others", value: 10, color: "#cbd5e1" },
];

export const TRANSACTION_HISTORY = [
  { date: "May 12, 2024", title: "Whole Foods Market", category: "GROCERIES", amount: -142.50, icon: ShoppingCart },
  { date: "May 11, 2024", title: "Client Payment - Project X", category: "FREELANCE", amount: 2450.00, icon: Briefcase },
  { date: "May 10, 2024", title: "Monthly Rent", category: "HOUSING", amount: -1800.00, icon: Database },
  { date: "May 08, 2024", title: "Apple Store - Software Sub", category: "TECHNOLOGY", amount: -14.99, icon: Tv },
  { date: "May 05, 2024", title: "Stock Dividends", category: "INVESTMENT", amount: 322.15, icon: ArrowUp },
];

export const CATEGORY_BADGE_COLOR = {
  GROCERIES: "bg-teal-50 text-teal-700",
  FREELANCE: "bg-emerald-50 text-emerald-700",
  HOUSING: "bg-amber-50 text-amber-700",
  TECHNOLOGY: "bg-sky-50 text-sky-700",
  INVESTMENT: "bg-violet-50 text-violet-700",
};

export const money = (n) =>
  `${n < 0 ? "-" : "+"}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
