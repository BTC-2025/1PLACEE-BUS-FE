"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BusinessNavbar } from "@/components/BusinessNavbar";
import { BusinessFooter } from "@/components/BusinessFooter";
import { ChevronRight, ChevronDown } from "lucide-react";

const STATES_LIST: { name: string; count?: number }[] = [
  { name: "Andaman & nicobar", count: 3 },
  { name: "Andhra pradesh", count: 21 },
  { name: "Arunachal pradesh", count: 10 },
  { name: "Assam", count: 32 },
  { name: "Bihar", count: 38 },
  { name: "Chandigarh" },
  { name: "Chhattisgarh", count: 22 },
  { name: "Dadra & nagar haveli", count: 2 },
  { name: "Daman & diu", count: 1 },
  { name: "Delhi" },
  { name: "Goa" },
  { name: "Gujarat", count: 36 },
  { name: "Haryana", count: 26 },
  { name: "Himachal pradesh", count: 14 },
  { name: "Jammu & kashmir", count: 19 },
  { name: "Jharkhand", count: 23 },
  { name: "Karnataka", count: 36 },
  { name: "Kerala", count: 15 },
  { name: "Ladakh" },
  { name: "Lakshadweep islands" },
  { name: "Madhya pradesh", count: 52 },
  { name: "Maharashtra", count: 39 },
  { name: "Manipur", count: 4 },
  { name: "Meghalaya", count: 7 },
  { name: "Mizoram", count: 3 },
  { name: "Nagaland", count: 3 },
  { name: "Odisha", count: 35 },
  { name: "Pondicherry" },
  { name: "Punjab", count: 31 },
  { name: "Rajasthan", count: 36 },
  { name: "Sikkim", count: 4 },
  { name: "Tamil nadu", count: 41 },
  { name: "Telangana", count: 24 },
  { name: "Tripura", count: 5 },
  { name: "Uttar pradesh", count: 78 },
  { name: "Uttarakhand", count: 17 },
  { name: "West bengal", count: 25 },
];

const FAQS = [
  {
    q: "How does a city-wise business directory help in finding the right suppliers?",
    a: "A city-wise directory lets you source from verified manufacturers and wholesalers near your delivery hub, reducing logistics cost and turnaround time.",
  },
  {
    q: "Which Indian cities are best known for manufacturing and export businesses?",
    a: "Delhi NCR, Mumbai, Ahmedabad, Surat, Coimbatore, Chennai, Tiruppur, Bengaluru, Ludhiana, and Pune are among India's top B2B manufacturing hubs.",
  },
  {
    q: "Can I directly connect with businesses listed in specific cities?",
    a: "Yes, you can open any city or state directory on 1PLACEE Business, browse verified suppliers, and send direct price & MOQ inquiries.",
  },
  {
    q: "Why is location important when choosing a manufacturer or supplier?",
    a: "Proximity to your supplier lowers freight charges, enables faster sample inspection, and simplifies GST & regional compliance.",
  },
  {
    q: "How can I compare businesses across different cities in India?",
    a: "Use the city filters and category listings on 1PLACEE Business to compare GST status, years in business, MOQ, and buyer ratings.",
  },
];

export default function AllCitiesDirectoryPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <BusinessNavbar />

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 py-8 space-y-10">
        {/* Heading */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              City Business Directory India for Manufacturers &amp; Suppliers
            </h1>
            <div className="w-16 h-0.5 bg-[#004aad] mx-auto" />
          </div>

          {/* 4-Column State / City Directory Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STATES_LIST.map((st) => {
              const slug = st.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              return (
                <Link
                  key={st.name}
                  href={`/b2b/directory/${slug}?name=${encodeURIComponent(st.name)}`}
                  className="bg-white rounded-lg border border-slate-200 px-4 py-2.5 flex items-center justify-between hover:border-[#004aad] hover:text-[#004aad] transition group"
                >
                  <span className="text-xs font-medium text-slate-800 group-hover:text-[#004aad]">
                    {st.name}{" "}
                    {st.count !== undefined && (
                      <span className="text-slate-400 font-normal">({st.count})</span>
                    )}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#004aad]" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="space-y-5">
          <div className="text-center space-y-2">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="w-12 h-0.5 bg-[#004aad] mx-auto" />
          </div>

          <div className="space-y-2.5">
            {FAQS.map((item, idx) => (
              <div key={item.q} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-4 py-3 text-left text-xs font-semibold text-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-50"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-3 pt-2 text-xs text-slate-600 border-t border-slate-100">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Bottom 1PLACEE Business Description */}
        <section className="text-xs text-slate-600 leading-relaxed space-y-3 border-t border-slate-200 pt-6">
          <p>
            India is home to a vast network of manufacturers, suppliers, and exporters spread across major cities, making it one of the most powerful global sourcing hubs. This{" "}
            <strong className="text-slate-800">City Business Directory of India</strong> helps buyers quickly discover trusted businesses in top locations like Delhi, Mumbai, Chennai, Ahmedabad, and more. Whether you are looking for verified manufacturers, reliable suppliers, or export-ready companies, this directory simplifies your search by organizing businesses city-wise for better accessibility.
          </p>
          <p>
            With increasing demand for location-based sourcing, finding the right partner in the right city has become crucial for quality, logistics, and cost efficiency.{" "}
            <strong className="text-slate-800">1PLACEE Business</strong> connects you with genuine businesses backed by credibility and industry presence. Explore city-specific listings, compare suppliers, and connect directly with companies that match your exact requirements.
          </p>
        </section>
      </main>

      <BusinessFooter />
    </div>
  );
}

