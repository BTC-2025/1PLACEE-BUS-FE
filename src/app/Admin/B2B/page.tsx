"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminConsoleStore } from "@/stores/adminConsoleStore";
import { Building2 } from "lucide-react";

export default function AdminB2BPage() {
  const { b2bClients, updateB2BClient } = useAdminConsoleStore();

  return (
    <AdminShell>
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#004aad]" />
            B2B Corporate &amp; Credit Management (Pay by Invoice)
          </h2>
          <p className="text-xs text-slate-500">
            Manage verified corporate accounts, credit limits, pricing tiers &amp; overdue invoices.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {b2bClients.map((c) => (
            <div
              key={c.id}
              className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-slate-900">{c.companyName}</span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">
                    {c.pricingTier}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      c.status === "Active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  GSTIN: <span className="font-mono font-bold text-slate-700">{c.gstin}</span> · AM:{" "}
                  {c.accountManager}
                </p>
                <p className="text-xs font-semibold text-slate-700">
                  Credit Used: ₹{c.creditUsed.toLocaleString("en-IN")} / ₹
                  {c.creditLimit.toLocaleString("en-IN")} · Overdue:{" "}
                  <span className={c.overdueAmount > 0 ? "text-red-600 font-bold" : ""}>
                    ₹{c.overdueAmount.toLocaleString("en-IN")}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    updateB2BClient(c.id, { creditLimit: c.creditLimit + 100000, status: "Active" })
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#004aad] text-white text-xs font-bold cursor-pointer"
                >
                  +₹1L Credit Limit
                </button>
                <select
                  value={c.status}
                  onChange={(e) =>
                    updateB2BClient(c.id, { status: e.target.value as typeof c.status })
                  }
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Credit Review">Credit Review</option>
                  <option value="Overdue Hold">Overdue Hold</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

