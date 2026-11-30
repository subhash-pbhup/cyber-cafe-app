"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import Front_header from "@/components/Front_header";

export default function CyberCafeInfoPage() {
    const CANCEL_GRACE_MINUTES =
        Number(process.env.NEXT_PUBLIC_CANCEL_GRACE_MINUTES) || 10;

    const [settings, setSettings] = useState({
        cafeName: "Sanskar Cyber Cafe",
        tagline: "नई तकनीक, वही संस्कार",
        address: "Dwivedi Market, Sangam Chauraha, Lalganj Ajhara, Pratapgarh",
        phone: "+91 8178360198",
        email: "cyber-cafe@sanskarcybercafe.in",
        openTime: "08:00 AM",
        closeTime: "09:00 PM",
    });

    const [computers, setComputers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadInfo = async () => {
            try {
                const [settingsRes, compRes] = await Promise.all([
                    fetch("/api/settings", { cache: "no-store" }).catch(() => null),
                    fetch("/api/computers", { cache: "no-store" }).catch(() => null),
                ]);

                if (settingsRes && settingsRes.ok) {
                    const sData = await settingsRes.json();
                    if (sData) {
                        setSettings((prev) => ({
                            cafeName: sData.cafeName || prev.cafeName,
                            tagline: sData.tagline || prev.tagline,
                            address: sData.address || prev.address,
                            phone: sData.phone || prev.phone,
                            email: sData.email || prev.email,
                            openTime: sData.openTime || prev.openTime,
                            closeTime: sData.closeTime || prev.closeTime,
                        }));
                    }
                }

                if (compRes && compRes.ok) {
                    const cData = await compRes.json();
                    if (Array.isArray(cData)) {
                        const activeOnly = cData.filter(
                            (pc) =>
                                pc.isActive !== false &&
                                (!pc.status || pc.status.toLowerCase() !== "maintenance")
                        );
                        setComputers(activeOnly);
                    }
                }
            } catch (err) {
                console.error("Error loading cafe info:", err);
            } finally {
                setLoading(false);
            }
        };

        loadInfo();
    }, []);

    const minRate =
        computers.length > 0
            ? Math.min(...computers.map((c) => Number(c.hourlyRate) || 0))
            : 20;

    const faqs = [
        {
            q: "Sanskar Cyber Cafe mein computer slot kaise book karein?",
            a: "Booking page par jaakar apni pasand ka active system, date, start time, aur duration (1 se 4 ghante) chunein. Name aur 10-digit phone number darj karke booking confirm karein.",
        },
        {
            q: "Kya maintenance wale computers booking ke liye dikhte hain?",
            a: "Nahi. Jo systems maintenance mode mein hote hain, unhe front booking grid aur active systems list se automatically hide kar diya jata hai.",
        },
        {
            q: "Booking ke baad payment kaise aur kab karna hota hai?",
            a: "Payment cafe counter par collect kiya jata hai. Booking confirm hone ke baad receipt print ya download karne ka option milta hai.",
        },
        {
            q: "Agar booking ke baad aane mein deri ho jaye toh kya hota hai?",
            a: `Pending online bookings ke liye ${CANCEL_GRACE_MINUTES} minutes ka grace period hota hai. Time nikalne par pending booking auto-cancel ho sakti hai.`,
        },
    ];

    return (
        <div className="min-h-screen w-full bg-slate-50 text-slate-800 font-sans flex flex-col">
            {/* HEADER */}
            <Front_header />

            {/* MAIN CONTENT */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
                {/* SEO Hero Banner */}
                <section
                    className="rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-amber-400/25"
                    style={{
                        background: "linear-gradient(135deg, #0f2557 0%, #17367a 100%)",
                    }}
                >
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="space-y-3 max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 border border-amber-400/50 text-amber-300">
                                <span>{settings.tagline}</span>
                                <span className="text-slate-300">•</span>
                                <span>Lalganj Ajhara, Pratapgarh</span>
                            </div>

                            <h1 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight leading-tight">
                                {settings.cafeName} — Hourly Computer Booking & Cafe Guide
                            </h1>

                            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                                <strong>{settings.cafeName}</strong> (
                                {settings.address}) mein students, professionals, aur learners ke
                                liye hourly computer booking, live system availability, transparent
                                hourly rates, timings, aur booking rules ki poori jaankari yahan
                                uplabdh hai.
                            </p>
                        </div>

                        <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
                            <Link
                                href="/"
                                className="px-6 py-3.5 rounded-xl font-extrabold text-sm text-white shadow-lg hover:brightness-105 transition text-center"
                                style={{ backgroundColor: "#f59e0b" }}
                            >
                                Book System Now &rarr;
                            </Link>
                            <a
                                href="#pricing-and-systems"
                                className="px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/15 border border-white/20 transition text-center"
                            >
                                View Rates
                            </a>
                        </div>
                    </div>
                </section>

                {/* Key Metrics Cards */}
                <section
                    aria-label="Cafe Highlights"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
                >
                    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition">
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                            Active Systems Available
                        </p>
                        <p
                            className="text-3xl font-black mt-1.5"
                            style={{ color: "#0f2557" }}
                        >
                            {loading ? "..." : computers.length}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Ready for hourly slot booking
                        </p>
                    </div>

                    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition">
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                            Hourly Rate Starts At
                        </p>
                        <p
                            className="text-3xl font-black mt-1.5"
                            style={{ color: "#0f2557" }}
                        >
                            {loading ? "..." : `₹${minRate}/hr`}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Flexible 1–4 hour session slots
                        </p>
                    </div>

                    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition">
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                            Daily Operating Hours
                        </p>
                        <p
                            className="text-lg sm:text-xl font-black mt-2"
                            style={{ color: "#0f2557" }}
                        >
                            {settings.openTime} – {settings.closeTime}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Online slots & walk-in support
                        </p>
                    </div>

                    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition">
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                            Booking Grace Window
                        </p>
                        <p
                            className="text-3xl font-black mt-1.5"
                            style={{ color: "#f59e0b" }}
                        >
                            {CANCEL_GRACE_MINUTES} Mins
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Auto-cancel policy for late arrivals
                        </p>
                    </div>
                </section>

                {/* Contact, Location & Booking Guidelines */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Contact & Location Card */}
                    <article className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-5">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                            <h2
                                className="text-xl font-extrabold"
                                style={{ color: "#0f2557" }}
                            >
                                Cafe Location & Contact Information
                            </h2>
                            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                                Pratapgarh
                            </span>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed">
                            Kisi bhi booking support, group/lab slot enquiry, ya cafe visit ke
                            liye neeche diye gaye address aur contact details par sampark karein.
                        </p>

                        <dl className="space-y-4 text-sm">
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                <dt className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                                    Full Address
                                </dt>
                                <dd className="font-bold text-slate-800 mt-1">
                                    {settings.address}
                                </dd>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                    <dt className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                                        Phone / Helpline
                                    </dt>
                                    <dd className="font-bold text-slate-800 mt-1">
                                        <a
                                            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                                            className="hover:underline"
                                            style={{ color: "#0f2557" }}
                                        >
                                            {settings.phone}
                                        </a>
                                    </dd>
                                </div>

                                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                    <dt className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                                        Email Address
                                    </dt>
                                    <dd className="font-bold text-slate-800 mt-1 break-all">
                                        <a
                                            href={`mailto:${settings.email}`}
                                            className="hover:underline"
                                            style={{ color: "#0f2557" }}
                                        >
                                            {settings.email}
                                        </a>
                                    </dd>
                                </div>
                            </div>
                        </dl>
                    </article>

                    {/* Booking Guidelines Card */}
                    <article className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-5">
                        <div className="border-b border-slate-100 pb-3.5">
                            <h2
                                className="text-xl font-extrabold"
                                style={{ color: "#0f2557" }}
                            >
                                How Hourly Computer Booking Works
                            </h2>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed">
                            Smooth aur hassle-free system usage ke liye booking aur arrival se
                            jude ye niyam dhyaan mein rakhein:
                        </p>

                        <ul className="space-y-3 text-sm text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <span
                                    className="mt-1 w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: "#f59e0b" }}
                                />
                                <span>
                                    <strong>Slot & Duration Selection:</strong> Apni date, start
                                    time, aur 1–4 ghante ki duration chun kar available PC select
                                    karein.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span
                                    className="mt-1 w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: "#f59e0b" }}
                                />
                                <span>
                                    <strong>Active Systems Only:</strong> Maintenance mein chal rahe
                                    computers front booking grid mein show nahi hote.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span
                                    className="mt-1 w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: "#f59e0b" }}
                                />
                                <span>
                                    <strong>Counter Payment & Receipt:</strong> Shulk counter par liya
                                    jata hai, aur booking ke baad receipt print/download ki ja
                                    sakti hai.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span
                                    className="mt-1 w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: "#f59e0b" }}
                                />
                                <span>
                                    <strong>Grace Period Rule:</strong> {CANCEL_GRACE_MINUTES}{" "}
                                    minute se zyada late hone par pending online booking
                                    auto-cancel ho sakti hai.
                                </span>
                            </li>
                        </ul>
                    </article>
                </section>

                {/* Active Systems & Pricing Table */}
                <section
                    id="pricing-and-systems"
                    className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-5"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-4">
                        <div>
                            <h2
                                className="text-xl font-extrabold"
                                style={{ color: "#0f2557" }}
                            >
                                Active Systems & Hourly Rates
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                                Abhi booking ke liye uplabdh systems aur unki prati ghanta dar.
                            </p>
                        </div>
                        <Link
                            href="/"
                            className="text-xs sm:text-sm font-extrabold hover:underline shrink-0"
                            style={{ color: "#f59e0b" }}
                        >
                            Open Booking Grid &rarr;
                        </Link>
                    </div>

                    {loading ? (
                        <p className="text-sm text-slate-500 py-4">
                            Loading active systems...
                        </p>
                    ) : computers.length === 0 ? (
                        <p className="text-sm text-slate-500 py-4">
                            Filhaal koi active system available nahi hai.
                        </p>
                    ) : (
                        <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                            <table className="w-full text-left text-sm border-collapse">
                                <thead className="bg-slate-50">
                                    <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                                        <th className="py-3.5 px-4">System Name</th>
                                        <th className="py-3.5 px-4">Hourly Rate</th>
                                        <th className="py-3.5 px-4">Availability Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {computers.map((pc) => (
                                        <tr
                                            key={pc._id || pc.name}
                                            className="hover:bg-slate-50/80 transition"
                                        >
                                            <td className="py-3.5 px-4 font-bold text-slate-800">
                                                {pc.name}
                                            </td>
                                            <td className="py-3.5 px-4 font-semibold text-slate-700">
                                                ₹{pc.hourlyRate} / hr
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                    ACTIVE
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                {/* SEO FAQ Section */}
                <section
                    aria-label="Frequently Asked Questions"
                    className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-4"
                >
                    <h2
                        className="text-xl font-extrabold border-b border-slate-100 pb-3.5"
                        style={{ color: "#0f2557" }}
                    >
                        Frequently Asked Questions (FAQ)
                    </h2>

                    <div className="divide-y divide-slate-100">
                        {faqs.map((item, idx) => (
                            <details key={idx} className="group py-3.5 first:pt-1 last:pb-1">
                                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-800 hover:text-[#0f2557]">
                                    <span>{item.q}</span>
                                    <span
                                        className="text-lg font-black transition-transform group-open:rotate-45 shrink-0"
                                        style={{ color: "#f59e0b" }}
                                    >
                                        +
                                    </span>
                                </summary>
                                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6">
                                    {item.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>
            </main>

            {/* FOOTER */}
            <Footer />
        </div>
    );
}
