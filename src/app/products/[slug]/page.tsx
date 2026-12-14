import { notFound } from "next/navigation";
import { SellerListingDetail } from "@/components/SellerListingDetail";
import { getSellerListing, sellerListingPrefix } from "@/lib/sellerListing";
import React, { cache } from "react";
import type { Metadata } from "next";
import { BusinessNavbar } from "@/components/BusinessNavbar";
import { B2CProductDetailClient } from "./B2CProductDetailClient";

const defaultMetadata: Metadata = {
  title: "Apple iPhone 18 Pro (Desert Titanium, 256GB) - 1PLACEE Business B2C Store",
  description: "Buy Apple iPhone 18 Pro online at 1PLACEE. Exclusive GST benefits, verified supplier invoice, fast delivery, and EMI options available.",
};

const readSellerListing = cache(getSellerListing);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!slug.startsWith(sellerListingPrefix)) return defaultMetadata;
  const listing = await readSellerListing(slug.slice(sellerListingPrefix.length));
  return listing ? { title: listing.title, description: listing.description.slice(0, 160) } : {};
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  if (resolvedParams.slug.startsWith(sellerListingPrefix)) {
    const listing = await readSellerListing(resolvedParams.slug.slice(sellerListingPrefix.length));
    if (!listing) notFound();
    return <div className="min-h-screen bg-slate-50"><BusinessNavbar /><main><SellerListingDetail listing={listing} /></main></div>;
  }
  return (
    <div className="min-h-screen bg-[#f5f6f9] text-slate-800 font-sans">
      <BusinessNavbar />
      <main className="w-full">
        <B2CProductDetailClient slug={resolvedParams.slug} />
      </main>
    </div>
  );
}

