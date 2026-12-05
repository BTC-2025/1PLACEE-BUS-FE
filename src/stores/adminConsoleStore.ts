"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type DepartmentRole =
  | "Super Admin"
  | "KYC & Onboarding"
  | "Catalog & Moderation"
  | "Customer & Dispute Support"
  | "B2B Enterprise Account"
  | "Finance & Tax Compliance";

export type PermissionKey = "read" | "write" | "approve" | "delete";

export interface StaffMember {
  id: string;
  empId: string;
  name: string;
  email: string;
  department: DepartmentRole;
  permissions: Record<PermissionKey, boolean>;
  active: boolean;
  lastActive: string;
}

export interface AuditLogEntry {
  id: string;
  staffEmpId: string;
  staffName: string;
  department: DepartmentRole;
  action: string;
  timestamp: string;
}

export interface KycItem {
  id: string;
  entityName: string;
  entityType: "Seller" | "B2B Corporate Buyer";
  gstin: string;
  pan: string;
  city: string;
  submittedAt: string;
  docs: { label: string; ref: string; status: "Uploaded" | "Verified" | "Flagged" }[];
  status: "Pending" | "Approved" | "Rejected" | "Re-upload Requested";
  rejectReason?: string;
}

export interface CatalogModerationItem {
  id: string;
  title: string;
  sellerName: string;
  channel: "1PLACEE (B2C)" | "1PLACEE-Business (B2B)" | "B2B + B2C";
  category: string;
  price: string;
  flagReason?: string;
  status: "Pending Review" | "Approved" | "Suppressed (Policy Violation)" | "Seller Suspended";
}

export interface DisputeTicket {
  id: string;
  platform: "1PLACEE" | "1PLACEE-BUS";
  buyerName: string;
  sellerName: string;
  orderId: string;
  amount: string;
  claimType: "A-to-Z Guarantee" | "Damaged / Defective" | "B2B Dispatch Delay" | "GST Mismatch";
  status: "Open" | "In Progress" | "Escalated" | "Resolved";
  resolution?: string;
  messages: { id: string; sender: string; role: "Buyer" | "Seller" | "Staff"; text: string; time: string }[];
}

export interface B2BCorporateClient {
  id: string;
  companyName: string;
  gstin: string;
  accountManager: string;
  creditLimit: number;
  creditUsed: number;
  overdueAmount: number;
  pricingTier: "Enterprise Gold" | "Wholesale Silver" | "Standard B2B";
  status: "Active" | "Credit Review" | "Overdue Hold";
}

export interface FinanceRecord {
  id: string;
  type: "Seller Payout" | "Platform Commission" | "GST Tax Invoice" | "Refund Reconciliation";
  party: string;
  gstin: string;
  amount: string;
  commission: string;
  status: "Pending" | "Processed" | "Reconciled";
  date: string;
}

interface AdminConsoleState {
  currentStaff: StaffMember | null;
  staffList: StaffMember[];
  auditLogs: AuditLogEntry[];
  kycQueue: KycItem[];
  catalogQueue: CatalogModerationItem[];
  disputes: DisputeTicket[];
  b2bClients: B2BCorporateClient[];
  financeRecords: FinanceRecord[];

  loginStaff: (staff: StaffMember) => void;
  logoutStaff: () => void;
  addAuditLog: (action: string) => void;

  // KYC actions
  updateKycStatus: (id: string, status: KycItem["status"], reason?: string) => void;
  // Catalog actions
  updateCatalogStatus: (id: string, status: CatalogModerationItem["status"]) => void;
  // Dispute actions
  resolveDispute: (id: string, status: DisputeTicket["status"], resolution?: string, reply?: string) => void;
  // B2B actions
  updateB2BClient: (id: string, patch: Partial<B2BCorporateClient>) => void;
  // Finance actions
  processFinanceRecord: (id: string, status: FinanceRecord["status"]) => void;
  // Staff management (Super Admin)
  createStaff: (member: Omit<StaffMember, "id" | "lastActive">) => void;
  toggleStaffActive: (id: string) => void;
  updateStaffPermissions: (id: string, perm: PermissionKey) => void;
}

const INITIAL_STAFF: StaffMember[] = [
  {
    id: "st-1",
    empId: "#101",
    name: "Vinothkumar",
    email: "founder@1placee.com",
    department: "Super Admin",
    permissions: { read: true, write: true, approve: true, delete: true },
    active: true,
    lastActive: "Online now",
  },
  {
    id: "st-2",
    empId: "#104",
    name: "Senthil Nathan",
    email: "kyc.ops@1placee.com",
    department: "KYC & Onboarding",
    permissions: { read: true, write: true, approve: true, delete: false },
    active: true,
    lastActive: "5 mins ago",
  },
  {
    id: "st-3",
    empId: "#108",
    name: "Divya Bharathi",
    email: "catalog.mod@1placee.com",
    department: "Catalog & Moderation",
    permissions: { read: true, write: true, approve: true, delete: false },
    active: true,
    lastActive: "12 mins ago",
  },
  {
    id: "st-4",
    empId: "#112",
    name: "Anitha Raj",
    email: "disputes@1placee.com",
    department: "Customer & Dispute Support",
    permissions: { read: true, write: true, approve: true, delete: false },
    active: true,
    lastActive: "Online now",
  },
  {
    id: "st-5",
    empId: "#115",
    name: "Karthikeya M",
    email: "b2b.accounts@1placee.com",
    department: "B2B Enterprise Account",
    permissions: { read: true, write: true, approve: true, delete: false },
    active: true,
    lastActive: "1 hr ago",
  },
  {
    id: "st-6",
    empId: "#119",
    name: "Praveen Kumar",
    email: "finance@1placee.com",
    department: "Finance & Tax Compliance",
    permissions: { read: true, write: true, approve: true, delete: false },
    active: true,
    lastActive: "Online now",
  },
];

export const useAdminConsoleStore = create<AdminConsoleState>()(
  persist(
    (set, get) => ({
      currentStaff: null,
      staffList: INITIAL_STAFF,
      auditLogs: [
        {
          id: "log-1",
          staffEmpId: "#104",
          staffName: "Senthil Nathan",
          department: "KYC & Onboarding",
          action: "Approved Seller FreshMart Groceries GSTIN 33AAACF9921M1Z1",
          timestamp: "10:30 AM",
        },
        {
          id: "log-2",
          staffEmpId: "#112",
          staffName: "Anitha Raj",
          department: "Customer & Dispute Support",
          action: "Issued Partial Refund (₹480) for Order #ORD-88219",
          timestamp: "11:15 AM",
        },
      ],
      kycQueue: [
        {
          id: "KYC-204",
          entityName: "Sri Murugan Traders",
          entityType: "Seller",
          gstin: "33AAACS4419L1Z8",
          pan: "AAACS4419L",
          city: "Coimbatore",
          submittedAt: "Today, 09:45 AM",
          docs: [
            { label: "GSTIN Certificate", ref: "GST-33AAACS4419.pdf", status: "Uploaded" },
            { label: "Company PAN Card", ref: "PAN-AAACS4419L.pdf", status: "Uploaded" },
            { label: "Cancelled Cheque / Bank Proof", ref: "HDFC-9921.png", status: "Uploaded" },
          ],
          status: "Pending",
        },
        {
          id: "KYC-205",
          entityName: "Vertex Cloud Solutions Pvt Ltd",
          entityType: "B2B Corporate Buyer",
          gstin: "33AABCU9603R1ZM",
          pan: "AABCU9603R",
          city: "Chennai",
          submittedAt: "Yesterday, 04:20 PM",
          docs: [
            { label: "GSTIN Certificate", ref: "GST-VERTEX.pdf", status: "Verified" },
            { label: "Incorporation License", ref: "COI-VERTEX.pdf", status: "Uploaded" },
          ],
          status: "Pending",
        },
      ],
      catalogQueue: [
        {
          id: "CAT-901",
          title: "Kovai Cotton Polos (Pack of 50 Bulk)",
          sellerName: "Kovai Textile Exports",
          channel: "B2B + B2C",
          category: "Apparel & Fashion",
          price: "₹14,500",
          status: "Pending Review",
        },
        {
          id: "CAT-902",
          title: "Apple AirPods Pro (OEM Replica)",
          sellerName: "Metro Gadgets Hub",
          channel: "1PLACEE (B2C)",
          category: "Electronics",
          price: "₹1,299",
          flagReason: "Suspected Counterfeit / Trademark Violation",
          status: "Pending Review",
        },
      ],
      disputes: [
        {
          id: "DSP-401",
          platform: "1PLACEE",
          buyerName: "Arun Kumar",
          sellerName: "FreshMart Groceries",
          orderId: "ORD-88219",
          amount: "₹640",
          claimType: "A-to-Z Guarantee",
          status: "Open",
          messages: [
            {
              id: "dm-1",
              sender: "Arun Kumar",
              role: "Buyer",
              text: "Received crushed fruit box. Requesting full refund under A-to-Z guarantee.",
              time: "10:15 AM",
            },
            {
              id: "dm-2",
              sender: "FreshMart Groceries",
              role: "Seller",
              text: "Courier mishandled during transit. Willing to replace or refund.",
              time: "10:40 AM",
            },
          ],
        },
        {
          id: "DSP-402",
          platform: "1PLACEE-BUS",
          buyerName: "Sri Murugan Traders",
          sellerName: "Kovai Packagers Pvt Ltd",
          orderId: "RFQ-5504",
          amount: "₹42,500",
          claimType: "B2B Dispatch Delay",
          status: "Escalated",
          messages: [
            {
              id: "dm-3",
              sender: "Sri Murugan Traders",
              role: "Buyer",
              text: "30% advance paid. Dispatch delayed by 3 days without tracking.",
              time: "09:30 AM",
            },
          ],
        },
      ],
      b2bClients: [
        {
          id: "B2B-C1",
          companyName: "Vertex Cloud Solutions Pvt Ltd",
          gstin: "33AABCU9603R1ZM",
          accountManager: "Karthikeya M (#115)",
          creditLimit: 500000,
          creditUsed: 215000,
          overdueAmount: 0,
          pricingTier: "Enterprise Gold",
          status: "Active",
        },
        {
          id: "B2B-C2",
          companyName: "Southern Infra & Logistics",
          gstin: "33AAACS8812N1Z4",
          accountManager: "Karthikeya M (#115)",
          creditLimit: 300000,
          creditUsed: 285000,
          overdueAmount: 45000,
          pricingTier: "Wholesale Silver",
          status: "Overdue Hold",
        },
      ],
      financeRecords: [
        {
          id: "FIN-701",
          type: "Seller Payout",
          party: "1Placee Official Electronics",
          gstin: "33AAACO1122K1Z9",
          amount: "₹1,31,005",
          commission: "₹6,895 (5%)",
          status: "Pending",
          date: "Today",
        },
        {
          id: "FIN-702",
          type: "GST Tax Invoice",
          party: "Vertex Cloud Solutions Pvt Ltd",
          gstin: "33AABCU9603R1ZM",
          amount: "₹2,15,000",
          commission: "₹38,700 (18% GST)",
          status: "Processed",
          date: "Yesterday",
        },
        {
          id: "FIN-703",
          type: "Refund Reconciliation",
          party: "Arun Kumar (ORD-88219)",
          gstin: "B2C Consumer",
          amount: "₹640",
          commission: "₹0",
          status: "Pending",
          date: "Today",
        },
      ],

      loginStaff: (staff) => {
        set({ currentStaff: staff });
        get().addAuditLog(`Logged in to ${staff.department} Console (2FA Verified)`);
      },
      logoutStaff: () => {
        const s = get().currentStaff;
        if (s) get().addAuditLog(`Logged out from ${s.department} Console`);
        set({ currentStaff: null });
      },
      addAuditLog: (action) => {
        const s = get().currentStaff;
        if (!s) return;
        const timeStr = new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        });
        set((state) => ({
          auditLogs: [
            {
              id: `log-${Date.now()}`,
              staffEmpId: s.empId,
              staffName: s.name,
              department: s.department,
              action,
              timestamp: timeStr,
            },
            ...state.auditLogs,
          ].slice(0, 50),
        }));
      },

      updateKycStatus: (id, status, reason) => {
        set((state) => ({
          kycQueue: state.kycQueue.map((k) =>
            k.id === id ? { ...k, status, rejectReason: reason } : k
          ),
        }));
        get().addAuditLog(`KYC ${id} marked as ${status}${reason ? ` (${reason})` : ""}`);
      },

      updateCatalogStatus: (id, status) => {
        set((state) => ({
          catalogQueue: state.catalogQueue.map((c) => (c.id === id ? { ...c, status } : c)),
        }));
        get().addAuditLog(`Catalog ${id} updated to ${status}`);
      },

      resolveDispute: (id, status, resolution, reply) => {
        const timeStr = new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        });
        const staffName = get().currentStaff?.name || "Admin Staff";
        set((state) => ({
          disputes: state.disputes.map((d) =>
            d.id === id
              ? {
                  ...d,
                  status,
                  resolution: resolution ?? d.resolution,
                  messages: reply
                    ? [
                        ...d.messages,
                        { id: `dm-${Date.now()}`, sender: staffName, role: "Staff", text: reply, time: timeStr },
                      ]
                    : d.messages,
                }
              : d
          ),
        }));
        get().addAuditLog(`Dispute ${id} -> ${status}${resolution ? ` (${resolution})` : ""}`);
      },

      updateB2BClient: (id, patch) => {
        set((state) => ({
          b2bClients: state.b2bClients.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }));
        get().addAuditLog(`Updated B2B Client ${id}`);
      },

      processFinanceRecord: (id, status) => {
        set((state) => ({
          financeRecords: state.financeRecords.map((f) => (f.id === id ? { ...f, status } : f)),
        }));
        get().addAuditLog(`Finance record ${id} marked ${status}`);
      },

      createStaff: (member) => {
        set((state) => ({
          staffList: [
            ...state.staffList,
            { ...member, id: `st-${Date.now()}`, lastActive: "Just created" },
          ],
        }));
        get().addAuditLog(`Created staff account ${member.empId} (${member.department})`);
      },

      toggleStaffActive: (id) => {
        const target = get().staffList.find((s) => s.id === id);
        set((state) => ({
          staffList: state.staffList.map((s) =>
            s.id === id ? { ...s, active: !s.active } : s
          ),
        }));
        if (target) {
          get().addAuditLog(
            `${target.active ? "Deactivated" : "Reactivated"} staff ${target.empId} (${target.name})`
          );
        }
      },

      updateStaffPermissions: (id, perm) => {
        set((state) => ({
          staffList: state.staffList.map((s) =>
            s.id === id
              ? { ...s, permissions: { ...s.permissions, [perm]: !s.permissions[perm] } }
              : s
          ),
        }));
      },
    }),
    { name: "1placee-admin-console-v1" }
  )
);

