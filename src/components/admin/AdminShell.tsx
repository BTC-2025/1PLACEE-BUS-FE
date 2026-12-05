"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  LayoutDashboard,
  FileCheck2,
  PackageSearch,
  MessageSquareWarning,
  Building2,
  Wallet,
  Users,
  LogOut,
  Lock,
  KeyRound,
} from "lucide-react";
import { useAdminConsoleStore, DepartmentRole } from "@/stores/adminConsoleStore";

const NAV_ITEMS: {
  href: string;
  label: string;
  icon: React.ReactNode;
  allowedDepts: DepartmentRole[];
}[] = [
  {
    href: "/Admin",
    label: "Master Overview",
    icon: <LayoutDashboard className="w-4 h-4" />,
    allowedDepts: [
      "Super Admin",
      "KYC & Onboarding",
      "Catalog & Moderation",
      "Customer & Dispute Support",
      "B2B Enterprise Account",
      "Finance & Tax Compliance",
    ],
  },
  {
    href: "/Admin/KYC",
    label: "KYC & Onboarding",
    icon: <FileCheck2 className="w-4 h-4" />,
    allowedDepts: ["Super Admin", "KYC & Onboarding"],
  },
  {
    href: "/Admin/Catalog",
    label: "Catalog & Moderation",
    icon: <PackageSearch className="w-4 h-4" />,
    allowedDepts: ["Super Admin", "Catalog & Moderation"],
  },
  {
    href: "/Admin/Disputes",
    label: "Disputes & Support",
    icon: <MessageSquareWarning className="w-4 h-4" />,
    allowedDepts: ["Super Admin", "Customer & Dispute Support"],
  },
  {
    href: "/Admin/B2B",
    label: "B2B Corporate & Credit",
    icon: <Building2 className="w-4 h-4" />,
    allowedDepts: ["Super Admin", "B2B Enterprise Account"],
  },
  {
    href: "/Admin/Finance",
    label: "Finance & Tax",
    icon: <Wallet className="w-4 h-4" />,
    allowedDepts: ["Super Admin", "Finance & Tax Compliance"],
  },
  {
    href: "/Admin/Staff",
    label: "Staff & Departments",
    icon: <Users className="w-4 h-4" />,
    allowedDepts: ["Super Admin"],
  },
];

export const AdminShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const { currentStaff, staffList, loginStaff, logoutStaff } = useAdminConsoleStore();

  const [identifier, setIdentifier] = useState("founder@1placee.com");
  const [password, setPassword] = useState("••••••••••••");
  const [otpStep, setOtpStep] = useState(false);
  const [otpInput, setOtpInput] = useState("482910");
  const [loginError, setLoginError] = useState("");

  if (!currentStaff) {
    const handleRequestOtp = (e: React.FormEvent) => {
      e.preventDefault();
      const found = staffList.find(
        (s) =>
          s.email.toLowerCase() === identifier.trim().toLowerCase() ||
          s.empId.toLowerCase() === identifier.trim().toLowerCase()
      );
      if (!found) {
        setLoginError("Employee ID or Corporate Email not found.");
        return;
      }
      if (!found.active) {
        setLoginError("This staff account is deactivated. Contact Super Admin.");
        return;
      }
      setLoginError("");
      setOtpStep(true);
    };

    const handleVerifyOtp = (e: React.FormEvent) => {
      e.preventDefault();
      if (otpInput.trim().length < 4) {
        setLoginError("Enter valid 6-digit 2FA OTP.");
        return;
      }
      const found = staffList.find(
        (s) =>
          s.email.toLowerCase() === identifier.trim().toLowerCase() ||
          s.empId.toLowerCase() === identifier.trim().toLowerCase()
      );
      if (found && found.active) {
        loginStaff(found);
      }
    };

    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#004aad] text-white flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900">1PLACEE Staff Portal</h1>
              <p className="text-xs text-slate-500">
                Internal Admin &amp; Department Control (2FA Required)
              </p>
            </div>
          </div>

          {!otpStep ? (
            <form onSubmit={handleRequestOtp} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Employee ID or Corporate Email
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:border-[#004aad] focus:outline-none"
                  placeholder="e.g. #101 or founder@1placee.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:border-[#004aad] focus:outline-none"
                />
              </div>
              {loginError && <p className="text-xs font-bold text-red-600">{loginError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#004aad] hover:bg-[#003a8c] text-white text-xs font-black cursor-pointer"
              >
                Continue to 2FA (OTP)
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-3">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-[#004aad] flex items-center gap-2">
                <KeyRound className="w-4 h-4 shrink-0" />
                <span>2FA OTP sent to your corporate authenticator (Demo: 482910)</span>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Enter 6-Digit OTP
                </label>
                <input
                  type="text"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-black tracking-widest text-center font-mono focus:border-[#004aad] focus:outline-none"
                />
              </div>
              {loginError && <p className="text-xs font-bold text-red-600">{loginError}</p>}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setOtpStep(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#004aad] hover:bg-[#003a8c] text-white text-xs font-black cursor-pointer"
                >
                  Verify &amp; Enter Console
                </button>
              </div>
            </form>
          )}

          {/* Quick Department Switcher for Testing */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Quick Select Department Staff (Demo)
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {staffList.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setIdentifier(st.email);
                    setOtpStep(false);
                    setLoginError("");
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#004aad] text-left text-[11px] cursor-pointer"
                >
                  <p className="font-bold text-slate-800 truncate">{st.department}</p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {st.empId} · {st.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col w-full">
      {/* Top Bar */}
      <header className="bg-[#0f172a] text-white px-4 sm:px-6 py-3 sticky top-0 z-30 border-b border-slate-800 w-full">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#004aad] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-black">1PLACEE Internal Staff Console</h1>
                <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                  {currentStaff.department}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                1PLACEE (Buy) · 1PLACEE-Business (B2B, B2C, Sell) · RBAC &amp; Audit Enabled
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-white">
                {currentStaff.name} ({currentStaff.empId})
              </p>
              <p className="text-[10px] text-emerald-400 font-semibold">2FA Verified Session</p>
            </div>
            <button
              type="button"
              onClick={logoutStaff}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Width Workspace */}
      <div className="w-full flex-1 flex flex-col lg:flex-row">
        <aside className="w-full lg:w-64 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-3.5">
          <div className="space-y-1.5 lg:sticky lg:top-20">
            <p className="px-2.5 pb-1 text-[10px] font-black tracking-wider text-slate-400 uppercase">
              Departments &amp; Modules
            </p>
            {NAV_ITEMS.map((item) => {
              const allowed = item.allowedDepts.includes(currentStaff.department);
              const active =
                item.href === "/Admin"
                  ? pathname === "/Admin"
                  : pathname.startsWith(item.href);

              if (!allowed) {
                return (
                  <div
                    key={item.href}
                    title="Restricted to authorized department"
                    className="w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between text-slate-400 bg-slate-50/70 cursor-not-allowed"
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <Lock className="w-3 h-3 shrink-0" />
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition ${
                    active
                      ? "bg-[#004aad] text-white shadow-xs"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
};

