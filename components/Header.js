"use client";
import { useState, useEffect } from "react";

export default function Header({ toggleSidebar }) {
  const [cafeName, setCafeName] = useState("CyberCafe");

  useEffect(() => {
    fetch("/api/settings", {
      cache: "no-store",
      headers: { "ngrok-skip-browser-warning": "true" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.cafeName) setCafeName(data.cafeName);
      })
      .catch(() => { });
  }, []);

  return (
    <header className="bg-white text-slate-800 shadow-sm z-30 border-b border-slate-200 shrink-0 w-full">
      <div className="w-full px-3 sm:px-6 py-3 flex justify-between items-center gap-2">
        {/* Mobile Menu Button (Three Dots) & Logo */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Open menu"
            className="md:hidden shrink-0 p-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>

          </button>

          <div className="md:hidden font-extrabold tracking-tight text-base text-slate-900 truncate">
            {cafeName}
          </div>
        </div>

        {/* Admin Profile Details */}
        <div className="flex items-center gap-3 shrink-0 cursor-pointer hover:bg-slate-50 p-1.5 sm:p-2 rounded-xl transition-colors ml-auto border border-transparent hover:border-slate-200">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-sm">
            AD
          </div>
          <div className="hidden sm:block text-right mr-1">
            <p className="text-sm font-bold text-slate-700 leading-tight">
              Admin User
            </p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Manager
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}