import React from "react";
import { Info, User, Code2, Database, BookOpen, HardDrive } from "lucide-react";
import Card from "./Card";

const PILLARS = [
  {
    icon: Database,
    title: "State Management",
    desc: "Utilizing React's Context API and localized state hooks to manage complex transaction flows with zero latency.",
  },
  {
    icon: BookOpen,
    title: "Custom Hooks",
    desc: "Encapsulated logic for data fetching, budget calculations, and window responsiveness for a clean component tree.",
  },
  {
    icon: HardDrive,
    title: "LocalStorage Persistence",
    desc: "Your data stays with you. Implementing secure local caching to ensure availability without the need for external cloud dependencies.",
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-[34px] font-extrabold leading-tight text-slate-900">
            Composed Advisor.<br />Precise Impact.
          </h1>
          <p className="mt-4 text-[14px] leading-relaxed text-slate-500">
            FinTrack is more than just a ledger. It is a sophisticated, reactive ecosystem
            designed to bring clarity to your financial journey through modern web
            technologies and intentional design architecture.
          </p>
          <div className="mt-6 flex gap-10">
            <div>
              <p className="text-[20px] font-bold text-slate-900">100%</p>
              <p className="text-[11px] font-semibold tracking-wide text-slate-400">CLIENT-SIDE SAFETY</p>
            </div>
            <div>
              <p className="text-[20px] font-bold text-slate-900">React</p>
              <p className="text-[11px] font-semibold tracking-wide text-slate-400">CORE ENGINE</p>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-teal-100 to-slate-200">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80"
            alt="Modern office building"
            className="h-72 w-full object-cover"
          />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <div className="mb-2 flex items-center gap-2 text-teal-700">
            <Info className="h-4 w-4" />
            <h3 className="text-[14px] font-semibold text-slate-900">Project Intent</h3>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-500">
            Born from the need for a non-intrusive yet powerful personal finance tool,
            FinTrack leverages modern web standards to provide real-time feedback. Every
            interaction is calculated to reduce cognitive overhead, allowing users to
            focus on long-term growth rather than daily stress.
          </p>
        </Card>
        <Card>
          <div className="mb-2 flex items-center gap-2 text-teal-700">
            <User className="h-4 w-4" />
            <h3 className="text-[14px] font-semibold text-slate-900">The Developer</h3>
          </div>
          <p className="mb-4 text-[13px] italic leading-relaxed text-slate-500">
            "Building interfaces that bridge the gap between complex data and human intuition."
          </p>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 text-white">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Jordan S. Miller</p>
              <p className="text-[11.5px] text-slate-400">Senior Frontend Student</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 rounded-2xl bg-teal-50/60 p-8">
        <h3 className="mb-6 text-center text-[15px] font-bold text-slate-900">Architectural Pillars</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-xl bg-white p-5 shadow-sm">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <p className="mb-1.5 text-[13.5px] font-semibold text-slate-900">{p.title}</p>
                <p className="text-[12.5px] leading-relaxed text-slate-500">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
