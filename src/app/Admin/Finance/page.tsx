"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminConsoleStore } from "@/stores/adminConsoleStore";
import { Wallet, CheckCircle2 } from "lucide-react";

export default function AdminFinancePage() {
  const { financeRecords, processFinanceRecord } = useAdminConsoleStore();

  return (
    <AdminShell>
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-[#004aad]" />
            Finance &amp; Tax Compliance (Commissions, Payouts &amp; GST)
          </h2>
          <p className="text-xs text-slate-500">
            Monitor platform commissions, seller payouts, GST tax invoices &amp; refund reconciliations.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {financeRecords.map((f) => (
            <div
              key={f.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black font-mono text-[#004aad]">{f.id}</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                    {f.type}
                  </span>
                  <span className="text-[11px] text-slate-400">{f.date}</span>
                </div>
                <p className="text-xs font-bold text-slate-900">
                  {f.party} · <span className="text-[#004aad]">{f.amount}</span>
                </p>
                <p className="text-[11px] text-slate-500">
                  GSTIN: {f.gstin} · Fee/Tax: {f.commission}
                </p>
              </div>

              <div className="shrink-0">
                {f.status === "Pending" ? (
                  <button
                    type="button"
                    onClick={() => processFinanceRecord(f.id, "Processed")}
                    className="px-3.5 py-2 rounded-xl bg-[#004aad] hover:bg-[#003a8c] text-white text-xs font-bold cursor-pointer"
                  >
                    Process &amp; Reconcile
                  </button>
                ) : (
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    {f.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

