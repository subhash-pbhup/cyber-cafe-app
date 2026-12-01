"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar({ isOpen, closeSidebar }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      if (isOpen) closeSidebar();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-slate-900/60 z-40 md:hidden backdrop-blur-sm transition-opacity"
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 max-w-[82vw] bg-[#0f172a] text-white flex flex-col min-h-dvh md:h-full shrink-0 shadow-2xl md:shadow-none border-r border-slate-800 transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
      >
        <div className="p-4 sm:p-6 flex items-center justify-between gap-2 border-b border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="/images/sanskar-logo.png"
                alt="Sanskar Tech Academy"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  if (e.currentTarget.nextElementSibling) {
                    e.currentTarget.nextElementSibling.style.display = "flex";
                  }
                }}
              />
              <span
                className="hidden w-full h-full items-center justify-center font-black text-base"
                style={{ color: "#0f2557" }}
              >
                S
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-wide truncate">
              Sanskar <span className="text-blue-500">Cafe</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="md:hidden shrink-0 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 p-1.5 rounded-lg transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-3 sm:p-4 overflow-y-auto flex-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">
            Menu
          </p>
          <nav className="flex flex-col gap-1.5 sm:gap-2">
            <Link
              onClick={closeSidebar}
              href="/dashboard"
              className={`px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-colors flex items-center gap-3 text-sm sm:text-base ${pathname === "/dashboard"
                  ? "bg-blue-600/10 text-blue-500 font-bold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span>Dashboard</span>
            </Link>

            <Link
              onClick={closeSidebar}
              href="/bookings"
              className={`px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-colors flex items-center gap-3 text-sm sm:text-base ${pathname === "/bookings"
                  ? "bg-blue-600/10 text-blue-500 font-bold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Book PC</span>
            </Link>

            <Link
              onClick={closeSidebar}
              href="/history"
              className={`px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-colors flex items-center gap-3 text-sm sm:text-base ${pathname === "/history"
                  ? "bg-blue-600/10 text-blue-500 font-bold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Booking History</span>
            </Link>

            <Link
              onClick={closeSidebar}
              href="/computer"
              className={`px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-colors flex items-center gap-3 text-sm sm:text-base ${pathname === "/computer"
                  ? "bg-blue-600/10 text-blue-500 font-bold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>Manage Systems</span>
            </Link>

            <Link
              onClick={closeSidebar}
              href="/settings"
              className={`px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-colors flex items-center gap-3 text-sm sm:text-base ${pathname === "/settings"
                  ? "bg-blue-600/10 text-blue-500 font-bold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
              </svg>
              <span>Settings</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 sm:mt-4 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-colors flex items-center gap-3 text-rose-400 hover:bg-rose-500/10 hover:text-rose-400 font-bold text-left w-full cursor-pointer text-sm sm:text-base"
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              <span>Logout</span>
            </button>
          </nav>
        </div>

        <div className="p-4 sm:p-6 border-t border-slate-800 text-xs sm:text-sm text-slate-500 text-center md:text-left">
          <p>CyberCafe Admin v2.0</p>
        </div>
      </aside>
    </>
  );
}