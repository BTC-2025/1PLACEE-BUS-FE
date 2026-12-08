"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminConsoleStore, DisputeTicket } from "@/stores/adminConsoleStore";
import { API_BASE_URL } from "@/lib/apiClient";
import { MessageSquareWarning, Send } from "lucide-react";

export default function AdminDisputesPage() {
  const { disputes, resolveDispute } = useAdminConsoleStore();
  const [liveTickets, setLiveTickets] = useState<DisputeTicket[]>([]);
  const [selectedId, setSelectedId] = useState(disputes[0]?.id || "");
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/admin/tickets`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: Array<{ id: string; platform: string; referenceId: string; subject: string; category: string; status: string; createdAt: string; user?: { name?: string } }>) => {
        if (!Array.isArray(rows)) return;
        const mapped: DisputeTicket[] = rows.map((r) => ({
          id: r.id.slice(0, 8).toUpperCase(),
          platform: r.platform === "B2B" ? "1PLACEE-BUS" : "1PLACEE",
          buyerName: r.user?.name || "Marketplace User",
          sellerName: "Support Desk",
          orderId: r.referenceId,
          amount: "Support",
          claimType: "A-to-Z Guarantee",
          status:
            r.status === "RESOLVED"
              ? "Resolved"
              : r.status === "ESCALATED"
              ? "Escalated"
              : r.status === "IN_PROGRESS"
              ? "In Progress"
              : "Open",
          messages: [
            {
              id: `msg-${r.id}`,
              sender: r.user?.name || "Marketplace User",
              role: "Buyer",
              text: r.subject,
              time: new Date(r.createdAt).toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ],
        }));
        setLiveTickets(mapped);
      })
      .catch(() => {});
  }, []);

  const allDisputes = [...liveTickets, ...disputes];
  const selected = allDisputes.find((d) => d.id === selectedId) || allDisputes[0];

  const handleSend = () => {
    if (!selected || !replyText.trim()) return;
    resolveDispute(selected.id, "In Progress", undefined, replyText.trim());
    setReplyText("");
  };

  return (
    <AdminShell>
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <MessageSquareWarning className="w-5 h-5 text-[#004aad]" />
            Dispute Resolution &amp; Ticketing System
          </h2>
          <p className="text-xs text-slate-500">
            Split-screen view of Buyer A-to-Z claims, Seller responses, and resolution actions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 space-y-2.5">
            {allDisputes.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  selected?.id === d.id
                    ? "bg-blue-50/70 border-[#004aad]"
                    : "bg-white border-slate-200 hover:border-blue-300"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black font-mono text-[#004aad]">
                    {d.id} · {d.platform}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                    {d.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900">
                  {d.claimType} ({d.amount})
                </p>
                <p className="text-[11px] text-slate-500">
                  {d.buyerName} vs {d.sellerName} · {d.orderId}
                </p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            {selected && (
              <div className="bg-white rounded-2xl border border-slate-200 flex flex-col h-[560px]">
                <div className="p-4 border-b border-slate-100 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-slate-900">
                      {selected.id} — {selected.claimType} ({selected.amount})
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#004aad] text-xs font-bold">
                      {selected.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => resolveDispute(selected.id, "Resolved", "Full Refund to Buyer")}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Full Refund to Buyer
                    </button>
                    <button
                      type="button"
                      onClick={() => resolveDispute(selected.id, "Resolved", "Partial Refund")}
                      className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Partial Refund
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        resolveDispute(selected.id, "Resolved", "Payment Released to Seller")
                      }
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Release to Seller
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        resolveDispute(selected.id, "Escalated", "Escalated to Senior Admin")
                      }
                      className="px-2.5 py-1 rounded-lg bg-red-100 text-red-700 text-[11px] font-bold cursor-pointer"
                    >
                      Escalate
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-slate-50/50">
                  {selected.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 rounded-xl text-xs border ${
                        m.role === "Staff"
                          ? "bg-[#004aad] text-white border-[#004aad] ml-8"
                          : "bg-white text-slate-800 border-slate-200 mr-8"
                      }`}
                    >
                      <p className="text-[10px] font-bold opacity-80 mb-0.5">
                        {m.sender} ({m.role}) · {m.time}
                      </p>
                      <p>{m.text}</p>
                    </div>
                  ))}
                </div>

                <div className="p-3 border-t border-slate-100 flex gap-2">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Write staff response..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:border-[#004aad] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    className="px-4 py-2 rounded-xl bg-[#004aad] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

