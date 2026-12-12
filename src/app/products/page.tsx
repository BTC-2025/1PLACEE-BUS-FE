"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BusinessNavbar } from "@/components/BusinessNavbar";
import {
  Phone,
  Mail,
  ShieldCheck,
  Award,
  Clock,
  Star,
  MapPin,
  ChevronUp,
  ChevronDown,
  X,
  CheckCircle2,
  Search,
  Navigation,
} from "lucide-react";

interface B2BProductCard {
  id: string;
  cat: string;
  title: string;
  price: string;
  unit: string;
  badge?: "GLOBAL SELLER" | "STAR SELLER";
  image: string;
  specs: { label: string; value: string }[];
  seller: {
    name: string;
    location: string;
    years: number;
    rating: number;
    reviews: number;
    businessType: "Manufacturer" | "Exporter" | "Wholesaler" | "Retailer";
  };
  miniVariants: { name: string; price: string }[];
}

const B2B_CATALOG: B2BProductCard[] = [
  {
    id: "sci-1",
    cat: "measuring-instruments",
    title: "Digital Haugh Tester With Steel Body And Digital Display",
    price: "₹ 79,500",
    unit: "Piece",
    badge: "GLOBAL SELLER",
    image: "/categories/scientific/scientific-hero-banner.jpg",
    specs: [
      { label: "Body Material", value: "Stainless Steel" },
      { label: "Resolution", value: "0.0005\" / 0.01mm" },
      { label: "Type", value: "Digital Haugh Tester" },
      { label: "Weight", value: "0.5 kg" },
      { label: "Display", value: "Digital LCD Display" },
      { label: "Grade", value: "Semi-Automatic" },
    ],
    seller: {
      name: "Nunes Instruments",
      location: "Rathinapuri, Coimbatore, Tamil Nadu",
      years: 9,
      rating: 4.5,
      reviews: 30,
      businessType: "Manufacturer",
    },
    miniVariants: [
      { name: "Digital Egg Haugh Tester", price: "₹ 79,500 / Piece" },
      { name: "Digital Seed Moisture Meter", price: "₹ 8,000 - ₹ 9,500 / Piece" },
      { name: "Digital Planimeter", price: "₹ 1.18 Lakh / Piece" },
    ],
  },
  {
    id: "sci-2",
    cat: "measuring-instruments",
    title: "Honeywell Electronic Volume Corrector EVC Model EC350 For Industrial Use",
    price: "₹ 49,000",
    unit: "Piece",
    badge: "STAR SELLER",
    image: "/categories/scientific/scientific-hero-banner.jpg",
    specs: [
      { label: "Application", value: "Industrial Gas & Lab" },
      { label: "Accuracy", value: "± 0.1% FS" },
      { label: "Enclosure", value: "IP65 Weatherproof" },
      { label: "Power", value: "Lithium Battery (5 Yr)" },
    ],
    seller: {
      name: "AV Control Systems",
      location: "Pune Nagar Road, Pune, Maharashtra",
      years: 2,
      rating: 4.7,
      reviews: 18,
      businessType: "Wholesaler",
    },
    miniVariants: [
      { name: "EC350 Base Unit", price: "₹ 49,000 / Piece" },
      { name: "Pressure Transducer Kit", price: "₹ 14,500 / Piece" },
    ],
  },
  {
    id: "gen-1",
    cat: "all",
    title: "Industrial Heavy-Duty CNC Router & Precision Equipment",
    price: "₹ 2,45,000",
    unit: "Unit",
    badge: "GLOBAL SELLER",
    image: "/categories/machinery/cnc-router-large.png",
    specs: [
      { label: "Power", value: "3.5 kW Spindle" },
      { label: "Working Area", value: "1300 x 2500 mm" },
      { label: "Warranty", value: "2 Years Onsite" },
      { label: "Automation", value: "Fully Automatic" },
    ],
    seller: {
      name: "Apex Industrial Machinery",
      location: "Peenya Industrial Area, Bengaluru",
      years: 11,
      rating: 4.8,
      reviews: 64,
      businessType: "Manufacturer",
    },
    miniVariants: [
      { name: "Mini Desktop CNC", price: "₹ 85,000 / Unit" },
      { name: "4-Axis Pro CNC", price: "₹ 4.20 Lakh / Unit" },
    ],
  },
];

const RELATED_BY_CAT: Record<string, string[]> = {
  "measuring-instruments": [
    "PH Meter",
    "Electrical Measuring Instruments",
    "Osmometer",
    "Mechanical Comparator",
    "Potometer",
  ],
  default: [
    "Measuring Instruments",
    "Laboratory Equipment",
    "Weighing Scales",
    "Industrial Machinery",
    "Packaging Supplies",
  ],
};

const EXPLORE_CHIPS = [
  "Pedometer",
  "Calorie Counter",
  "Dial Gauge",
  "Refractometer",
  "Moisture Meter",
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const catParam =
    searchParams.get("cat") ||
    searchParams.get("q") ||
    searchParams.get("category") ||
    searchParams.get("product") ||
    "all";
  const readableTitle = catParam
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const [selectedBusinessType, setSelectedBusinessType] = useState<string>("ALL");
  const [selectedCity, setSelectedCity] = useState<string>("All India");
  const [citySearch, setCitySearch] = useState<string>("");
  const [revealedMobiles, setRevealedMobiles] = useState<Record<string, boolean>>({});
  const [inquiryProduct, setInquiryProduct] = useState<B2BProductCard | null>(null);
  const [inquiryQty, setInquiryQty] = useState("10");
  const [inquirySent, setInquirySent] = useState(false);

  const relatedCategories = useMemo(() => {
    if (RELATED_BY_CAT[catParam]) return RELATED_BY_CAT[catParam];
    return [
      `${readableTitle}`,
      `Organic ${readableTitle}`,
      `Wholesale ${readableTitle}`,
      `Export Grade ${readableTitle}`,
      `${readableTitle} Suppliers`,
    ];
  }, [catParam, readableTitle]);

  const filteredProducts = useMemo(() => {
    const exact = B2B_CATALOG.filter((p) =>
      catParam === "all" ? true : p.cat === catParam
    );
    const baseList: B2BProductCard[] =
      exact.length > 0
        ? exact
        : [
            {
              id: `dyn-${catParam}-1`,
              cat: catParam,
              title: `${readableTitle} - Premium Export Quality, Bulk Pack`,
              price: "Get Price Quote",
              unit: "",
              badge: "GLOBAL SELLER",
              image: `https://placehold.co/240x240/fff7ed/ea580c?text=${encodeURIComponent(readableTitle)}`,
              specs: [
                { label: "Grade / Type", value: "Commercial & Export Grade" },
                { label: "Feature", value: "ISO Certified, Tested, High Durability" },
                { label: "Country of Origin", value: "India" },
                { label: "Packaging", value: "Standard Bulk / Custom" },
                { label: "Supply Ability", value: "10,000+ Units / Month" },
              ],
              seller: {
                name: "Abir Export LLP",
                location: "Mukund Nagar, Pune",
                years: 4,
                rating: 4.4,
                reviews: 30,
                businessType: "Exporter",
              },
              miniVariants: [
                { name: `Standard ${readableTitle}`, price: "Get Quote" },
                { name: `Bulk ${readableTitle}`, price: "Get Quote" },
              ],
            },
            {
              id: `dyn-${catParam}-2`,
              cat: catParam,
              title: `Organic / Industrial ${readableTitle} - Direct Manufacturer`,
              price: "₹ 22 - ₹ 250",
              unit: "/ unit",
              badge: "STAR SELLER",
              image: `https://placehold.co/240x240/eff6ff/004aad?text=${encodeURIComponent(readableTitle)}`,
              specs: [
                { label: "MOQ", value: "500 Units" },
                { label: "Quality", value: "100% Verified" },
                { label: "Country of Origin", value: "India" },
                { label: "Delivery", value: "Pan India & Global" },
              ],
              seller: {
                name: "Agro & Industrial Direct",
                location: "Nashik, Maharashtra",
                years: 6,
                rating: 4.7,
                reviews: 54,
                businessType: "Manufacturer",
              },
              miniVariants: [
                { name: `Wholesale ${readableTitle}`, price: "₹ 22 / unit" },
                { name: `Custom ${readableTitle}`, price: "₹ 250 / unit" },
              ],
            },
            {
              id: `dyn-${catParam}-3`,
              cat: catParam,
              title: `Wholesale ${readableTitle} - Ready Stock Fast Dispatch`,
              price: "₹ 180 - ₹ 490",
              unit: "/ pack",
              image: `https://placehold.co/240x240/f0fdf4/15803d?text=${encodeURIComponent(readableTitle)}`,
              specs: [
                { label: "MOQ", value: "100 Packs" },
                { label: "Dispatch", value: "24-48 Hours" },
                { label: "Country of Origin", value: "India" },
              ],
              seller: {
                name: "Chennai Trade & Supply Co.",
                location: "Guindy, Chennai",
                years: 9,
                rating: 4.6,
                reviews: 82,
                businessType: "Wholesaler",
              },
              miniVariants: [
                { name: `Sample Pack`, price: "₹ 180 / pack" },
              ],
            },
          ];

    return baseList.filter((p) => {
      const matchBt =
        selectedBusinessType === "ALL" || p.seller.businessType === selectedBusinessType;
      const cityFilter = citySearch.trim() || (selectedCity !== "All India" ? selectedCity : "");
      const matchCity =
        !cityFilter || p.seller.location.toLowerCase().includes(cityFilter.toLowerCase());
      return matchBt && matchCity;
    });
  }, [catParam, readableTitle, selectedBusinessType, selectedCity, citySearch]);

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-3 sm:px-6 py-5">
      {/* Breadcrumb / Heading (Image 2 style) */}
      <div className="mb-3 space-y-2.5">
        <div className="flex flex-wrap items-baseline gap-2">
          <h1 className="text-lg sm:text-xl font-black text-slate-900">
            Showing results for <span className="italic text-[#004aad]">{catParam === "all" ? "All Products" : readableTitle}</span>
          </h1>
          <span className="text-xs text-slate-500">
            ( {filteredProducts.length} Products / Services Available )
          </span>
        </div>

        {/* Filter by City Bar */}
        <div className="bg-white rounded-xl border border-slate-200 px-3 py-2 flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-bold text-slate-700 shrink-0">Filter by City</span>
          <div className="relative flex items-center">
            <input
              type="text"
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              placeholder="Search City"
              className="pl-2.5 pr-7 py-1 rounded-lg border border-slate-200 text-xs w-36 focus:border-[#004aad] focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2 pointer-events-none" />
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedCity("Chennai");
              setCitySearch("");
            }}
            className="text-xs font-bold text-[#004aad] hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Near Me</span>
          </button>
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {["All India", "Delhi", "Chennai", "Pune", "Anantapur", "Pudukkottai", "Mumbai", "Hyderabad", "Bengaluru"].map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setSelectedCity(city);
                  setCitySearch("");
                }}
                className={`px-2.5 py-1 text-xs font-semibold whitespace-nowrap border-b-2 transition cursor-pointer ${
                  selectedCity === city && !citySearch
                    ? "border-[#004aad] text-[#004aad] font-bold"
                    : "border-transparent text-slate-600 hover:text-[#004aad]"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT SIDEBAR: Related Category + Business Type */}
        <aside className="lg:col-span-3 space-y-3">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <span className="text-xs font-black text-slate-800">Related Category</span>
              <ChevronUp className="w-4 h-4 text-slate-500" />
            </div>
            <div className="divide-y divide-slate-100">
              {relatedCategories.map((rc) => (
                <div
                  key={rc}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-blue-50/60 hover:text-[#004aad] cursor-pointer transition"
                >
                  {rc}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <span className="text-xs font-black text-slate-800">Business Type</span>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
            <div className="p-2 space-y-1">
              {["ALL", "Manufacturer", "Exporter", "Wholesaler", "Retailer"].map((bt) => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => setSelectedBusinessType(bt)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                    selectedBusinessType === bt
                      ? "bg-[#004aad] text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {bt === "ALL" ? "All Business Types" : bt}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN: Explore by Products + B2B Supplier Cards */}
        <div className="lg:col-span-9 space-y-4">
          {/* Explore by Products */}
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <p className="text-xs font-bold text-slate-500 mb-2">Explore by Products</p>
            <div className="flex flex-wrap gap-2">
              {EXPLORE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#004aad] hover:text-[#004aad] text-xs font-bold text-slate-700 cursor-pointer transition"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards */}
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Product Image + Vertical Ribbon */}
                <div className="md:col-span-3 relative rounded-lg overflow-hidden border border-slate-200 bg-slate-50 min-h-[180px]">
                  {p.badge && (
                    <span
                      className={`absolute top-2 left-2 z-10 px-2 py-0.5 rounded text-[10px] font-black text-white ${
                        p.badge === "GLOBAL SELLER" ? "bg-red-600" : "bg-[#004aad]"
                      }`}
                    >
                      {p.badge}
                    </span>
                  )}
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Center: Title, Price, Specs */}
                <div className="md:col-span-5 space-y-2">
                  <h2 className="text-sm sm:text-base font-black text-[#004aad] hover:underline cursor-pointer">
                    {p.title}
                  </h2>
                  <p className="text-sm font-black text-slate-900">
                    Price: {p.price}{" "}
                    <span className="text-xs font-semibold text-slate-500">/ {p.unit}</span>
                  </p>
                  <div className="space-y-1 text-xs">
                    {p.specs.map((sp) => (
                      <div key={sp.label} className="flex gap-2">
                        <span className="text-slate-500 w-28 shrink-0">{sp.label} :</span>
                        <span className="font-semibold text-slate-800">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Seller Box + View Mobile + Send Inquiry */}
                <div className="md:col-span-4 md:border-l md:border-slate-100 md:pl-4 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <p className="text-sm font-black text-[#004aad]">{p.seller.name}</p>
                    <p className="text-[11px] text-slate-500 flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{p.seller.location}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-700 pt-1">
                      <span className="flex items-center gap-0.5 text-emerald-700">
                        <ShieldCheck className="w-3.5 h-3.5" /> GST
                      </span>
                      <span className="flex items-center gap-0.5 text-[#004aad]">
                        <Award className="w-3.5 h-3.5" /> Trusted
                      </span>
                      <span className="flex items-center gap-0.5 text-slate-600">
                        <Clock className="w-3.5 h-3.5" /> {p.seller.years} Years
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="text-slate-800">
                        {p.seller.rating}/5 ({p.seller.reviews})
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedMobiles((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                      }
                      className="w-full py-2 rounded-full border border-[#004aad] text-[#004aad] hover:bg-blue-50 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>
                        {revealedMobiles[p.id] ? "+91 98422 11223" : "View Mobile"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInquiryProduct(p);
                        setInquirySent(false);
                      }}
                      className="w-full py-2 rounded-full bg-[#00a67e] hover:bg-[#008f6c] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send Inquiry</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Mini Variants Strip */}
              <div className="pt-2.5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {p.miniVariants.map((mv) => (
                  <div
                    key={mv.name}
                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between text-xs"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="font-bold text-slate-800 truncate">{mv.name}</p>
                      <p className="text-[11px] text-slate-500">{mv.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setInquiryProduct(p);
                        setInquirySent(false);
                      }}
                      className="text-[#004aad] font-bold text-[11px] shrink-0 hover:underline cursor-pointer"
                    >
                      Get Quote
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Send Inquiry Modal */}
      {inquiryProduct && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900">
                Send Inquiry to {inquiryProduct.seller.name}
              </h3>
              <button
                type="button"
                onClick={() => setInquiryProduct(null)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {inquirySent ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="text-sm font-black text-slate-900">Inquiry Sent!</p>
                <p className="text-xs text-slate-500">
                  {inquiryProduct.seller.name} will contact you shortly with a quote.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#004aad]">{inquiryProduct.title}</p>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Required Quantity ({inquiryProduct.unit})
                  </label>
                  <input
                    type="number"
                    value={inquiryQty}
                    onChange={(e) => setInquiryQty(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setInquirySent(true)}
                  className="w-full py-2.5 rounded-xl bg-[#00a67e] hover:bg-[#008f6c] text-white text-xs font-bold cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#f5f6f9] text-slate-800 font-sans flex flex-col">
      <BusinessNavbar />
      <Suspense fallback={<div className="p-8 text-xs text-slate-500">Loading products...</div>}>
        <ProductsContent />
      </Suspense>
    </div>
  );
}
