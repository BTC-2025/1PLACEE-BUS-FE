"use client";

import { ArrowUpRight, Check, Image as ImageIcon } from "lucide-react";

type Props = {
  title: string;
  category: string;
  image?: string;
  imageCount: number;
  sku: string;
  summary: string;
  retailPrice: number;
  businessPrice: number;
  stock: string;
  specCount: number;
  featureCount: number;
  invalidVideo: boolean;
  onRemoveVideo: () => void;
  checks: Array<{ label: string; step: number; ready: boolean }>;
  onEdit: (step: number) => void;
};

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 });
function format(price: number) {
  return Number.isFinite(price) && price > 0 ? currency.format(price) : "Set price";
}

export function B2CPublishReview({ title, category, image, imageCount, sku, summary, retailPrice, businessPrice, stock, specCount, featureCount, checks, invalidVideo, onRemoveVideo, onEdit }: Props) {
  return (
    <section aria-label="Listing preview" className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#12343b] px-5 py-4 text-white sm:px-7">
        <div><h2 className="text-lg font-bold">Review before publishing</h2><p className="mt-1 text-sm text-teal-100">Your listing will appear in the Retail and Business B2C storefronts.</p></div>
        <p className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">{checks.filter((check) => check.ready).length} of {checks.length} checks ready</p>
      </div>
      {invalidVideo && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-950 sm:px-7">
          <p>Video is optional. Use a direct HTTPS .mp4 or .webm file link, or remove the video URL.</p>
          <button type="button" className="rounded-lg border border-amber-400 bg-white px-3 py-2 font-semibold" onClick={onRemoveVideo}>Remove video URL</button>
        </div>
      )}
      <div className="grid gap-6 p-5 md:grid-cols-[1.2fr_1fr] sm:p-7">
        <div>
          <div className="flex flex-wrap gap-4">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border border-slate-200 bg-slate-50">
              {image ? <img src={image} alt="Main listing image" className="h-full w-full rounded-2xl object-contain p-1" /> : <ImageIcon className="h-6 w-6 text-slate-500" aria-label="No product image yet" />}
            </div>
            <div className="min-w-[9rem] flex-1">
              <p className="text-xs font-semibold text-teal-800">{category || "Choose a category"}</p>
              <p className="mt-1 break-words font-bold text-slate-900">{title || "Untitled product"}</p>
              {summary.trim() && <p className="mt-1 break-words text-sm leading-5 text-slate-700">{summary.trim()}</p>}
              <p className="mt-2 text-sm text-slate-600">SKU {sku || "pending"} ? Stock {stock.trim() || "pending"}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-3 text-sm sm:grid-cols-2">
            <div><span className="block text-slate-600">1PLACEE Retail</span><strong>{format(retailPrice)}</strong> <span className="text-xs">incl. GST</span></div>
            <div><span className="block text-slate-600">Business B2C</span><strong>{format(businessPrice)}</strong> <span className="text-xs">excl. GST</span><p className="text-xs text-slate-700">{format(retailPrice)} incl. GST</p></div>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-600">{imageCount} photos ? {specCount} specifications ? {featureCount} feature panels</p>
          <p className="mt-2 text-xs leading-5 text-slate-600">Check that the title, category, and main photo describe the same product.</p>
        </div>
        <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-200 px-3">
          {checks.map(({ label, step, ready }) => (
            <li key={label} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="flex items-center gap-2 text-slate-800">
                {ready ? <Check className="h-4 w-4 text-teal-700" aria-label="Ready" /> : <span aria-label="Needs attention" className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />}
                {label}
              </span>
              <button type="button" onClick={() => onEdit(step)} aria-label={"Edit " + label} className="flex items-center gap-1 text-xs font-bold text-teal-800 hover:underline">
                Edit <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
