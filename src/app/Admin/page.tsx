"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminConsoleStore } from "@/stores/adminConsoleStore";
import { fetchAdminOverview, fetchAdminTickets, AdminTicketRow } from "@/lib/apiClient";
import {
  FileCheck2,
  MessageSquareWarning,
  PackageSearch,
  IndianRupee,
  Building2,
  ArrowRight,
  History,
  ClipboardList,
} from "lucide-react";

export default function AdminOverviewPage() {
  const { currentStaff, kycQueue, catalogQueue, disputes, b2bClients, auditLogs } =
    useAdminConsoleStore();

  const [dbOverview, setDbOverview] = useState<{
    pendingKyc: number;
    openTickets: number;
    pendingProducts: number;
    totalOrders: number;
  } | null>(null);

  const [dbTickets, setDbTickets] = useState<AdminTicketRow[] | null>(null);

  useEffect(() => {
    fetchAdminOverview().then((data) => {
      if (data) setDbOverview(data);
    });
    fetchAdminTickets().then(setDbTickets);
  }, []);

  const pendingKyc = dbOverview ? dbOverview.pendingKyc : kycQueue.filter((k) => k.status === "Pending").length;
  const openDisputes = dbOverview ? dbOverview.openTickets : disputes.filter((d) => d.status !== "Resolved").length;
  const flaggedListings = dbOverview ? dbOverview.pendingProducts : catalogQueue.filter((c) => c.status === "Pending Review").length;
  const totalCreditUsed = b2bClients.reduce((acc, c) => acc + c.creditUsed, 0);

  return (
    <AdminShell>
      <div className="space-y-5">
        {/* Real-time Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <p className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5 text-[#004aad]" /> Pending KYC
            </p>
            <p className="text-2xl font-black text-[#004aad] mt-1">{pendingKyc}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Sellers &amp; B2B Buyers</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-amber-200 bg-amber-50/30">
            <p className="text-[11px] font-bold text-amber-700 uppercase flex items-center gap-1">
              <MessageSquareWarning className="w-3.5 h-3.5" /> Open Tickets
            </p>
            <p className="text-2xl font-black text-amber-700 mt-1">{openDisputes}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">A-to-Z &amp; B2B Claims</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-red-200 bg-red-50/30">
            <p className="text-[11px] font-bold text-red-700 uppercase flex items-center gap-1">
              <PackageSearch className="w-3.5 h-3.5" /> Flagged Listings
            </p>
            <p className="text-2xl font-black text-red-700 mt-1">{flaggedListings}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Moderation Queue</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <p className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5 text-emerald-600" /> Daily GMV
            </p>
            <p className="text-2xl font-black text-slate-900 mt-1">₹4,82,900</p>
            <p className="text-[10px] text-emerald-600 font-bold mt-0.5">1PLACEE + B2B</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-indigo-200 bg-indigo-50/30 col-span-2 sm:col-span-1">
            <p className="text-[11px] font-bold text-indigo-700 uppercase flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" /> B2B Credit Used
            </p>
            <p className="text-2xl font-black text-indigo-700 mt-1">
              ₹{(totalCreditUsed / 100000).toFixed(2)}L
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">Pay by Invoice</p>
          </div>
        </div>

        {/* Department Task Queue + Audit Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Department Task Queue */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#004aad]" />
                Department Task Queue ({currentStaff?.department})
              </h2>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {kycQueue
                .filter((k) => k.status === "Pending")
                .map((k) => (
                  <div key={k.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-[#004aad] text-[10px] font-bold mr-2">
                        KYC
                      </span>
                      <span className="font-bold text-slate-900">{k.entityName}</span> ({k.entityType})
                    </div>
                    <Link
                      href="/Admin/KYC"
                      className="text-[#004aad] font-bold flex items-center gap-1 hover:underline shrink-0"
                    >
                      <span>Review</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                ))}
              {catalogQueue
                .filter((c) => c.status === "Pending Review")
                .map((c) => (
                  <div key={c.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 text-[10px] font-bold mr-2">
                        MODERATION
                      </span>
                      <span className="font-bold text-slate-900">{c.title}</span> · {c.sellerName}
                    </div>
                    <Link
                      href="/Admin/Catalog"
                      className="text-[#004aad] font-bold flex items-center gap-1 hover:underline shrink-0"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                ))}
              {(dbTickets
                ? dbTickets
                    .filter((t) => t.status !== "RESOLVED")
                    .map((t) => ({
                      id: t.id,
                      title: t.referenceId,
                      detail: t.subject.slice(0, 60),
                    }))
                : disputes
                    .filter((d) => d.status !== "Resolved")
                    .map((d) => ({
                      id: d.id,
                      title: d.id,
                      detail: `${d.claimType} (${d.amount})`,
                    }))
              ).map((d) => (
                <div key={d.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px] font-bold mr-2">
                      DISPUTE
                    </span>
                    <span className="font-bold text-slate-900">{d.title}</span> · {d.detail}
                  </div>
                  <Link
                    href="/Admin/Disputes"
                    className="text-[#004aad] font-bold flex items-center gap-1 hover:underline shrink-0"
                  >
                    <span>Resolve</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Automatic Audit Logs */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <History className="w-4 h-4 text-[#004aad]" />
              Live Staff Audit Logs
            </h2>
            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-0.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                    <span>
                      Staff {log.staffEmpId} · {log.staffName}
                    </span>
                    <span>{log.timestamp}</span>
                  </div>
                  <p className="font-semibold text-slate-800">{log.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
