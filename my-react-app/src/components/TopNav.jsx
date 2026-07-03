import React from "react";
import { Search, Moon, Bell, User } from "lucide-react";
import { NAV_ITEMS } from "../data/constants";

export default function TopNav({ page, setPage }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-10">
          <button
            onClick={() => setPage("Dashboard")}
            className="text-[19px] font-bold tracking-tight text-slate-900"
          >
            FinTrack
          </button>
          <nav className="hidden md:flex items-center gap-7 text-[13.5px] font-medium">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => setPage(item)}
                className={`pb-0.5 transition-colors ${
                  page === item
                    ? "text-teal-700 border-b-2 border-teal-700"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search..."
              className="w-40 rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2 text-[13px] text-slate-600 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600"
            />
          </div>
          <button className="text-slate-500 hover:text-slate-800">
            <Moon className="h-[18px] w-[18px]" />
          </button>
          <button className="relative text-slate-500 hover:text-slate-800">
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
          </button>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-700 text-white">
            <User className="h-4 w-4" />
          </div>
        </div>
      </div>
    </header>
  );
}
