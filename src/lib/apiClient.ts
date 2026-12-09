export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function fetchAdminOverview(): Promise<{
  pendingKyc: number;
  openTickets: number;
  pendingProducts: number;
  totalOrders: number;
} | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/overview`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}


export interface AdminTicketRow {
  id: string;
  platform: string;
  referenceId: string;
  subject: string;
  category: string;
  priority?: string;
  status: string;
  createdAt: string;
  user?: { name?: string };
}

export async function fetchAdminTickets(): Promise<AdminTicketRow[] | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/tickets`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) ? rows : null;
  } catch {
    return null;
  }
}
