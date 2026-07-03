import React, { useState } from "react";
import { FileText, ChevronDown } from "lucide-react";
import Card from "./Card";

export default function AddTransaction({ goBack }) {
  const [type, setType] = useState("Expense");

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Card className="p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-[18px] font-bold text-slate-900">New Transaction</h2>
            <p className="text-[12.5px] text-slate-400">Log your recent financial activity with precision.</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500">TRANSACTION TITLE</label>
            <input
              placeholder="e.g. Monthly Grocery Shop"
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500">AMOUNT</label>
              <div className="flex items-center rounded-lg border border-slate-200 px-3 py-2.5">
                <span className="mr-1 text-[13.5px] text-slate-400">$</span>
                <input defaultValue="0.00" className="w-full text-[13.5px] text-slate-700 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500">TRANSACTION TYPE</label>
              <div className="flex overflow-hidden rounded-lg border border-slate-200">
                {["Expense", "Income"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`flex-1 py-2.5 text-[13px] font-medium transition-colors ${
                      type === t ? "bg-teal-700 text-white" : "bg-white text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500">CATEGORY</label>
              <div className="relative">
                <select className="w-full appearance-none rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600">
                  <option>Select a category</option>
                  <option>Groceries</option>
                  <option>Dining</option>
                  <option>Transport</option>
                  <option>Housing</option>
                  <option>Income</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500">DATE</label>
              <input type="date" defaultValue="2026-07-03" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-600" />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500">NOTES (OPTIONAL)</label>
            <textarea
              placeholder="Add a description or tags..."
              rows={3}
              className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={goBack}
              className="rounded-full border border-slate-200 px-5 py-2.5 text-[13.5px] font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={goBack}
              className="rounded-full bg-teal-700 px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-teal-800"
            >
              Save Transaction
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
