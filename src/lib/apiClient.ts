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

