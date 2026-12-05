"use client";

import React, { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  useAdminConsoleStore,
  DepartmentRole,
  PermissionKey,
} from "@/stores/adminConsoleStore";
import { Users, UserPlus, Power } from "lucide-react";

const DEPARTMENTS: DepartmentRole[] = [
  "Super Admin",
  "KYC & Onboarding",
  "Catalog & Moderation",
  "Customer & Dispute Support",
  "B2B Enterprise Account",
  "Finance & Tax Compliance",
];

export default function AdminStaffPage() {
  const { currentStaff, staffList, createStaff, toggleStaffActive, updateStaffPermissions } =
    useAdminConsoleStore();

  const [name, setName] = useState("");
  const [empId, setEmpId] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState<DepartmentRole>("KYC & Onboarding");

  if (currentStaff?.department !== "Super Admin") {
    return (
      <AdminShell>
        <div className="bg-white rounded-2xl border border-red-200 p-8 text-center space-y-2">
          <p className="text-sm font-black text-red-700">Access Restricted — Super Admin Only</p>
          <p className="text-xs text-slate-500">
            Only Founder / Super Admin can create or deactivate internal staff accounts.
          </p>
        </div>
      </AdminShell>
    );
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !empId.trim() || !email.trim()) return;
    createStaff({
      name: name.trim(),
      empId: empId.trim().startsWith("#") ? empId.trim() : `#${empId.trim()}`,
      email: email.trim(),
      department: dept,
      permissions: { read: true, write: true, approve: true, delete: false },
      active: true,
    });
    setName("");
    setEmpId("");
    setEmail("");
  };

  return (
    <AdminShell>
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#004aad]" />
            Staff &amp; Department Management (Super Admin Only)
          </h2>
          <p className="text-xs text-slate-500">
            Create employee accounts, assign departments, set Read/Write/Approve/Delete permissions &amp;
            deactivate or reactivate accounts.
          </p>
        </div>

        {/* Create New Staff */}
        <form
          onSubmit={handleCreate}
          className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end"
        >
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Emp ID</label>
            <input
              type="text"
              value={empId}
              onChange={(e) => setEmpId(e.target.value)}
              placeholder="#125"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Staff Name"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">
              Corporate Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@1placee.com"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Department</label>
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value as DepartmentRole)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#004aad] hover:bg-[#003a8c] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Staff</span>
          </button>
        </form>

        {/* Staff Directory */}
        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {staffList.map((st) => (
            <div
              key={st.id}
              className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black font-mono text-[#004aad]">{st.empId}</span>
                  <span className="text-xs font-black text-slate-900">{st.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#004aad] text-[10px] font-bold">
                    {st.department}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      st.active ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {st.active ? "Active" : "Deactivated"}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  {st.email} · {st.lastActive}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(["read", "write", "approve", "delete"] as PermissionKey[]).map((perm) => (
                  <button
                    key={perm}
                    type="button"
                    onClick={() => updateStaffPermissions(st.id, perm)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border cursor-pointer ${
                      st.permissions[perm]
                        ? "bg-blue-50 border-[#004aad] text-[#004aad]"
                        : "bg-slate-50 border-slate-200 text-slate-400"
                    }`}
                  >
                    {perm}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => toggleStaffActive(st.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer ${
                    st.active
                      ? "bg-red-50 text-red-700 hover:bg-red-100"
                      : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{st.active ? "Deactivate" : "Reactivate"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

