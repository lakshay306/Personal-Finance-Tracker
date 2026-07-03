import React from "react";
import Card from "./Card";

export default function Contact() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h2 className="text-[24px] font-bold text-slate-900">Get in Touch</h2>
      <p className="mt-2 text-[13.5px] text-slate-500">
        Questions about FinTrack? Reach out and the team will follow up shortly.
      </p>
      <Card className="mt-8 text-left">
        <div className="space-y-4">
          <input placeholder="Your name" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600" />
          <input placeholder="Email address" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600" />
          <textarea placeholder="Message" rows={4} className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600" />
          <button className="w-full rounded-full bg-teal-700 py-2.5 text-[13.5px] font-semibold text-white hover:bg-teal-800">
            Send Message
          </button>
        </div>
      </Card>
    </div>
  );
}
