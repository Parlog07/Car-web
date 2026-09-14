import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { redirectAuthenticatedUser } from "@/lib/auth";

export default async function RegisterPage() {
  await redirectAuthenticatedUser();

  return (
    <AuthShell
      eyebrow="Client onboarding"
      title="Registration designed for trust, clarity, and immediate booking readiness"
      description="New users can create a secure client account with strong password validation, clean error handling, and a direct path into the customer dashboard."
    >
      <AuthForm mode="client-register" />
    </AuthShell>
  );
}
