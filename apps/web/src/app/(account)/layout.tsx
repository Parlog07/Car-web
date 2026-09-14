import { ClientShell } from "@/components/client/client-shell";
import { requireRole } from "@/lib/auth";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("CLIENT");

  return <ClientShell user={user}>{children}</ClientShell>;
}
