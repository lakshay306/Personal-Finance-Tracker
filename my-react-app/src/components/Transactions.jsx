import React from "react";
import { Search, Plus, Download, Calendar, ArrowLeft, ArrowRight } from "lucide-react";
import Card from "./Card";
import { TRANSACTION_HISTORY, CATEGORY_BADGE_COLOR, money } from "../data/constants";

export default function Transactions({ goAdd }) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-bold text-slate-900">Transaction History</h2>
          <p className="text-[13px] text-slate-400">Manage and track your financial activities across all accounts.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={goAdd} className="flex items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-[13px] font-semibold text-white hover:bg-teal-800">
            <Plus className="h-4 w-4" /> Add Transaction
          </button>
          <button className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50">
            <Download className="h-4 w-4" /> Export
          </button>
        </div>
      </div>

      <Card className="mb-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-400">SEARCH TITLE</label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input placeholder="Filter by name..." className="w-full rounded-lg border border-slate-200 py-2 pl-8 pr-2 text-[13px] text-slate-600 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-400">TYPE</label>
            <select className="w-full rounded-lg border border-slate-200 px-2 py-2 text-[13px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-teal-600">
              <option>All Types</option><option>Expense</option><option>Income</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-400">CATEGORY</label>
            <select className="w-full rounded-lg border border-slate-200 px-2 py-2 text-[13px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-teal-600">
              <option>All Categories</option><option>Groceries</option><option>Housing</option><option>Freelance</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-400">DATE RANGE</label>
            <div className="relative">
              <Calendar className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input readOnly value="Last 30 Days" className="w-full rounded-lg border border-slate-200 py-2 pl-8 pr-2 text-[13px] text-slate-600 focus:outline-none" />
            </div>
          </div>
        </div>
      </Card>

      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wide text-slate-400">
              <th className="px-5 py-3">DATE</th>
              <th className="px-5 py-3">TITLE</th>
              <th className="px-5 py-3">CATEGORY</th>
              <th className="px-5 py-3">AMOUNT</th>
              <th className="px-5 py-3">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {TRANSACTION_HISTORY.map((t, i) => {
              const Icon = t.icon;
              return (
                <tr key={i} className="border-b border-slate-50 last:border-0">
                  <td className="px-5 py-4 text-[13px] text-slate-500">{t.date}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-50 text-teal-700">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-[13.5px] font-medium text-slate-800">{t.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${CATEGORY_BADGE_COLOR[t.category]}`}>
                      {t.category}
                    </span>
                  </td>
                  <td className={`px-5 py-4 text-[13.5px] font-semibold ${t.amount < 0 ? "text-rose-500" : "text-teal-600"}`}>
                    {money(t.amount)}
                  </td>
                  <td className="px-5 py-4">
                    <button className="text-[12.5px] font-medium text-teal-700 hover:underline">View</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-5 py-4">
          <p className="text-[12.5px] text-slate-400">Showing 1-10 of 452 transactions</p>
          <div className="flex items-center gap-1.5">
            <button className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-400 hover:bg-slate-50">
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            {[1, 2, 3].map((n) => (
              <button key={n} className={`flex h-7 w-7 items-center justify-center rounded-md text-[12.5px] font-medium ${n === 1 ? "bg-teal-700 text-white" : "text-slate-500 hover:bg-slate-50"}`}>
                {n}
              </button>
            ))}
            <span className="px-1 text-slate-400">…</span>
            <button className="flex h-7 w-7 items-center justify-center rounded-md text-[12.5px] font-medium text-slate-500 hover:bg-slate-50">45</button>
            <button className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-400 hover:bg-slate-50">
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
