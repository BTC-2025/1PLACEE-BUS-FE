"use client";

import React, { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminConsoleStore } from "@/stores/adminConsoleStore";
import { FileCheck2, CheckCircle2, XCircle, RotateCcw, FileText } from "lucide-react";

const REJECT_REASONS = [
  "Invalid or Expired GSTIN Certificate",
  "PAN Name Mismatch with Business Entity",
  "Blurry / Unreadable Bank Proof",
  "Prohibited Business Category",
];

export default function AdminKycPage() {
  const { kycQueue, updateKycStatus } = useAdminConsoleStore();
  const [selectedId, setSelectedId] = useState(kycQueue[0]?.id || "");
  const [rejectReason, setRejectReason] = useState(REJECT_REASONS[0]);

  const selected = kycQueue.find((k) => k.id === selectedId) || kycQueue[0];

  return (
    <AdminShell>
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-[#004aad]" />
            Seller &amp; B2B Buyer KYC Verification Queue
          </h2>
          <p className="text-xs text-slate-500">
            Inspect GSTIN certificates, PAN cards, Business Licenses &amp; Bank Proofs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 space-y-2.5">
            {kycQueue.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setSelectedId(k.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  selected?.id === k.id
                    ? "bg-blue-50/70 border-[#004aad]"
                    : "bg-white border-slate-200 hover:border-blue-300"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black font-mono text-[#004aad]">{k.id}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                    {k.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900">{k.entityName}</p>
                <p className="text-[11px] text-slate-500">
                  {k.entityType} · GSTIN: {k.gstin}
                </p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            {selected && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-black text-slate-900">{selected.entityName}</h3>
                    <p className="text-xs text-slate-500">
                      {selected.entityType} · {selected.city} · Submitted {selected.submittedAt}
                    </p>
                    <p className="text-xs font-mono font-bold text-slate-700 mt-1">
                      GSTIN: {selected.gstin} · PAN: {selected.pan}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#004aad] text-xs font-bold">
                    {selected.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700 uppercase">Uploaded Documents</p>
                  {selected.docs.map((doc) => (
                    <div
                      key={doc.ref}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <span className="flex items-center gap-2 font-semibold text-slate-800">
                        <FileText className="w-4 h-4 text-[#004aad]" />
                        {doc.label} ({doc.ref})
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700">{doc.status}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Mandatory Rejection Reason (if rejecting)
                    </label>
                    <select
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
                    >
                      {REJECT_REASONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => updateKycStatus(selected.id, "Approved")}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Approve KYC</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateKycStatus(selected.id, "Rejected", rejectReason)}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateKycStatus(selected.id, "Re-upload Requested")}
                      className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Request Re-upload</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

