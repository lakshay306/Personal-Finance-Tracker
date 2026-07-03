import React from "react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { FileText, ArrowUp, ArrowDown, Plus } from "lucide-react";
import Card from "./Card";
import { RECENT_TRANSACTIONS, SPENDING_CATEGORY, INCOME_VS_EXPENSE, money } from "../data/constants";

export default function Dashboard({ goAdd }) {
  return (
    <div className="mx-auto max-w-6xl space-y-5 px-6 py-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Card>
          <div className="flex items-start justify-between">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400">TOTAL BALANCE</p>
            <FileText className="h-4 w-4 text-teal-600" />
          </div>
          <p className="mt-2 text-[26px] font-bold text-slate-900">$42,560.12</p>
          <p className="mt-1 flex items-center gap-1 text-[12.5px] font-medium text-teal-600">
            <ArrowUp className="h-3.5 w-3.5" /> +2.4% vs last month
          </p>
        </Card>
        <Card>
          <div className="flex items-start justify-between">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400">MONTHLY INCOME</p>
            <ArrowDown className="h-4 w-4 text-teal-600" />
          </div>
          <p className="mt-2 text-[26px] font-bold text-slate-900">$8,200.00</p>
          <p className="mt-1 text-[12.5px] font-medium text-slate-400">On track for target</p>
        </Card>
        <Card>
          <div className="flex items-start justify-between">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400">MONTHLY EXPENSES</p>
            <ArrowUp className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 text-[26px] font-bold text-slate-900">$3,450.80</p>
          <p className="mt-1 text-[12.5px] font-medium text-rose-500">12% lower than last month</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-slate-900">Recent Transactions</h3>
            <button className="text-[12.5px] font-medium text-teal-700 hover:underline">See all</button>
          </div>
          <div className="divide-y divide-slate-100">
            {RECENT_TRANSACTIONS.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-medium text-slate-800">{t.title}</p>
                      <p className="text-[12px] text-slate-400">{t.category} • {t.time}</p>
                    </div>
                  </div>
                  <p className={`text-[13.5px] font-semibold ${t.amount < 0 ? "text-rose-500" : "text-teal-600"}`}>
                    {money(t.amount)}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-slate-900">Spending by Category</h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">THIS MONTH</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative h-40 w-40 shrink-0">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={SPENDING_CATEGORY}
                    dataKey="value"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {SPENDING_CATEGORY.map((c, i) => <Cell key={i} fill={c.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="text-[13px] font-medium text-slate-500">Expenses</span>
              </div>
            </div>
            <div className="flex-1 space-y-2.5">
              {SPENDING_CATEGORY.slice(0, 3).map((c) => (
                <div key={c.name} className="flex items-center justify-between text-[13px]">
                  <span className="flex items-center gap-2 text-slate-500">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </span>
                  <span className="font-medium text-slate-800">${c.value.toFixed(2)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[13px]">
                <span className="font-semibold text-slate-800">Total</span>
                <span className="font-semibold text-slate-900">$3,450.80</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-slate-900">Income vs Expenses</h3>
          <div className="flex items-center gap-4 text-[12px] text-slate-500">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-teal-600" />Income</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400" />Expenses</span>
          </div>
        </div>
        <div className="h-56">
          <ResponsiveContainer>
            <AreaChart data={INCOME_VS_EXPENSE} margin={{ left: -20, top: 10 }}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f766e" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#0f766e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="income" stroke="#0f766e" strokeWidth={2} fill="url(#incomeGrad)" />
              <Area type="monotone" dataKey="expense" stroke="#fb7185" strokeWidth={2} fill="none" strokeDasharray="4 3" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <button
        onClick={goAdd}
        className="fixed bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg hover:bg-teal-800"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}
