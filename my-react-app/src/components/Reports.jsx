import React from "react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar,
} from "recharts";
import { Calendar, Download } from "lucide-react";
import Card from "./Card";
import { MONTHLY_SPENDING, CATEGORY_WISE_EXPENSES, INCOME_VS_EXPENSE } from "../data/constants";

export default function Reports() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-bold text-slate-900">Financial Performance</h2>
          <p className="text-[13px] text-slate-400">Review your detailed spending patterns and income trends.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50">
            <Calendar className="h-4 w-4" /> Last 12 Months
          </button>
          <button className="flex items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-[13px] font-semibold text-white hover:bg-teal-800">
            <Download className="h-4 w-4" /> Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-slate-900">Monthly Spending Summary</h3>
            <span className="flex items-center gap-1.5 text-[12px] text-slate-500">
              <span className="h-2 w-2 rounded-full bg-teal-600" /> Spending
            </span>
          </div>
          <div className="h-52">
            <ResponsiveContainer>
              <BarChart data={MONTHLY_SPENDING}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="spending" fill="#0f766e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="mb-2 text-[15px] font-semibold text-slate-900">Category-wise Expenses</h3>
          <div className="flex items-center gap-6">
            <div className="relative h-36 w-36 shrink-0">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={CATEGORY_WISE_EXPENSES} dataKey="value" innerRadius={48} outerRadius={68} paddingAngle={2} stroke="none">
                    {CATEGORY_WISE_EXPENSES.map((c, i) => <Cell key={i} fill={c.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[11px] text-slate-400">Total</span>
                <span className="text-[14px] font-bold text-slate-800">$12,480</span>
              </div>
            </div>
            <div className="flex-1 space-y-2 text-[13px]">
              {CATEGORY_WISE_EXPENSES.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}
                  </span>
                  <span className="font-medium text-slate-800">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-slate-900">Income vs Expense Over Time</h3>
            <div className="flex items-center gap-4 text-[12px] text-slate-500">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-teal-600" />Income</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400" />Expense</span>
            </div>
          </div>
          <div className="h-60">
            <ResponsiveContainer>
              <AreaChart data={INCOME_VS_EXPENSE} margin={{ left: -20, top: 10 }}>
                <defs>
                  <linearGradient id="incomeGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f766e" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#0f766e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenseGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb7185" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#fb7185" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="income" stroke="#0f766e" strokeWidth={2} fill="url(#incomeGrad2)" />
                <Area type="monotone" dataKey="expense" stroke="#fb7185" strokeWidth={2} fill="url(#expenseGrad2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
