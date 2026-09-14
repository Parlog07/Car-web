import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { redirectAuthenticatedUser } from "@/lib/auth";

export default async function LoginPage() {
  await redirectAuthenticatedUser();

  return (
    <AuthShell
      eyebrow="Client access"
      title="Login built for fast booking, secure sessions, and zero admin leakage"
      description="Clients sign into a dedicated account experience where they can reserve vehicles, track statuses, access invoices, and manage favorites without touching back-office tools."
    >
      <AuthForm mode="client-login" />
    </AuthShell>
  );
}
