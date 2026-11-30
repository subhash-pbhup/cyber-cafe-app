"use client";
import { useState, useEffect } from "react";
import Link from "next/link";


export default function Front_header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navItems = [
        { label: "Bulk BG Remover", target: "_blank", href: "https://bg-removed.sanskartechacademy.in/" },
        { label: "Official Website", target: "_blank", href: "https://sanskartechacademy.techsans.in/" },
        { label: "About Cafe", href: "/about" },
    ];

    return (
        <nav
            className="w-full flex-none shadow-md print:hidden border-b-4 sticky top-0 z-50"
            style={{ backgroundColor: "#0f2557", borderBottomColor: "#f59e0b" }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex justify-between items-center gap-4">
                <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                    {/* LOGO */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-sm flex-none overflow-hidden border border-slate-200">
                        <img
                            src="/images/sanskar-logo.png"
                            alt="Sanskar Tech Academy"
                            className="w-full h-full object-contain"
                            onError={(e) => {
                                e.target.style.display = "none";
                                e.target.parentElement.innerHTML =
                                    '<span class="font-black text-xl" style="color: #0f2557">S</span>';
                            }}
                        />
                    </div>

                    <div className="flex flex-col leading-tight">
                        <h1
                            className="text-sm sm:text-lg font-black tracking-wide uppercase"
                            style={{ color: "white" }}
                        >
                            SANSKAR <span style={{ color: "#f59e0b" }}>CYBER CAFE</span>
                        </h1>
                        {/* <p className="text-[9px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-300">
                ACADEMY
              </p> */}
                    </div>
                </div>

                {/* Desktop Menus + Tagline Pill */}
                <div className="hidden lg:flex items-center gap-6">
                    <div className="flex items-center gap-6 text-sm font-bold text-white">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                target={item.target}
                                className="hover:text-amber-400 transition-colors whitespace-nowrap"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white bg-slate-800/90 border border-amber-400/70 shadow-sm whitespace-nowrap">
                        नई तकनीक, वही संस्कार
                    </span>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition shrink-0"
                    aria-label="Toggle Menu"
                >
                    {mobileMenuOpen ? (
                        <svg
                            className="w-6 h-6"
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
                    ) : (
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-[#0b1c42] border-t border-white/10 px-4 py-4 space-y-3">
                    <div className="flex flex-col space-y-2 text-sm font-bold text-white">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="py-1.5 px-2 rounded-lg hover:bg-white/10 hover:text-amber-400 transition"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    <div className="pt-2">
                        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold text-white bg-slate-800/90 border border-amber-400/70">
                            नई तकनीक, वही संस्कार
                        </span>
                    </div>
                </div>
            )}
        </nav>
    );
}

