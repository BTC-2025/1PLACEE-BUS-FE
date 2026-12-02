"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Send,
  Phone,
  MessageSquare,
  Mail,
  Briefcase,
  ShieldCheck,
} from "lucide-react";

interface BusinessFooterProps {
  onOpenItem?: (item: { title: string; category?: string }) => void;
}

export const BusinessFooter: React.FC<BusinessFooterProps> = ({ onOpenItem }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleItem = (title: string, category: string) => {
    if (onOpenItem) {
      onOpenItem({ title, category });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  return (
    <footer className="w-full text-gray-800 select-none mt-10 font-sans">
      {/* Main Footer Container */}
      <div className="bg-[#f6f7f9] py-12 px-4 sm:px-8 lg:px-14 border-t border-[#f3f4fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Column 1: Brand Info, About & Newsletter (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              {/* 1PLACEE Business Logo & Intro */}
              <div className="flex items-center gap-2">
                <Link href="/" className="inline-block">
                  <img
                    src="/logo.png?v=2"
                    alt="1PLACEE Business"
                    className="h-12 sm:h-14 w-auto object-contain drop-shadow-xs"
                  />
                </Link>
              </div>
              <p className="text-gray-600 text-xs sm:text-[13px] leading-relaxed max-w-sm">
                India&apos;s Unified B2B &amp; B2C Wholesale Hub! Connecting verified GSTIN manufacturers,
                suppliers, and business buyers with volume price slabs, ITC billing, and escrow trade protection.
              </p>
            </div>

            {/* Newsletter Subscription Bar */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-800 block">
                Connect with us &amp; stay updated
              </label>
              <form onSubmit={handleSubscribe} className="relative flex items-center max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Business Email"
                  required
                  className="w-full bg-white text-gray-800 placeholder-gray-400 text-xs px-4 py-2.5 rounded-l-md outline-none border border-[#b8dcfa] focus:border-[#004aad] transition shadow-2xs"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="bg-[#004aad] hover:bg-[#003a8c] text-white px-4 py-2.5 rounded-r-md flex items-center justify-center font-bold transition duration-200 cursor-pointer shrink-0 shadow-sm"
                >
                  <Send className="w-4 h-4 fill-white" />
                </button>
              </form>
              {subscribed && (
                <p className="text-emerald-600 text-xs font-medium animate-in fade-in">
                  ✓ Thank you for subscribing to 1PLACEE Business!
                </p>
              )}
            </div>

            {/* Social Media Links */}
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-gray-800">Keep in Touch</p>
              <div className="flex items-center gap-2">
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#004aad] text-[#004aad] hover:text-white flex items-center justify-center transition duration-200 border border-[#b8dcfa] shadow-2xs"
                >
                  <span className="text-xs font-bold">f</span>
                </a>
                <a
                  href="#twitter"
                  aria-label="X (Twitter)"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#004aad] text-[#004aad] hover:text-white flex items-center justify-center transition duration-200 border border-[#b8dcfa] shadow-2xs"
                >
                  <span className="text-xs font-bold">𝕏</span>
                </a>
                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#004aad] text-[#004aad] hover:text-white flex items-center justify-center transition duration-200 border border-[#b8dcfa] shadow-2xs"
                >
                  <span className="text-xs font-bold">in</span>
                </a>
                <a
                  href="#youtube"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#004aad] text-[#004aad] hover:text-white flex items-center justify-center transition duration-200 border border-[#b8dcfa] shadow-2xs"
                >
                  <span className="text-[10px] font-bold">▶</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Wholesale Sourcing & For Business Buyers (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#004aad] tracking-wide border-b border-[#cde2f8] pb-2">
                Wholesale Sourcing
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-gray-600">
                <li onClick={() => handleItem("Industrial Machining", "Catalog")} className="hover:text-[#004aad] transition cursor-pointer">
                  Industrial Machining
                </li>
                <li onClick={() => handleItem("Solar Pump Systems", "Catalog")} className="hover:text-[#004aad] transition cursor-pointer">
                  Solar Pump Systems
                </li>
                <li onClick={() => handleItem("Apparel & Textiles", "Catalog")} className="hover:text-[#004aad] transition cursor-pointer">
                  Apparel &amp; Textiles
                </li>
                <li onClick={() => handleItem("CNC Fiber Lasers", "Catalog")} className="hover:text-[#004aad] transition cursor-pointer">
                  CNC Fiber Lasers
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-[#004aad] tracking-wide border-b border-[#cde2f8] pb-2">
                For Business Buyers
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-gray-600">
                <li onClick={() => handleItem("Post Sourcing Request (RFQ)", "Buyer Flow")} className="hover:text-[#004aad] transition cursor-pointer">
                  RFQ Quotations
                </li>
                <li onClick={() => handleItem("Trade Assurance Policy", "Buyer Protection")} className="hover:text-[#004aad] transition cursor-pointer">
                  Verified GST Billing
                </li>
                <li onClick={() => handleItem("Inspection Service Active", "Quality")} className="hover:text-[#004aad] transition cursor-pointer">
                  ITC Tax Credit Support
                </li>
                <li onClick={() => handleItem("Air/Sea Shipping Rates Active", "Logistics")} className="hover:text-[#004aad] transition cursor-pointer">
                  Volume Slabs &amp; Freight
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Sell on 1PLACEE & About 1PLACEE Business (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#004aad] tracking-wide border-b border-[#cde2f8] pb-2">
                Sell on 1PLACEE
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-gray-600">
                <li onClick={() => handleItem("Supplier Membership", "Seller")} className="hover:text-[#004aad] transition cursor-pointer">
                  Seller Onboarding (Instant GST)
                </li>
                <li onClick={() => handleItem("Audit Service", "Quality")} className="hover:text-[#004aad] transition cursor-pointer">
                  Multi-Tier Slabs Setup
                </li>
                <li onClick={() => handleItem("P4P Ad Manager", "Promotions")} className="hover:text-[#004aad] transition cursor-pointer">
                  Unified B2B/B2C Publishing
                </li>
                <li onClick={() => handleItem("Supplier Dashboard", "Seller Hub")} className="hover:text-[#004aad] transition cursor-pointer">
                  Seller Hub Dashboard
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-[#004aad] tracking-wide border-b border-[#cde2f8] pb-2">
                About 1PLACEE Business
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-gray-600">
                <li onClick={() => handleItem("1Place.Biz Global B2B Hub", "About")} className="hover:text-[#004aad] transition cursor-pointer">
                  About 1PLACEE
                </li>
                <li onClick={() => handleItem("Global Partners", "Network")} className="hover:text-[#004aad] transition cursor-pointer">
                  Global Trade Partners
                </li>
                <li onClick={() => handleItem("Careers", "Jobs")} className="hover:text-[#004aad] transition cursor-pointer">
                  Careers
                </li>
                <li onClick={() => handleItem("Support", "Help")} className="hover:text-[#004aad] transition cursor-pointer">
                  Help &amp; Documentation
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Business Support & Secured Business Guarantee (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-sm font-bold text-[#004aad] tracking-wide border-b border-[#cde2f8] pb-2">
              Business Support
            </h3>

            <div className="space-y-3 text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              <p>
                Dedicated B2B account managers available{" "}
                <strong className="text-gray-900">Monday – Saturday, 9am – 6pm.</strong>
              </p>

              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Phone className="w-4 h-4 text-[#004aad] shrink-0" />
                  <span>
                    <strong className="text-gray-900">Call Support:</strong> +91 98765 43210
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-700">
                  <MessageSquare className="w-4 h-4 text-[#004aad] shrink-0" />
                  <span>
                    <strong className="text-gray-900">WhatsApp B2B Desk:</strong> +91 98765 43210
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Mail className="w-4 h-4 text-[#004aad] shrink-0" />
                  <span>
                    <strong className="text-gray-900">Business Email:</strong> b2b@1place.in
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Briefcase className="w-4 h-4 text-[#004aad] shrink-0" />
                  <span>
                    <strong className="text-gray-900">RFQ &amp; Bulk Desk:</strong> rfq@1place.in
                  </span>
                </div>
              </div>
            </div>

            {/* Secured Business Guarantee Box */}
            <div className="bg-white p-3.5 rounded-xl border border-[#cde2f8] text-xs leading-relaxed text-gray-600 flex items-start gap-3 shadow-2xs">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-gray-900">Secured Business Guarantee</p>
                <p className="text-[11px] text-gray-600 mt-0.5">
                  100% Verified GSTIN vendors with automated B2B Tax Invoicing and escrow trade protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Payment Bar */}
      <div className="bg-[#004aad] py-4 px-4 sm:px-8 lg:px-14 border-t border-[#003a8c]">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white text-center sm:text-left">
            © Copyright 2026 1PLACEE Business Marketplace. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="bg-white text-[#1a1f71] font-black italic text-[11px] px-2.5 py-1 rounded-xs shadow-2xs border border-[#b8dcfa]">
              VISA
            </span>
            <span className="bg-white text-[#00796b] font-extrabold text-[11px] px-2.5 py-1 rounded-xs shadow-2xs border border-[#b8dcfa]">
              UPI
            </span>
            <span className="bg-white text-[#004aad] font-extrabold text-[11px] px-2.5 py-1 rounded-xs shadow-2xs border border-[#b8dcfa]">
              RuPay
            </span>
            <span className="bg-white text-[#eb001b] font-extrabold text-[11px] px-2.5 py-1 rounded-xs shadow-2xs border border-[#b8dcfa]">
              Mastercard
            </span>
            <span className="bg-white text-[#004aad] font-bold text-[11px] px-2.5 py-1 rounded-xs shadow-2xs border border-[#b8dcfa]">
              NetBanking
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
