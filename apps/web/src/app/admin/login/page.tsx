import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminLoginPage() {
  const user = await getSessionUser();

  if (user?.role === "ADMIN") {
    redirect("/admin");
  }

  if (user?.role === "CLIENT") {
    redirect("/dashboard");
  }

  return (
    <AuthShell
      eyebrow="Admin access"
      title="A dedicated operations login for fleet, finance, reservations, and business controls"
      description="The admin system is fully separated from the customer-facing experience. Only admin accounts can enter this workspace, and all business operations stay centralized here."
    >
      <AuthForm mode="admin-login" />
    </AuthShell>
  );
}
