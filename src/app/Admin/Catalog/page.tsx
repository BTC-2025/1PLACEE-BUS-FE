"use client";

import React from "react";
import { LocalCatalog } from "@/components/admin/LocalCatalog";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminConsoleStore } from "@/stores/adminConsoleStore";
import { PackageSearch, CheckCircle2, Ban, AlertOctagon } from "lucide-react";

export default function AdminCatalogPage() {
  const { catalogQueue, updateCatalogStatus } = useAdminConsoleStore();

  return (
    <AdminShell>
      <div className="space-y-4">
        <LocalCatalog />
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <PackageSearch className="w-5 h-5 text-[#004aad]" />
            Catalog &amp; Policy Moderation Center
          </h2>
          <p className="text-xs text-slate-500">
            Review new or flagged product listings, suppress policy violations, or suspend sellers.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {catalogQueue.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black font-mono text-[#004aad]">{item.id}</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#004aad] text-[10px] font-bold">
                    {item.channel}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                    {item.status}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-500">
                  Seller: <span className="font-semibold text-slate-700">{item.sellerName}</span> ·{" "}
                  {item.category} · <span className="font-bold text-slate-900">{item.price}</span>
                </p>
                {item.flagReason && (
                  <p className="text-xs font-bold text-red-600">Flag: {item.flagReason}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => updateCatalogStatus(item.id, "Approved")}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve Listing</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateCatalogStatus(item.id, "Suppressed (Policy Violation)")}
                  className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>Suppress Listing</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateCatalogStatus(item.id, "Seller Suspended")}
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <AlertOctagon className="w-3.5 h-3.5" />
                  <span>Suspend Seller</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

