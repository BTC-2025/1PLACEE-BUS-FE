"use client";

import React, { useState } from "react";
import { BusinessNavbar } from "@/components/BusinessNavbar";
import { BusinessFooter } from "@/components/BusinessFooter";
import { API_BASE_URL } from "@/lib/apiClient";
import {
  Search,
  FileText,
  Receipt,
  ShieldCheck,
  Store,
  Truck,
  Users,
  ChevronDown,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";

const HELP_CATEGORIES = [
  {
    id: "rfq",
    title: "RFQ & Bulk Sourcing",
    desc: "Post quotations, compare supplier bids, MOQ & volume slabs",
    icon: <FileText className="w-5 h-5 text-[#004aad]" />,
  },
  {
    id: "gst",
    title: "GST Billing & ITC",
    desc: "GSTIN verification, automated tax invoices & Input Tax Credit",
    icon: <Receipt className="w-5 h-5 text-[#004aad]" />,
  },
  {
    id: "escrow",
    title: "Trade Escrow & Payments",
    desc: "Escrow protection, Net-30/60 credit terms & refund disputes",
    icon: <ShieldCheck className="w-5 h-5 text-[#004aad]" />,
  },
  {
    id: "seller",
    title: "Seller Onboarding & Hub",
    desc: "Factory verification, B2B/B2C publishing & tier pricing",
    icon: <Store className="w-5 h-5 text-[#004aad]" />,
  },
  {
    id: "logistics",
    title: "Orders & Freight Logistics",
    desc: "Bulk dispatch tracking, e-Way bills & damaged shipment claims",
    icon: <Truck className="w-5 h-5 text-[#004aad]" />,
  },
  {
    id: "account",
    title: "Account & Sub-Users",
    desc: "Branch management, buyer/approver roles & spending limits",
    icon: <Users className="w-5 h-5 text-[#004aad]" />,
  },
];

const FAQS = [
  {
    cat: "rfq",
    q: "How do I post an RFQ (Request for Quotation) to verified suppliers?",
    a: "Go to B2B -> Post RFQ, enter product specs, target quantity, and delivery pincode. Verified GSTIN manufacturers will send competitive quotes within 24 hours.",
  },
  {
    cat: "gst",
    q: "How do I claim Input Tax Credit (ITC) on 1PLACEE Business orders?",
    a: "Add your valid 15-digit GSTIN in Account Settings. Every B2B order automatically generates a GST-compliant tax invoice eligible for monthly ITC filing.",
  },
  {
    cat: "escrow",
    q: "How does 1PLACEE Trade Escrow protect my bulk payment?",
    a: "Your payment is held safely in 1PLACEE Escrow and released to the supplier only after you confirm delivery and quality inspection.",
  },
  {
    cat: "seller",
    q: "Can I sell both B2B wholesale slabs and B2C retail from one account?",
    a: "Yes. From the Seller Hub Dashboard, you can configure multi-tier wholesale MOQ slabs alongside single-unit B2C pricing.",
  },
  {
    cat: "logistics",
    q: "What if a bulk shipment arrives damaged or short in quantity?",
    a: "Raise a dispute within 48 hours of delivery from Orders or submit a ticket to the 1PLACEE Business Admin below with your Order ID and photos.",
  },
];

export default function HelpSupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Admin Ticket Form
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("RFQ & Bulk Sourcing");
  const [referenceId, setReferenceId] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [message, setMessage] = useState("");
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const filteredFaqs = FAQS.filter((f) => {
    const matchesCat = selectedCat === "all" || f.cat === selectedCat;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setSubmitError(null);
    setTicketId(null);
    try {
      const res = await fetch(`${API_BASE_URL}/admin/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Vertex Cloud Solutions",
          email: "business@1placee.com",
          platform: "B2B",
          subject: `${subject.trim()} — ${message.trim()}`,
          category: "B2B Help & Support",
          referenceId: referenceId.trim() || undefined,
          priority: "High",
        }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const ticket = await res.json();
      setTicketId(ticket.referenceId || ticket.id);
      setSubject("");
      setReferenceId("");
      setMessage("");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Could not submit. Please try again.";
      setSubmitError(msg);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <BusinessNavbar />
      <div className="flex-1 w-full bg-[#f8fafc] pb-12 select-none">
        {/* Hero Banner */}
        <div className="bg-[#004aad] text-white py-10 px-4 sm:px-6">
          <div className="max-w-[1100px] mx-auto text-center space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-bold tracking-wide">
              1PLACEE BUSINESS HELP CENTER
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              How can we help your business today?
            </h1>
            <div className="max-w-xl mx-auto relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search B2B Help, GST, RFQ, Escrow, Orders..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white text-gray-900 text-sm outline-none shadow-md"
              />
            </div>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 mt-8 space-y-8">
          {/* 6 B2B Help Categories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HELP_CATEGORIES.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(active ? "all" : cat.id)}
                  className={`text-left p-5 rounded-2xl border transition cursor-pointer flex items-start gap-3.5 ${active
                    ? "bg-blue-50/70 border-[#004aad] shadow-sm"
                    : "bg-white border-gray-200 hover:border-[#004aad]/50 hover:shadow-xs"
                    }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    {cat.icon}
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-gray-900">{cat.title}</h2>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{cat.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* FAQ + Mail to 1PLACEE-Business Admin */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: FAQs (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h2 className="text-lg font-black text-gray-900">Frequently Asked Questions</h2>
                {selectedCat !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCat("all")}
                    className="text-xs font-bold text-[#004aad] hover:underline cursor-pointer"
                  >
                    Show All
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 bg-gray-50/60 hover:bg-gray-50 cursor-pointer"
                      >
                        <span className="text-xs sm:text-sm font-bold text-gray-900">{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gray-500 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3 text-xs sm:text-[13px] text-gray-600 leading-relaxed bg-white border-t border-gray-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Mail 1PLACEE-Business Admin (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-lg font-black text-gray-900">Contact 1PLACEE-Business Admin</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Send a direct support request to our B2B Admin team (admin@1place.in)
                </p>
              </div>

              {ticketId && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Ticket Sent to 1PLACEE-Business Admin!</p>
                    <p className="mt-0.5">
                      Reference ID: <strong>{ticketId}</strong>. Our B2B team will reply within 4 business hours.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmitTicket} className="space-y-3">
              {submitError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {submitError}
                </div>
              )}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Topic *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 bg-white focus:outline-none focus:border-[#004aad]"
                  >
                    {HELP_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Subject *</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Need GST invoice correction for bulk order"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#004aad]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Order / RFQ ID <span className="font-normal text-gray-400">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={referenceId}
                      onChange={(e) => setReferenceId(e.target.value)}
                      placeholder="ORD-2026-..."
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#004aad]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 bg-white focus:outline-none focus:border-[#004aad]"
                    >
                      <option value="Normal">Normal</option>
                      <option value="High">High (Urgent B2B)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your issue or inquiry for 1PLACEE-Business Admin..."
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#004aad]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#004aad] hover:bg-[#003a8c] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send to 1PLACEE-Business Admin</span>
                </button>
              </form>

              {/* Direct Channels */}
              <div className="pt-3 border-t border-gray-100 grid grid-cols-1 gap-2 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#004aad]" />
                  <span>admin@1place.in / b2b-support@1place.in</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#004aad]" />
                  <span>+91 98765 43210 (Mon–Sat, 9am–6pm)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#004aad]" />
                  <span>WhatsApp B2B Desk: +91 98765 43210</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BusinessFooter />
    </div>
  );
}

