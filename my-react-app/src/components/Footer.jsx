import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[15px] font-bold text-slate-900">FinTrack</p>
          <p className="text-[12px] text-slate-400">
            © 2024 FinTrack Advisor. Precise. Calm. Encouraging.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-[12.5px] text-slate-500">
          <span className="cursor-pointer hover:text-teal-700">Privacy Policy</span>
          <span className="cursor-pointer hover:text-teal-700">Terms of Service</span>
          <span className="cursor-pointer hover:text-teal-700">Help Center</span>
          <span className="cursor-pointer hover:text-teal-700">API Documentation</span>
        </div>
      </div>
    </footer>
  );
}
