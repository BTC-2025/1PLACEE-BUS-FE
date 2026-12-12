"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { BusinessNavbar } from "@/components/BusinessNavbar";
import { BusinessFooter } from "@/components/BusinessFooter";
import { PREMIUM_BRANDS_LIST } from "@/data/b2bShowcaseSectionsData";
import {
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ThumbsUp,
  Mail,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  X,
} from "lucide-react";

interface BrandProduct {
  id: string;
  name: string;
  category: string;
  image: string;
  specs: { label: string; value: string }[];
}

interface BrandCategory {
  name: string;
  count: number;
  image: string;
  subItems: string[];
}

interface BrandProfile {
  name: string;
  location: string;
  gst: string;
  rating: string;
  about: string;
  ownership: string;
  employees: string;
  turnover: string;
  heroImages: { title: string; image: string }[];
  categories: BrandCategory[];
  products: BrandProduct[];
}

function getBrandProfile(slug: string, fallbackName: string): BrandProfile {
  const s = slug.toLowerCase();
  if (s.includes("jwi") || s.includes("jindal")) {
    return {
      name: "Jindal Textile Industries Private Limited",
      location: "Model Town, Panipat, Haryana",
      gst: "06AAFCJ8098P1ZN",
      rating: "4.6/5",
      about:
        "Jindal Textile Industries Private Limited has set a benchmark in the industry as an exporter of recycled yarn and wool. With a rich portfolio of products including acrylic blanket yarn, recycled woollen & acrylic fibre, mink blankets, we are a top manufacturer famous for our unmatched product quality.",
      ownership: "Corporation / Limited Liability Company",
      employees: "501 - 1000",
      turnover: "Above Rs. 500 Crore Approx.",
      heroImages: [
        { title: "Mink Blanket", image: "https://placehold.co/600x400/f1f5f9/1e293b?text=Mink+Blanket" },
        { title: "Acrylic Blanket Yarn", image: "https://placehold.co/600x400/fef2f2/991b1b?text=Acrylic+Yarn" },
        { title: "Woolen Sweater", image: "https://placehold.co/600x400/f5f3ff/5b21b6?text=Woolen+Sweater" },
      ],
      categories: [
        {
          name: "Blankets",
          count: 16,
          image: "https://placehold.co/300x220/fff1f2/be123c?text=Blankets",
          subItems: ["Medium Thermal Blanket", "Raschel Mink Blanket", "Printed Raschel Blankets", "Printed Mink Blankets"],
        },
        {
          name: "Yarn",
          count: 8,
          image: "https://placehold.co/300x220/ecfdf5/047857?text=Yarn",
          subItems: ["Regenerated Yarn", "Synthetic Yarn", "Weft Yarn", "Wool Blended Yarn"],
        },
        {
          name: "Sweater",
          count: 5,
          image: "https://placehold.co/300x220/f5f3ff/6d28d9?text=Sweater",
          subItems: ["Woolen Sweater", "Used Woolen Sweater", "Used Cashmere Sweater", "Plain Woollen Sweater"],
        },
        {
          name: "Yarns and Threads",
          count: 4,
          image: "https://placehold.co/300x220/eff6ff/1d4ed8?text=Yarns+%26+Threads",
          subItems: ["Designer Raschel Blanket", "Floral Raschel Blankets", "Shoddy Yarn", "Shoddy Synthetic Yarn"],
        },
      ],
      products: [
        {
          id: "jwi-1",
          name: "Synthetic Yarn - Twisted Bright Synthetic Textile Yarn",
          category: "Yarn",
          image: "https://placehold.co/300x300/f0fdf4/15803d?text=Synthetic+Yarn",
          specs: [
            { label: "Min. Order (MOQ)", value: "50 Piece" },
            { label: "Country of Origin", value: "India" },
            { label: "Technique", value: "Twisted" },
            { label: "Lustre", value: "Bright" },
            { label: "Material", value: "Synthetic" },
          ],
        },
        {
          id: "jwi-2",
          name: "Polyester Twisted Weft Yarn - Dyed Textile Yarn",
          category: "Yarn",
          image: "https://placehold.co/300x300/eff6ff/1d4ed8?text=Weft+Yarn",
          specs: [
            { label: "Min. Order (MOQ)", value: "50 Piece" },
            { label: "Country of Origin", value: "India" },
            { label: "Pattern", value: "Dyed" },
            { label: "Material", value: "Polyester" },
          ],
        },
        {
          id: "jwi-3",
          name: "Printed Mink Blanket - Heavy Winter Double Bed",
          category: "Blankets",
          image: "https://placehold.co/300x300/fff1f2/be123c?text=Mink+Blanket",
          specs: [
            { label: "Min. Order (MOQ)", value: "100 Piece" },
            { label: "Country of Origin", value: "India" },
            { label: "Material", value: "100% Polyester Mink" },
          ],
        },
        {
          id: "jwi-4",
          name: "Plain Woollen Sweater - Export Grade",
          category: "Sweater",
          image: "https://placehold.co/300x300/f5f3ff/6d28d9?text=Woollen+Sweater",
          specs: [
            { label: "Min. Order (MOQ)", value: "100 Piece" },
            { label: "Country of Origin", value: "India" },
            { label: "Material", value: "Wool Blend" },
          ],
        },
      ],
    };
  }

  return {
    name: fallbackName,
    location: "Industrial Estate, India",
    gst: "27AABCU9603R1ZM",
    rating: "4.7/5",
    about: `${fallbackName} is a leading manufacturer, exporter, and wholesale supplier on 1PLACEE Business, known for ISO-certified quality, bulk manufacturing capacity, and reliable Pan-India & global delivery.`,
    ownership: "Private Limited Company",
    employees: "250 - 500",
    turnover: "Rs. 100 - 250 Crore Approx.",
    heroImages: [
      { title: `${fallbackName} Flagship`, image: `https://placehold.co/600x400/f0fdf4/15803d?text=${encodeURIComponent(fallbackName)}` },
      { title: `${fallbackName} Bulk Pack`, image: `https://placehold.co/600x400/eff6ff/1d4ed8?text=${encodeURIComponent(fallbackName + " Bulk")}` },
    ],
    categories: [
      {
        name: "Core Products",
        count: 12,
        image: `https://placehold.co/300x220/f0fdf4/15803d?text=${encodeURIComponent(fallbackName)}`,
        subItems: [`Standard ${fallbackName}`, `Industrial ${fallbackName}`, `Export Grade`, `OEM Series`],
      },
      {
        name: "Wholesale Lots",
        count: 8,
        image: `https://placehold.co/300x220/eff6ff/1d4ed8?text=Wholesale`,
        subItems: ["Bulk Carton Pack", "Distributor Lot", "Custom Branding", "Sample Kit"],
      },
      {
        name: "Commercial Series",
        count: 6,
        image: `https://placehold.co/300x220/fff7ed/c2410c?text=Commercial`,
        subItems: ["Heavy Duty", "Pro Edition", "Eco Series", "Value Pack"],
      },
      {
        name: "Spares & Accessories",
        count: 4,
        image: `https://placehold.co/300x220/f5f3ff/6d28d9?text=Accessories`,
        subItems: ["Replacement Parts", "Packaging", "QC Kits", "Tools"],
      },
    ],
    products: [
      {
        id: `${slug}-1`,
        name: `${fallbackName} - Commercial Export Grade Series`,
        category: "Core Products",
        image: `https://placehold.co/300x300/f0fdf4/15803d?text=${encodeURIComponent(fallbackName)}`,
        specs: [
          { label: "Min. Order (MOQ)", value: "50 Units" },
          { label: "Country of Origin", value: "India" },
          { label: "Quality", value: "ISO 9001 Certified" },
        ],
      },
      {
        id: `${slug}-2`,
        name: `${fallbackName} - Wholesale Bulk Distributor Pack`,
        category: "Wholesale Lots",
        image: `https://placehold.co/300x300/eff6ff/1d4ed8?text=Wholesale+Lot`,
        specs: [
          { label: "Min. Order (MOQ)", value: "100 Packs" },
          { label: "Country of Origin", value: "India" },
          { label: "Dispatch", value: "24-48 Hours" },
        ],
      },
    ],
  };
}

export default function BrandMicrositePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = typeof params?.slug === "string" ? params.slug : "brand";
  const matchedBrand = PREMIUM_BRANDS_LIST.find((b) => b.id === slug);
  const fallbackName = searchParams.get("name") || matchedBrand?.name || slug.toUpperCase();

  const brand = useMemo(() => getBrandProfile(slug, fallbackName), [slug, fallbackName]);
  const [heroIdx, setHeroIdx] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  const visibleProducts = selectedCategory
    ? brand.products.filter((p) => p.category === selectedCategory)
    : brand.products;

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7fa]">
      <BusinessNavbar />

      {/* Brand Header Bar (Image 2 & 4) */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {matchedBrand?.logo && (
              <img src={matchedBrand.logo} alt={brand.name} className="w-12 h-12 object-contain rounded-lg border border-slate-200 p-1 bg-white" />
            )}
            <div>
              <h1 className="text-lg sm:text-xl font-black text-[#4d7c0f]">{brand.name}</h1>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {brand.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#65a30d] text-white px-3 py-1.5 rounded-lg text-xs font-bold">
            <button type="button" onClick={() => setSelectedCategory(null)} className="px-2 py-1 hover:bg-white/15 rounded cursor-pointer">
              About Us
            </button>
            <button type="button" onClick={() => setSelectedCategory(brand.categories[0]?.name || null)} className="px-2 py-1 hover:bg-white/15 rounded cursor-pointer">
              Our Products
            </button>
            <button type="button" onClick={() => setEnquiryModalOpen(true)} className="px-3 py-1 bg-white text-[#4d7c0f] rounded font-black flex items-center gap-1 cursor-pointer">
              <Mail className="w-3.5 h-3.5" /> Send Enquiry
            </button>
          </div>
        </div>

        <div className="max-w-[1320px] mx-auto px-4 pb-2 flex flex-wrap items-center justify-end gap-4 text-[11px] text-slate-600">
          <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-sky-600" /> GST: {brand.gst}</span>
          <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified</span>
          <span className="flex items-center gap-1 font-bold"><ThumbsUp className="w-3.5 h-3.5 text-slate-700" /> {brand.rating}</span>
        </div>
      </div>

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 py-6 space-y-8">
        {!selectedCategory ? (
          <>
            {/* Image 2: Hero Gallery + Welcome & Company Facts */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 flex gap-3">
                <div className="flex flex-col gap-2 w-16 shrink-0">
                  {brand.heroImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setHeroIdx(i)}
                      className={`rounded-lg overflow-hidden border-2 cursor-pointer ${heroIdx === i ? "border-[#65a30d]" : "border-slate-200"}`}
                    >
                      <img src={img.image} alt={img.title} className="w-full h-14 object-cover" />
                    </button>
                  ))}
                </div>
                <div className="flex-1 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <img
                    src={brand.heroImages[heroIdx]?.image}
                    alt={brand.heroImages[heroIdx]?.title}
                    className="w-full h-72 object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-black/55 text-white text-xs font-bold py-2 px-3 text-center">
                    {brand.heroImages[heroIdx]?.title}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-xl font-black text-[#4d7c0f]">Welcome to {brand.name}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{brand.about}</p>

                <div className="pt-2 border-t border-slate-100">
                  <h3 className="text-sm font-black text-slate-900 mb-3">Company Facts</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-bold text-slate-800">Ownership</p>
                      <p className="text-slate-500 mt-0.5">{brand.ownership}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Number of Employees</p>
                      <p className="text-slate-500 mt-0.5">{brand.employees}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Annual Turnover</p>
                      <p className="text-slate-500 mt-0.5">{brand.turnover}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Image 3: Featured Product Range */}
            <section className="space-y-4">
              <h2 className="text-xl font-black text-slate-900 text-center">Featured Product Range</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {brand.categories.map((cat) => (
                  <div key={cat.name} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md transition">
                    <img src={cat.image} alt={cat.name} className="w-full h-44 object-cover rounded-lg mb-3" />
                    <h3 className="text-sm font-black text-[#ea580c] mb-2">{cat.name}</h3>
                    <ul className="text-[11px] text-slate-600 space-y-1 mb-4 flex-1">
                      {cat.subItems.map((sub) => (
                        <li key={sub}>{sub}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(cat.name)}
                      className="w-full py-2 rounded-lg border border-[#65a30d] text-[#4d7c0f] hover:bg-[#65a30d] hover:text-white text-xs font-bold transition cursor-pointer"
                    >
                      View More
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Image 4: Category Product Detail List View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <aside className="lg:col-span-3 bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Our Products</span>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="text-[11px] font-bold text-[#4d7c0f] hover:underline cursor-pointer"
                >
                  Overview
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {brand.categories.map((cat) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`w-full text-left px-4 py-2.5 cursor-pointer transition ${
                      selectedCategory === cat.name ? "bg-lime-50 text-[#4d7c0f]" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{cat.name}</p>
                    <p className="text-[10px] text-slate-400">{cat.count} Products available</p>
                  </button>
                ))}
              </div>
            </aside>

            <div className="lg:col-span-9 space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <h2 className="text-lg font-black text-slate-900">
                  {brand.name} - {selectedCategory}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Explore verified {selectedCategory} products manufactured and supplied by {brand.name}.
                </p>
              </div>

              {visibleProducts.map((prod) => (
                <div key={prod.id} className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-4">
                    <img src={prod.image} alt={prod.name} className="w-full h-52 object-cover rounded-lg border border-slate-100" />
                  </div>
                  <div className="md:col-span-8 space-y-3">
                    <h3 className="text-base font-black text-[#4d7c0f]">{prod.name}</h3>
                    <div className="divide-y divide-slate-100 border border-slate-100 rounded-lg text-xs">
                      {prod.specs.map((sp) => (
                        <div key={sp.label} className="grid grid-cols-2 px-3 py-1.5">
                          <span className="text-slate-500">{sp.label}</span>
                          <span className="font-bold text-slate-800">{sp.value}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setEnquiryModalOpen(true)}
                      className="px-5 py-2 rounded-lg bg-[#65a30d] hover:bg-[#4d7c0f] text-white text-xs font-bold cursor-pointer"
                    >
                      Ask Latest Price &amp; Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {enquiryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900">Send Enquiry to {brand.name}</h3>
              <button type="button" onClick={() => { setEnquiryModalOpen(false); setEnquirySent(false); }} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            {enquirySent ? (
              <p className="text-xs font-bold text-emerald-700 bg-emerald-50 p-3 rounded-xl">
                Enquiry sent successfully to {brand.name}!
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEnquirySent(true);
                }}
                className="space-y-3"
              >
                <input type="text" required placeholder="Your Name / Company" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
                <input type="text" required placeholder="Required Quantity & Specs" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
                <button type="submit" className="w-full py-2 rounded-xl bg-[#65a30d] text-white text-xs font-bold cursor-pointer">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <BusinessFooter />
    </div>
  );
}

