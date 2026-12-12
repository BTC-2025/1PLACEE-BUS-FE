"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { BusinessNavbar } from "@/components/BusinessNavbar";
import { BusinessFooter } from "@/components/BusinessFooter";
import { ChevronDown, ArrowRight } from "lucide-react";

interface MiniProduct {
  title: string;
  price: string;
  image: string;
}

interface SubSector {
  title: string;
  products: MiniProduct[];
}

interface SectorBlock {
  heading: string;
  columns: SubSector[];
}

export default function CityBusinessDirectoryPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const citySlug = typeof params?.city === "string" ? params.city : "delhi";
  const cityName =
    searchParams.get("name") ||
    citySlug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const sectors: SectorBlock[] = [
    {
      heading: "Apparel & Fashion Accessories",
      columns: [
        {
          title: `Bags in ${cityName}`,
          products: [
            { title: "Artklim Geometric Pattern Women Clutch Bag", price: "Price: ₹ 1,799 / Piece", image: "https://placehold.co/80x80/f8fafc/334155?text=Bag" },
            { title: "Blue Beans Filled Luxury Bean Bag With Footstool", price: "Price: ₹ 1,699 - ₹ 2,499 / Piece", image: "https://placehold.co/80x80/eff6ff/1d4ed8?text=Bean" },
            { title: "Craftstages Embroidery Traditional Potli Bag", price: "Price: ₹ 145 / Piece", image: "https://placehold.co/80x80/fef2f2/b91c1c?text=Potli" },
            { title: "Silk Bags Steb - 07", price: "Get Latest Price", image: "https://placehold.co/80x80/fff7ed/c2410c?text=Silk" },
          ],
        },
        {
          title: `Ladies Bags in ${cityName}`,
          products: [
            { title: "Urbania Fashions Designer Polyester Clutch Bag", price: "Price: ₹ 2,999 - ₹ 3,599 / piece", image: "https://placehold.co/80x80/fefce8/a16207?text=Clutch" },
            { title: "Craftstages Raw Silk Ethnic Clutch Purse", price: "Price: ₹ 215 / Piece", image: "https://placehold.co/80x80/f0fdf4/15803d?text=Purse" },
            { title: "Artklim Multicolour Boho Women Printed Bag", price: "Price: ₹ 1,799 / piece", image: "https://placehold.co/80x80/f5f3ff/6d28d9?text=Boho" },
            { title: "Lowellcraft Thread Embroidered Clutch Bag", price: "Get Latest Price", image: "https://placehold.co/80x80/fff1f2/be123c?text=Thread" },
          ],
        },
        {
          title: `Ladies Wear in ${cityName}`,
          products: [
            { title: "Knitted Lycra Ladies Top in Sizes XS to XL", price: "Price: ₹ 335 - ₹ 391 / piece", image: "https://placehold.co/80x80/fdf2f8/be185d?text=Top" },
            { title: "Red Krishika Kreations Cotton Ladies Kurties", price: "Price: ₹ 300 / piece", image: "https://placehold.co/80x80/fef2f2/dc2626?text=Kurti" },
            { title: "Cotton Women Top Regular Fit Short Sleeve", price: "Price: ₹ 130 - ₹ 140 / piece", image: "https://placehold.co/80x80/f8fafc/334155?text=Cotton" },
            { title: "Stylish Striped Classy Women Shorts", price: "Price: ₹ 129 - ₹ 309 / piece", image: "https://placehold.co/80x80/f1f5f9/0f172a?text=Shorts" },
          ],
        },
        {
          title: `Fashion Handbags in ${cityName}`,
          products: [
            { title: "VAB5 Black PU Handbag Multi-Coloured", price: "Price: ₹ 600 / Piece", image: "https://placehold.co/80x80/f1f5f9/334155?text=PU" },
            { title: "Urbania Fashions Polyester Alicia Long Bag", price: "Price: ₹ 2,999 - ₹ 3,599 / piece", image: "https://placehold.co/80x80/fefce8/a16207?text=Long" },
            { title: "Craftstages International Ethnic Clutch Purse", price: "Price: ₹ 215 / Piece", image: "https://placehold.co/80x80/f0fdf4/15803d?text=Ethnic" },
            { title: "Artklim Geometric Clutch Bag, Color: Black", price: "Price: ₹ 1,799 / Piece", image: "https://placehold.co/80x80/f8fafc/1e293b?text=Geo" },
          ],
        },
      ],
    },
    {
      heading: "Real Estate, Building, Construction Material & Services",
      columns: [
        {
          title: `Faucet in ${cityName}`,
          products: [
            { title: "Silver Azaro Polished Stainless Steel Bib Cock", price: "Price: ₹ 830 / Piece", image: "https://placehold.co/80x80/f8fafc/334155?text=Faucet" },
            { title: "Polished Ok PBT Plastic Bib Cock, Single Handle", price: "Get Latest Price", image: "https://placehold.co/80x80/f1f5f9/475569?text=Bib" },
          ],
        },
        {
          title: `Bathroom Fittings in ${cityName}`,
          products: [
            { title: "MSP 1514 Center Hole Basin Mixer", price: "Get Latest Price", image: "https://placehold.co/80x80/eff6ff/1d4ed8?text=Mixer" },
            { title: "Fuxion Overhead Shower & Valve Set", price: "Get Latest Price", image: "https://placehold.co/80x80/f8fafc/334155?text=Shower" },
          ],
        },
        {
          title: `Clamps in ${cityName}`,
          products: [
            { title: "Kliptech Mild Steel SS Hose Clamps", price: "Price: ₹ 20 / Piece", image: "https://placehold.co/80x80/f1f5f9/334155?text=Clamp" },
            { title: "Metal Single Pin Clamp 110, For Hospital", price: "Get Latest Price", image: "https://placehold.co/80x80/f8fafc/475569?text=Pin" },
          ],
        },
        {
          title: `Prefabricated Structures in ${cityName}`,
          products: [
            { title: "Modular Curved Auditorium Tensile Structure", price: "Price: ₹ 300 / Square Meter", image: "https://placehold.co/80x80/f0fdf4/15803d?text=Tent" },
            { title: "Miri Piri Architectural Tensile Structure", price: "Get Latest Price", image: "https://placehold.co/80x80/eff6ff/1d4ed8?text=Prefab" },
          ],
        },
      ],
    },
  ];

  const faqs = [
    `What is the ${cityName} Business Directory?`,
    `How can I find reliable manufacturers in ${cityName}?`,
    `Is business listing in ${cityName} free?`,
    `What types of businesses are listed in the ${cityName} Business Directory?`,
    `Are suppliers in ${cityName} verified?`,
    `Why should buyers use the ${cityName} Business Directory?`,
    `How can I find B2B companies in ${cityName}?`,
  ];

  const directoryGroups = [
    {
      heading: "Industrial Supplies",
      cards: [
        { name: "Metal Forgings", desc: "Forged Components, Steel Forgings, Forged Wheel" },
        { name: "Electronic Enclosures", desc: "Metal Enclosure, Plastic Enclosure, Electric Enclosures, Electrical Cabinets" },
        { name: "Bolts", desc: "Anchor Bolts, Stainless Steel Bolts, Hex Bolts, Steel Bolt, Metal Bolts" },
        { name: "Rivets", desc: "Metal Rivets, Blind Rivets, Copper Rivets, Aluminium Rivets" },
        { name: "Screws", desc: "Stainless Steel Screw, Drywall Screw, Self Drilling Screw, Tapping Screws" },
        { name: "Bitumen Washer", desc: "Lock Washers, Plain Washer, Flat Washers, Rubber Washers" },
      ],
    },
    {
      heading: "Apparel & Fashion Accessories",
      cards: [
        { name: "Synthetic Fabrics", desc: "Rayon Fabric, Satin Fabric, Faux Fur Fabric, Polyester Viscose Fabric" },
        { name: "Natural Fabrics", desc: "Printed Cotton Fabric, Plain Cotton Fabric, Linen Fabric, Chanderi Fabric" },
        { name: "Beachwear", desc: "Pareos, Beach Pareos, Ladies Pareos, Polyester Pareos, Beach Scarves" },
        { name: "Leather Cases", desc: "Leather Passport Covers, Leather Key Cases, Leather Phone Case" },
        { name: "Buttons", desc: "Natural Buttons, Metal Buttons, Garment Buttons, Plastic Buttons" },
        { name: "Embroidered Fabric", desc: "Embroidered Net Fabrics, Cotton Embroidered Fabric, Embroidered Silk Fabric" },
        { name: "Cotton Fabric", desc: "Plain Cotton Fabric, Polycotton Fabric, Dyed Cotton Fabric, Cotton Cambric" },
        { name: "Silk Fabric", desc: "Printed Silk Fabric, Plain Silk Fabrics, Chanderi Silk Fabric, Cotton Silk" },
        { name: "Garment Accessories", desc: "Metal Slider, Garment Sizers, Pom Pom Toy, Hook Eye Tape" },
        { name: "Indian Saree", desc: "Ethnic Sarees, Ready To Wear Saree, Net Sarees, Traditional Sarees" },
      ],
    },
    {
      heading: "Industrial Machinery & Plant Equipment",
      cards: [
        { name: "Drilling Tools", desc: "Revolving Centre, Downhole Equipment, Drill Drifts, Coupling Sleeve" },
        { name: "Hydraulic Component", desc: "Piston Seals, Hydraulic Manifold Block, Hydraulic Pullers, Hydraulic Trainer Kit" },
        { name: "Heat Exchangers", desc: "Cooling Tower, Cooling Tower Parts, Plate Heat Exchangers, Tube Heat Exchanger" },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <BusinessNavbar />

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 py-6 space-y-6">
        {/* Breadcrumb & Intro */}
        <div className="space-y-2">
          <p className="text-[11px] text-slate-500">
            YOU ARE IN : <Link href="/" className="text-[#004aad] hover:underline">Home</Link> /{" "}
            <span>Business Directory</span> /{" "}
            <span className="font-semibold text-slate-700">Business Directory of {cityName}</span>
          </p>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            {cityName} Business Directory
          </h1>
          <p className="text-xs text-slate-600 leading-relaxed max-w-5xl">
            Explore the leading {cityName} Business Directory, where you can effortlessly connect with verified manufacturers, suppliers, exporters, traders, and service providers across multiple industries. Whether you&apos;re searching for trusted business listings in {cityName}, bulk suppliers, or reliable industrial partners, this directory helps buyers discover genuine businesses quickly and easily.
          </p>
        </div>

        {/* Sector Product Showcase Cards (Images 1 & 2) */}
        {sectors.map((sec) => (
          <section key={sec.heading} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 className="text-base font-bold text-slate-800">{sec.heading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {sec.columns.map((col) => (
                <div key={col.title} className="space-y-3">
                  <Link
                    href={`/products?q=${encodeURIComponent(col.title)}`}
                    className="text-xs font-bold text-[#004aad] hover:underline block"
                  >
                    {col.title}
                  </Link>
                  <div className="space-y-3">
                    {col.products.map((prod) => (
                      <Link
                        key={prod.title}
                        href={`/products?q=${encodeURIComponent(prod.title)}`}
                        className="flex items-start gap-2.5 group"
                      >
                        <img
                          src={prod.image}
                          alt={prod.title}
                          className="w-12 h-12 rounded border border-slate-200 object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] text-slate-700 group-hover:text-[#004aad] line-clamp-2 leading-snug">
                            {prod.title}
                          </p>
                          <p className="text-[11px] font-bold text-slate-900 mt-0.5">
                            {prod.price}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Common Buyer Queries FAQ (Image 3) */}
        <section className="space-y-2.5">
          <h2 className="text-base font-bold text-slate-800">
            Common Buyer Queries on {cityName} Business
          </h2>
          <div className="space-y-2">
            {faqs.map((q, idx) => (
              <div key={q} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-4 py-3 text-left text-xs font-semibold text-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-50"
                >
                  <span>{q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-3 text-xs text-slate-600 border-t border-slate-100 pt-2">
                    1PLACEE Business connects you directly with verified manufacturers, wholesalers, and exporters in {cityName} with GST verification and instant quote requests.
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Category Directory Grids (Images 3 & 4) */}
        {directoryGroups.map((grp) => (
          <section key={grp.heading} className="space-y-3">
            <h2 className="text-base font-bold text-slate-800">{grp.heading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {grp.cards.map((c) => (
                <Link
                  key={c.name}
                  href={`/products?q=${encodeURIComponent(c.name)}`}
                  className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#004aad] hover:shadow-sm transition flex flex-col justify-between min-h-[104px] group"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#004aad]">
                      {c.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{c.desc}</p>
                  </div>
                  <div className="flex justify-end mt-2">
                    <ArrowRight className="w-4 h-4 text-[#004aad] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>

      <BusinessFooter />
    </div>
  );
}

