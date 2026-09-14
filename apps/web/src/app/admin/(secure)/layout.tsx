import { AdminShell } from "@/components/admin/admin-shell";
import { requireRole } from "@/lib/auth";

export default async function AdminSecureLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("ADMIN");

  return <AdminShell user={user}>{children}</AdminShell>;
}
