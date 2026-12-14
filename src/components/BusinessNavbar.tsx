"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  MapPin,
  ChevronDown,
  ChevronRight,
  Search,
  Bell,
  Heart,
  User,
  Headset,
  Settings,
  Menu,
  Layers,
  Camera,
  Store,
  Target,
  Mail,
  Mic,
  Sparkles,
  LocateFixed,
  Plus,
  Check,
  X,
  Package,
  ClipboardList,
  MessageSquare,
} from "lucide-react";
import { CategoriesCarouselMegaMenu } from "./CategoriesCarouselMegaMenu";
import { useQuickSidebarStore } from "@/stores/quickSidebarStore";

const AVAILABLE_HOME_SHORTCUTS = [
  { id: "add-products", label: "Add Products", href: "/sell" },
  { id: "manage-orders", label: "Manage Orders", href: "/orders" },
  { id: "rfq-market", label: "RFQ Market", href: "/rfq" },
  { id: "buyer-messages", label: "Buyer Messages", href: "/messages" },
  { id: "b2c-gst", label: "B2C & GST", href: "/b2c-gst" },
  { id: "settings", label: "Settings", href: "/settings" },
];

const DEFAULT_SHORTCUT_IDS = ["add-products", "manage-orders", "rfq-market"];

export const BusinessNavbar: React.FC = () => {
  const pathname = usePathname();

  // Home subnav selected shortcut IDs (max 3)
  const [selectedShortcutIds, setSelectedShortcutIds] = useState<string[]>(DEFAULT_SHORTCUT_IDS);
  const [isShortcutModalOpen, setIsShortcutModalOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("1placee_bus_home_shortcut_ids");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setSelectedShortcutIds(parsed.slice(0, 3));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleHomeShortcut = (id: string) => {
    setSelectedShortcutIds((prev) => {
      let next: string[];
      if (prev.includes(id)) {
        next = prev.filter((x) => x !== id);
      } else {
        if (prev.length >= 3) return prev;
        next = [...prev, id];
      }
      try {
        localStorage.setItem("1placee_bus_home_shortcut_ids", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const router = useRouter();
  const { isSidebarOpen: isQuickBarOpen, toggleSidebar: toggleQuickSidebar } = useQuickSidebarStore();

  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("1placee_logged_in");
    if (saved === "false") setIsLoggedIn(false);

    const onAuthChange = () => {
      setIsLoggedIn(localStorage.getItem("1placee_logged_in") !== "false");
    };
    window.addEventListener("1placee-auth-change", onAuthChange);
    return () => window.removeEventListener("1placee-auth-change", onAuthChange);
  }, []);

  const handleSignOut = () => {
    localStorage.setItem("1placee_logged_in", "false");
    setIsLoggedIn(false);
    setIsProfileMenuOpen(false);
    window.dispatchEvent(new Event("1placee-auth-change"));
  };

  const handleSignIn = () => {
    localStorage.setItem("1placee_logged_in", "true");
    setIsLoggedIn(true);
    window.dispatchEvent(new Event("1placee-auth-change"));
  };

  // Business Notifications
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifFilter, setNotifFilter] = useState<"all" | "unread">("all");
  const [notifications, setNotifications] = useState([
    {
      id: "b1",
      source: "RFQ",
      title: "New RFQ Quotation Received",
      desc: "Apex Seating Solutions sent a bulk quote for 500 Office Chairs.",
      time: "5m ago",
      unread: true,
      href: "/rfq",
    },
    {
      id: "b2",
      source: "B2B",
      title: "GST Tax Invoice & ITC Ready",
      desc: "Invoice #GST-2026-0842 generated for your wholesale order.",
      time: "40m ago",
      unread: true,
      href: "/orders",
    },
    {
      id: "b3",
      source: "SELL",
      title: "New Buyer Inquiry",
      desc: "Wholesale inquiry received for Solar Pump Systems (MOQ 20).",
      time: "2h ago",
      unread: true,
      href: "/messages",
    },
    {
      id: "b4",
      source: "B2C",
      title: "B2C Order Dispatched",
      desc: "Fissman Frying Pan 26cm shipped to customer in Chennai.",
      time: "Yesterday",
      unread: false,
      href: "/b2c-gst",
    },
    {
      id: "b5",
      source: "Orders",
      title: "Trade Escrow Released",
      desc: "â‚¹1,45,000 escrow payment released after delivery confirmation.",
      time: "2d ago",
      unread: false,
      href: "/orders",
    },
  ]);
  const notifRef = useRef<HTMLDivElement>(null);
  const unreadNotifCount = notifications.filter((n) => n.unread).length;

  // Location Selector
  const [selectedLocation, setSelectedLocation] = useState("Chennai, TN");
  const [locationSearch, setLocationSearch] = useState("");
  const INDIAN_CITIES = [
    "All Cities",
    "Chennai, TN",
    "Vellore",
    "Trichy",
    "Madurai",
    "Coimbatore",
    "Bangalore",
    "Hyderabad",
    "Mumbai",
    "Delhi",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Kochi",
    "Agra",
    "Surat",
    "Lucknow",
    "Chandigarh",
    "Indore",
  ];
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const locationRef = useRef<HTMLDivElement>(null);

  // Search Expansion
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Profile Dropdown
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Categories Dropdown in Subnav
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  // Search Type Dropdown ("Products", "Suppliers", "Audited Factory", "AI Mode")
  const [searchType, setSearchType] = useState<"Products" | "Suppliers" | "Audited Factory" | "AI Mode">("Products");
  const [isSearchTypeOpen, setIsSearchTypeOpen] = useState(false);
  const searchTypeRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(target)
      ) {
        setIsSearchOpen(false);
      }
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(target)
      ) {
        setIsProfileMenuOpen(false);
      }
      if (
        notifRef.current &&
        !notifRef.current.contains(target)
      ) {
        setIsNotifOpen(false);
      }
      if (
        searchTypeRef.current &&
        !searchTypeRef.current.contains(target)
      ) {
        setIsSearchTypeOpen(false);
      }
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(target) &&
        megaMenuRef.current &&
        !megaMenuRef.current.contains(target)
      ) {
        setIsCategoriesOpen(false);
      }
      if (
        locationRef.current &&
        !locationRef.current.contains(target)
      ) {
        setIsLocationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const isHomeActive = pathname === "/";
  const isB2bActive = pathname.startsWith("/b2b");
  const isB2cActive = pathname.startsWith("/b2c-gst") || pathname.startsWith("/products") || pathname.startsWith("/categories");
  const isOrdersActive = pathname.startsWith("/orders");

  return (
    <header className="sticky top-0 z-50 w-full select-none text-xs font-sans shadow-xs" suppressHydrationWarning>
      {/* ========================================================================= */}
      {/* TIER 1: Main Top Navbar (64px height) */}
      {/* ========================================================================= */}
      <div
        className="w-full max-lg:flex-wrap max-lg:h-auto max-lg:gap-y-1 pl-3 sm:pl-3 pr-1 sm:pr-2 py-2 flex items-center justify-between h-16 sm:h-16 border-b relative z-30"
        style={{
          height: "64px",
          backgroundColor: "#004aad",
          borderColor: "#0a0b6e",
          color: "#004aad"
        }}
      >
        {/* Left Group: 1PLACEE Logo + Location Pill with Name */}
        <div className="flex items-center gap-1 sm:gap-4 max-lg:w-full max-lg:justify-between lg:shrink-0 z-30">
          <Link
            href="/"
            className="flex items-center  transition select-none py-0.5 h-12.5 overflow-hidden"
          >
            <img
              src="/logo.png?v=2"
              alt="1Placee-bus"
              className="px-1 py-1 h-10 sm:h-11 w-28.75 bg-white rounded-3xl  object-contain drop-shadow-xs"
            />
          </Link>

          {/* Location Pill Button */}
          <div className="relative" ref={locationRef}>
            <button
              type="button"
              onClick={() => setIsLocationOpen(!isLocationOpen)}
              aria-label="Location"
              style={{ height: "33.6px" }}
              className={`topnav-glass-btn group flex items-center gap-2 px-3 py-1 rounded-full border shadow-sm cursor-pointer select-none ${isLocationOpen ? "is-active" : ""}`}
            >
              <MapPin className="w-5 h-5 text-white stroke-2 shrink-0" />
              <div className="flex flex-col text-left leading-tight">
                <span className="font-bold text-sm sm:text-[15px] text-white truncate max-w-32.5">
                  {selectedLocation}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-white shrink-0 ml-0.5" />
            </button>

            {isLocationOpen && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 text-slate-800 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
                {/* Top Search City or Pincode */}
                <div className="p-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 focus-within:border-[#004aad] focus-within:bg-white transition">
                    <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={locationSearch}
                      onChange={(e) => setLocationSearch(e.target.value)}
                      placeholder="Search city or pincode..."
                      className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none"
                    />
                  </div>
                </div>

                {/* Use my current location */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLocation("Chennai, TN");
                    setLocationSearch("");
                    setIsLocationOpen(false);
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs font-bold text-[#004aad] hover:bg-blue-50/70 flex items-center gap-2 border-b border-slate-100 cursor-pointer transition"
                >
                  <LocateFixed className="w-4 h-4 shrink-0" />
                  <span>Use my current location</span>
                </button>

                {/* Scrollable Cities in India */}
                <div className="max-h-56 overflow-y-auto show-scrollbar py-1">
                  {INDIAN_CITIES.filter((city) =>
                    city.toLowerCase().includes(locationSearch.toLowerCase())
                  ).map((city) => {
                    const isSelected = selectedLocation === city;
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => {
                          setSelectedLocation(city);
                          setLocationSearch("");
                          setIsLocationOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-xs flex items-center justify-between transition cursor-pointer ${isSelected
                          ? "bg-blue-50/60 text-[#004aad] font-bold"
                          : "text-slate-700 hover:bg-slate-50 font-medium"
                          }`}
                      >
                        <span>{city}</span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-[#004aad] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center Group: Eclipse Container with Four Buttons: Home, B2B, B2C, Orders */}
        <div
          style={{
            backgroundColor: "rgba(1, 1, 10, 0.14)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            borderColor: "rgba(255, 255, 255, 0.28)",
          }}
          className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 p-1 rounded-full border shadow-sm z-10 pointer-events-auto"
        >
          <Link
            href="/"
            style={
              isHomeActive
                ? {
                  backgroundColor: "rgba(255, 255, 255, 0.13)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.35)",
                  color: "#ffffff",
                }
                : undefined
            }
            className={`px-4 sm:px-5 py-1.5 rounded-full font-bold text-[13px] sm:text-sm transition duration-200 cursor-pointer ${isHomeActive
              ? "shadow-sm"
              : "center-nav-inactive"
              }`}
          >
            Home
          </Link>
          <Link
            href="/b2b"
            style={
              isB2bActive
                ? {
                  backgroundColor: "rgba(255, 255, 255, 0.13)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.35)",
                  color: "#ffffff",
                }
                : undefined
            }
            className={`px-4 sm:px-5 py-1.5 rounded-full font-bold text-[13px] sm:text-sm transition duration-200 cursor-pointer ${isB2bActive
              ? "shadow-sm"
              : "center-nav-inactive"
              }`}
          >
            B2B
          </Link>
          <Link
            href="/b2c-gst"
            style={
              isB2cActive
                ? {
                  backgroundColor: "rgba(255, 255, 255, 0.13)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.35)",
                  color: "#ffffff",
                }
                : undefined
            }
            className={`px-4 sm:px-5 py-1.5 rounded-full font-bold text-[13px] sm:text-sm transition duration-200 cursor-pointer ${isB2cActive
              ? "shadow-sm"
              : "center-nav-inactive"
              }`}
          >
            B2C
          </Link>
          <Link
            href="/orders"
            style={
              isOrdersActive
                ? {
                  backgroundColor: "rgba(255, 255, 255, 0.13)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.35)",
                  color: "#ffffff",
                }
                : undefined
            }
            className={`px-4 sm:px-5 py-1.5 rounded-full font-bold text-[13px] sm:text-sm transition duration-200 cursor-pointer ${isOrdersActive
              ? "shadow-sm"
              : "center-nav-inactive"
              }`}
          >
            Orders
          </Link>
        </div>

        {/* Right Group: Sell Store Pill + Bell Notification + Wishlist + Cart + Profile + Bittool */}
        <div className="flex items-center gap-1 sm:gap-1.5 max-lg:w-full max-lg:justify-between lg:shrink-0 z-20">
          {/* 1. Sell Button */}
          <Link
            href="/sell"
            aria-label="Sell"
            title="Sell on 1PLACEE"
            style={{ height: "33.6px" }}
            className={`topnav-glass-btn flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full border shadow-sm cursor-pointer select-none text-white ${pathname.startsWith("/sell") ? "is-active" : ""}`}
          >
            <Store className="w-5 h-5 text-white stroke-2 shrink-0" />
            <span className="font-bold text-sm sm:text-[15px] text-white leading-tight">
              Sell
            </span>
          </Link>

          {/* 3. Notification Bell + Dropdown */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setIsNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              title="Notifications"
              style={{ height: "33.6px", width: "33.6px" }}
              className={`topnav-glass-btn rounded-full flex items-center justify-center border shadow-sm cursor-pointer relative ${isNotifOpen ? "is-active" : ""
                }`}
            >
              <Bell className="w-5 h-5 text-white stroke-2 transition-colors" />
              {unreadNotifCount > 0 && (
                <span
                  suppressHydrationWarning
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.25)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(255, 255, 255, 0.45)",
                    color: "#ffffff",
                  }}
                  className="absolute -top-1 -right-1 font-black text-[11px] w-3.5 h-3.5 rounded-full flex items-center justify-center shadow"
                >
                  {unreadNotifCount}
                </span>
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 text-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-slate-900">Business Notifications</span>
                    {unreadNotifCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#004aad] text-white text-[10px] font-bold">
                        {unreadNotifCount} Unread
                      </span>
                    )}
                  </div>
                  {unreadNotifCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                      }
                      className="text-[11px] font-bold text-[#004aad] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="px-4 py-2 border-b border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setNotifFilter("all")}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${notifFilter === "all"
                      ? "bg-[#004aad] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                  >
                    All ({notifications.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotifFilter("unread")}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${notifFilter === "unread"
                      ? "bg-[#004aad] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                  >
                    Unread ({unreadNotifCount})
                  </button>
                </div>

                <div className="max-h-64 overflow-y-auto show-scrollbar divide-y divide-slate-100">
                  {notifications
                    .filter((n) => (notifFilter === "unread" ? n.unread : true))
                    .map((n) => (
                      <Link
                        key={n.id}
                        href={n.href}
                        onClick={() => {
                          setNotifications((prev) =>
                            prev.map((item) =>
                              item.id === n.id ? { ...item, unread: false } : item
                            )
                          );
                          setIsNotifOpen(false);
                        }}
                        className={`block px-4 py-3 transition hover:bg-slate-50 ${n.unread ? "bg-blue-50/50" : "bg-white"
                          }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5 flex-wrap">
                            {n.unread && (
                              <span className="w-2 h-2 rounded-full bg-[#004aad] shrink-0" />
                            )}
                            <span
                              className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wide shrink-0 ${n.source === "RFQ"
                                ? "bg-purple-100 text-purple-700"
                                : n.source === "B2B"
                                  ? "bg-blue-100 text-[#004aad]"
                                  : n.source === "SELL"
                                    ? "bg-amber-100 text-amber-800"
                                    : n.source === "B2C"
                                      ? "bg-emerald-100 text-emerald-700"
                                      : "bg-slate-100 text-slate-700"
                                }`}
                            >
                              {n.source}
                            </span>
                            <span>{n.title}</span>
                          </p>
                          <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{n.desc}</p>
                      </Link>
                    ))}
                  {notifFilter === "unread" && unreadNotifCount === 0 && (
                    <div className="py-8 text-center text-xs text-slate-500">
                      All caught up! No unread business notifications.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 4. Wishlist Button */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            title="Wishlist"
            style={{ height: "33.6px", width: "33.6px" }}
            className={`topnav-glass-btn rounded-full flex items-center justify-center border shadow-sm cursor-pointer relative ${pathname.startsWith("/wishlist") ? "is-active" : ""}`}
          >
            <Heart className="w-5 h-5 text-white stroke-2 fill-transparent" />
            <span
              suppressHydrationWarning
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.25)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.45)",
                color: "#ffffff",
              }}
              className="absolute -top-1 -right-1 font-black text-[10px] w-3.5 h-3.5 rounded-full flex items-center justify-center shadow"
            >
              1
            </span>
          </Link>

          {/* 5. Cart Button with Badge */}
          <Link
            href="/cart"
            aria-label="Cart"
            title="Cart"
            style={{ height: "33.6px", width: "33.6px" }}
            className={`topnav-glass-btn rounded-full flex items-center justify-center border shadow-sm cursor-pointer relative ${pathname.startsWith("/cart") ? "is-active" : ""}`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 2h3.2l2.4 11.5a1.8 1.8 0 0 0 1.8 1.5h10.4a1.8 1.8 0 0 0 1.8-1.4l1.6-7.6H5" />
              <line x1="9.5" y1="7" x2="9.5" y2="12" strokeWidth="2" />
              <line x1="13" y1="7" x2="13" y2="12" strokeWidth="2" />
              <line x1="16.5" y1="7" x2="16.5" y2="12" strokeWidth="2" />
              <circle cx="8.5" cy="19.5" r="1.5" fill="currentColor" stroke="none" />
              <circle cx="17.5" cy="19.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            <span
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.25)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.45)",
                color: "#ffffff",
              }}
              className="absolute -top-1 -right-1 font-black text-[10px] w-3.5 h-3.5 rounded-full flex items-center justify-center shadow"
            >
              1
            </span>
          </Link>

          {/* 6. Profile with Icon + Name + Dropdown (or Sign In when logged out) */}
          <div ref={profileMenuRef} className="relative">
            {isLoggedIn ? (
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                aria-label="Profile"
                style={{ height: "33.6px" }}
                className={`topnav-glass-btn flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full border shadow-sm text-white cursor-pointer select-none ${isProfileMenuOpen ? "is-active" : ""}`}
              >
                <span
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.18)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(255, 255, 255, 0.35)",
                  }}
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                >
                  <User className="w-3.5 h-3.5 text-white stroke-[2.2]" />
                </span>
                <div className="flex flex-col text-left leading-tight  sm:flex">
                  <span className="font-bold text-sm sm:text-[15px] text-white max-w-21.25 max-lg:hidden">
                    Vinothkumar
                  </span>
                </div>
                <ChevronDown className=" w-3.5 h-3.5 ml-1 text-white" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSignIn}
                aria-label="Sign in"
                style={{ height: "33.6px" }}
                className="topnav-glass-btn flex items-center gap-1.5 px-3.5 py-1 rounded-full border shadow-sm text-white cursor-pointer select-none font-bold text-xs sm:text-sm"
              >
                <User className="w-4 h-4 text-white stroke-[2.2]" />
                <span>Sign in</span>
              </button>
            )}

            {isProfileMenuOpen && (
              <div
                style={{ width: "280px" }}
                className="absolute right-0 mt-2 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 text-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
              >
                {/* Top Avatar + Name + Email + Manage your account */}
                <div className="px-5 pt-6 pb-5 flex flex-col items-center text-center border-b border-slate-100">
                  <div className="relative mb-3">
                    <div
                      style={{ backgroundColor: "#1a73e8", color: "#ffffff" }}
                      className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black shadow-sm"
                    >
                      V
                    </div>
                    <span
                      style={{ top: "-2px", right: "-2px" }}
                      className="absolute w-6 h-6 rounded-full bg-white border border-slate-200 shadow-xs flex items-center justify-center text-slate-600"
                    >
                      <Camera className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <p className="text-base font-black text-slate-900 leading-tight">
                    Vinothkumar
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    vinothkumar@1place.in
                  </p>

                  <Link
                    href="/orders"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="mt-4 px-5 py-2 rounded-full border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-2 transition"
                  >
                    <User className="w-3.5 h-3.5 text-slate-600" />
                    <span>Manage your account</span>
                  </Link>
                </div>

                {/* Middle Actions (Manage Branches & Manage SubIDs removed) */}
                <div className="py-2 border-b border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="w-full px-5 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-3 cursor-pointer transition"
                  >
                    <svg className="w-4 h-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="8.5" cy="7" r="4" />
                      <line x1="20" y1="8" x2="20" y2="14" />
                      <line x1="23" y1="11" x2="17" y2="11" />
                    </svg>
                    <span>Add another account</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full px-5 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-3 cursor-pointer transition"
                  >
                    <svg className="w-4 h-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span>Sign out of all accounts</span>
                  </button>
                </div>

                {/* Bottom Sign Out */}
                <div className="py-2">
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full px-5 py-2.5 text-center text-xs font-black text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-2 cursor-pointer transition"
                  >
                    <svg className="w-4 h-4 text-rose-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span>Sign out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Vertical Divider Line */}
          <div className="h-7 w-[1.5px] bg-white/30 ml-0.5 mr-1.5" />

          {/* 7. Bittool / Preferences Icon Button */}
          <button
            type="button"
            onClick={toggleQuickSidebar}
            aria-label="Preferences & Bittool"
            title="Preferences & Bittool"
            style={{ height: "33.6px", width: "33.6px" }}
            className={`topnav-glass-btn rounded-full flex items-center justify-center border shadow-sm cursor-pointer overflow-hidden mr-1.5 ${isQuickBarOpen ? "is-active" : ""
              }`}
          >
            <img
              src="/bittool-icon.png"
              alt="Bittool"
              style={{ filter: "brightness(0) invert(1)" }}
              className="w-5 h-5 object-contain"
            />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TIER 2: Subnav Ribbon (48px height) */}
      {/* Left: Categories button; Center: Big Search Bar; Right: Help&Support & Settings */}
      {/* ========================================================================= */}
      <div
        style={{
          height: "48px",
          backgroundColor: "#f0f0fbff"
        }}
        className="bg-white pl-4 sm:pl-4 pr-4 sm:pr-4 py-1 flex items-center justify-between gap-3 text-[13px] h-12 border-b border-gray-200/80 shadow-2xs relative z-10 select-none"
      >
        {/* Left Side: Categories Button & Expandable Search Bar */}
        {!isHomeActive ? (
          <div className="flex items-center gap-2 shrink-0 z-10">
            <div
              className="relative shrink-0"
              ref={categoriesRef}
              onClick={(e) => {
                if (isB2cActive) {
                  // In B2C mode, navigate directly to 1PLACEE-FE Categories page
                  router.push("/categories");
                } else {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsCategoriesOpen((prev) => !prev);
                }
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  if (isB2cActive) {
                    // In B2C mode, navigate directly to 1PLACEE-FE Categories page
                    router.push("/categories");
                  } else {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsCategoriesOpen((prev) => !prev);
                  }
                }}
                aria-label="All Categories"
                style={{ fontSize: "14px" }}
                className={`subnav-glass-btn h-8 w-auto font-bold flex px-5 py-1 rounded-full cursor-pointer select-none text-sm sm:text-[17px] shadow-xs active:scale-[0.98] ${isCategoriesOpen ? "is-active" : ""}`}
              >
                <span className="pb-1 pointer-events-none">Categories</span>
              </button>
            </div>

            {/* Expandable Search Bar right next to Categories */}
            <div
              ref={searchContainerRef}
              className="relative flex items-center"
              style={{ marginLeft: "6px" }}
            >
              {isSearchOpen ? (
                <div
                  className="flex items-center animate-in fade-in slide-in-from-left-2 duration-200"
                  style={{ width: "386px", height: "32px" }}
                >
                  <form
                    onSubmit={handleSearchSubmit}
                    className="w-full h-8 subnav-blue-search-container relative"
                    style={{ height: "32px" }}
                  >
                    {/* Left Search Type Dropdown trigger */}
                    <div className="relative shrink-0 pl-1 h-8" ref={searchTypeRef}>
                      <button
                        type="button"
                        onClick={() => setIsSearchTypeOpen(!isSearchTypeOpen)}
                        className="flex items-center gap-1.5 pl-3 pr-2.5 py-1 text-slate-800 hover:text-[#004aad] text-[13px] font-bold transition select-none cursor-pointer h-full"
                      >
                        <span className="truncate max-w-18.75">{searchType}</span>
                        <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${isSearchTypeOpen ? "rotate-180 text-[#004aad]" : ""}`} />
                      </button>

                      {/* Dropdown Menu */}
                      {isSearchTypeOpen && (
                        <div className="absolute top-12 left-0 w-42.5 border bg-white rounded-2xl shadow-2xl border-slate-200/90 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">

                          <button
                            type="button"
                            onClick={() => { setSearchType("Products"); setIsSearchTypeOpen(false); }}
                            className={`w-full flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-left transition ${searchType === "Products"
                              ? "bg-blue-50/70 text-[#004aad]"
                              : "text-slate-700 hover:bg-slate-50 hover:text-[#004aad]"
                              }`}
                          >
                            <span>Products</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => { setSearchType("Suppliers"); setIsSearchTypeOpen(false); }}
                            className={`w-full flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-left transition ${searchType === "Suppliers"
                              ? "bg-blue-50/70 text-[#004aad]"
                              : "text-slate-700 hover:bg-slate-50 hover:text-[#004aad]"
                              }`}
                          >
                            <span>Suppliers</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => { setSearchType("Audited Factory"); setIsSearchTypeOpen(false); }}
                            className={`w-full flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-left transition ${searchType === "Audited Factory"
                              ? "bg-blue-50/70 text-[#004aad]"
                              : "text-slate-700 hover:bg-slate-50 hover:text-[#004aad]"
                              }`}
                          >
                            <span>Audited Factory</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Vertical Divider Line */}
                    <div className="w-px h-5 bg-slate-200 shrink-0" />

                    {/* Main Search Input */}
                    <input
                      type="text"
                      autoFocus
                      placeholder={searchType === "AI Mode" ? "Ask AI to find products..." : "Enter Product or Service to search."}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 min-w-0 pl-3 pr-2 bg-transparent text-slate-800 placeholder:text-slate-400 text-[13px] outline-none font-normal h-full"
                    />

                    {/* Voice Search (Mic) Icon */}
                    <button
                      type="button"
                      aria-label="Voice Search"
                      title="Search by voice"
                      className="p-1.5 mr-1 text-slate-400 hover:text-[#1559ac] transition shrink-0 cursor-pointer"
                    >
                      <Mic className="w-4 h-4 stroke-2" />
                    </button>

                    {/* Right Search Button */}
                    <button
                      type="submit"
                      aria-label="Search"
                      title="Search"
                      className="subnav-blue-search-btn shrink-0 cursor-pointer"
                    >
                      <Search className="w-4 h-4 text-white stroke-[2.5]" />
                    </button>
                  </form>
                </div>
              ) : (
                /* Search Pill Button (Icon + Search Text) */
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  aria-label="Open Search"
                  title="Search"
                  className="subnav-glass-btn h-8 px-3.5 rounded-full flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold cursor-pointer shrink-0"
                >
                  <Search className="w-4 h-4 stroke-[2.2]" />
                  <span>Search</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar z-10">
            {selectedShortcutIds.map((id) => {
              const sc = AVAILABLE_HOME_SHORTCUTS.find((item) => item.id === id);
              if (!sc) return null;
              const IconComp =
                sc.id === "add-products"
                  ? Package
                  : sc.id === "manage-orders"
                    ? ClipboardList
                    : sc.id === "rfq-market"
                      ? Target
                      : sc.id === "buyer-messages"
                        ? MessageSquare
                        : sc.id === "b2c-gst"
                          ? Store
                          : Settings;

              return (
                <Link
                  key={sc.id}
                  href={sc.href}
                  className={`subnav-glass-btn h-8 px-3.5 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 ${pathname.startsWith(sc.href) ? "is-active" : ""
                    }`}
                >
                  <IconComp className="w-3.5 h-3.5 text-[#004aad]" />
                  <span>{sc.label}</span>
                </Link>
              );
            })}

            {/* 4th Button: + Shortcut (opens Manage Shortcuts modal) */}
            <button
              type="button"
              onClick={() => setIsShortcutModalOpen(true)}
              className="h-8 px-3.5 rounded-full border border-dashed border-[#004aad]/50 bg-white/70 hover:bg-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer text-[#004aad] transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Shortcut</span>
            </button>

            {/* Manage Shortcuts Modal */}
            {isShortcutModalOpen && (
              <div className="fixed inset-0 z-100 bg-black/40 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-200 w-full max-w-md overflow-hidden">
                  <div className="px-5 pt-4 pb-3 border-b border-gray-100 flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-black text-gray-900">Manage Shortcuts</h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Select quick actions for your dashboard.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsShortcutModalOpen(false)}
                      className="p-1 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 space-y-2.5 max-h-[60vh] overflow-y-auto">
                    <p className="text-[11px] font-bold tracking-wider text-[#004aad] uppercase">
                      {selectedShortcutIds.length} / 3 SELECTED
                    </p>

                    {AVAILABLE_HOME_SHORTCUTS.map((sc) => {
                      const isSelected = selectedShortcutIds.includes(sc.id);
                      const isDisabled = !isSelected && selectedShortcutIds.length >= 3;
                      const IconComp =
                        sc.id === "add-products"
                          ? Package
                          : sc.id === "manage-orders"
                            ? ClipboardList
                            : sc.id === "rfq-market"
                              ? Target
                              : sc.id === "buyer-messages"
                                ? MessageSquare
                                : sc.id === "b2c-gst"
                                  ? Store
                                  : Settings;

                      return (
                        <button
                          key={sc.id}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => toggleHomeShortcut(sc.id)}
                          className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition cursor-pointer ${isSelected
                            ? "border-[#004aad] bg-blue-50/70"
                            : isDisabled
                              ? "border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed"
                              : "border-gray-200 bg-gray-50/60 hover:border-blue-300"
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center ${isSelected
                                ? "bg-[#004aad]/15 text-[#004aad]"
                                : "bg-white text-gray-600 border border-gray-200"
                                }`}
                            >
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div>
                              <p
                                className={`text-xs font-bold ${isSelected ? "text-[#004aad]" : "text-gray-900"
                                  }`}
                              >
                                {sc.label}
                              </p>
                              <p className="text-[10px] text-gray-500">Page Link</p>
                            </div>
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center border ${isSelected
                              ? "border-[#004aad] bg-[#004aad] text-white"
                              : "border-gray-300 text-gray-400"
                              }`}
                          >
                            {isSelected ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-4 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={() => setIsShortcutModalOpen(false)}
                      className="w-full py-2.5 rounded-xl bg-[#004aad] hover:bg-[#003a8c] text-white text-xs font-bold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Right Fixed Group: RFQ + Messages (Only in B2B/Wholesale modes) + Help&Support + Settings */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0 pl-1 z-10">
          {/* RFQ & Messages: Only visible in B2B mode, removed on Home and B2C */}
          {isB2bActive && (
            <>
              {/* 1. RFQ Button */}
              <Link
                href="/rfq"
                aria-label="Post My RFQ"
                className={`subnav-glass-btn flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs sm:text-[12.5px] font-semibold cursor-pointer select-none group ${pathname.startsWith("/rfq") ? "is-active" : ""}`}
              >
                <Target className="w-4 h-4 stroke-[2.2]" />
                <span className="hidden sm:inline">RFQ</span>
              </Link>

              {/* 2. Messages Button */}
              <Link
                href="/messages"
                aria-label="Messages"
                className={`subnav-glass-btn flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs sm:text-[12.5px] font-semibold cursor-pointer select-none group ${pathname.startsWith("/messages") ? "is-active" : ""}`}
              >
                <Mail className="w-4 h-4 stroke-[2.2]" />
                <span className="hidden sm:inline">Messages</span>
              </Link>
            </>
          )}

          {/* 3. Help & Support */}
          <Link
            href="/help-support"
            aria-label="Help & Support"
            className={`subnav-glass-btn flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs sm:text-[12.5px] font-semibold cursor-pointer select-none group ${pathname.startsWith("/help-support") ? "is-active" : ""}`}
          >
            <Headset className="w-4 h-4 stroke-[2.2]" />
            <span className="hidden sm:inline">Help&amp;Support</span>
          </Link>

          {/* 4. Settings */}
          <Link
            href="/settings"
            aria-label="Settings"
            className={`subnav-glass-btn flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs sm:text-[12.5px] font-semibold cursor-pointer select-none group ${pathname.startsWith("/settings") ? "is-active" : ""}`}
          >
            <Settings className="w-4 h-4 stroke-[2.2]" />
            <span className="hidden sm:inline">Settings</span>
          </Link>
        </div>
      </div>

      {/* Categories Slide Carousel Container (3 Slides x 15 Cards = 45 Categories) */}
      <div ref={megaMenuRef}>
        <CategoriesCarouselMegaMenu
          isOpen={isCategoriesOpen}
          onClose={() => setIsCategoriesOpen(false)}
        />
      </div>
    </header>
  );
};
